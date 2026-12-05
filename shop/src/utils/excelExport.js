import XLSX from 'xlsx-js-style'

import { getOrderStatusMeta } from './orderStatuses.js'
import {
	EXCEL_PALETTE,
	THIN_BORDER,
	HEADER_BORDER,
	styleDocumentHeaderBlock,
	styleOrderItemsTable,
} from './excelStyles.js'

const XLSX_MIME =
	'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

/**
 * Определяем iOS / iPadOS (включая iPad в режиме "Запросить настольный веб-сайт")
 */
function isIOSDevice() {
	if (typeof navigator === 'undefined') return false
	const ua = navigator.userAgent || ''
	return (
		/iPad|iPhone|iPod/.test(ua) ||
		(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
	)
}

/**
 * Преобразует книгу SheetJS (workbook) в объект Blob
 */
export function workbookToBlob(workbook) {
	const wbout = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' })
	return new Blob([wbout], { type: XLSX_MIME })
}

/**
 * Кроссплатформенное сохранение книги Excel (.xlsx),
 * корректно работающее на iPhone (iOS Safari), Android и ПК.
 */
export async function saveWorkbookCrossPlatform(workbook, filename) {
	const blob = workbookToBlob(workbook)

	// 1. Для iPhone / iPad (iOS Safari блокирует программный <a download> для Blob)
	if (isIOSDevice()) {
		try {
			const file = new File([blob], filename, { type: XLSX_MIME })
			if (navigator.canShare && navigator.canShare({ files: [file] })) {
				await navigator.share({
					files: [file],
					title: filename,
				})
				return
			}
		} catch (err) {
			// Если пользователь сам закрыл меню "Поделиться" — просто выходим
			if (err && err.name === 'AbortError') return
			console.warn('navigator.share не сработал, пробуем fallback:', err)
		}

		// Fallback для старых версий iOS Safari: открываем Blob во вкладке (Safari предложит "Открыть в..." / "Сохранить в Файлы")
		const blobUrl = URL.createObjectURL(blob)
		window.open(blobUrl, '_blank')
		setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000)
		return
	}

	// 2. Для ПК (Windows/macOS/Linux) и Android: классическое скачивание через Blob URL
	const url = URL.createObjectURL(blob)
	const link = document.createElement('a')
	link.href = url
	link.download = filename
	link.style.display = 'none'
	document.body.appendChild(link)
	link.click()
	link.remove()
	setTimeout(() => URL.revokeObjectURL(url), 10_000)
}


/**
 * Экспорт заявки из админ-панели в стилизованный Excel (.xlsx)
 */
export async function exportAdminOrderToExcel(order) {
	if (!order) return

	const isWholesale = order.role === 'wholesale'
	const buyerName = isWholesale
		? `${order.companyName || 'Юрлицо'} (${order.recipient?.full_name || '—'})`
		: order.recipient?.full_name || 'Розничный покупатель'

	let deliveryText = 'Самовывоз (ТРЦ «Экспобел», пав. 218/219)'
	if (order.delivery?.method === 'europost') {
		deliveryText = `Европочта: г. ${order.delivery.city || '—'}, ${order.delivery.office || '—'}`
	} else if (order.delivery?.method === 'manager') {
		deliveryText = 'Согласование с менеджером (Опт)'
	}

	const rows = [
		[
			'ЗАЯВКА ПОКУПАТЕЛЯ №',
			order.number || '',
			'',
			'Дата оформления:',
			order.createdAt || '',
			'',
		],
		[
			'Статус заявки:',
			getOrderStatusMeta(order.status).label,
			'',
			'Трек-номер:',
			order.trackCode || '—',
			'',
		],
		[],
		['ПОСТАВЩИК:', 'ООО «Сандринтайм»', '', 'ПОКУПАТЕЛЬ:', buyerName, ''],
		['УНП поставщика:', '690876665', '', 'УНП покупателя:', order.unp || '—', ''],
		[
			'Юр. адрес:',
			'223053, Минский р-н, Боровлянский с/с, д. Боровая, д. 7, ком. 1',
			'',
			'Телефон:',
			order.recipient?.phone || '—',
			'',
		],
		[
			'Точка продаж:',
			'Минский р-н, ТРЦ «Экспобел», пав. 218/219',
			'',
			'Способ доставки:',
			deliveryText,
			'',
		],
	]

	let commentRowIdx = -1
	if (order.comment) {
		commentRowIdx = rows.length
		rows.push(['Комментарий клиента:', order.comment, '', '', '', ''])
	}

	rows.push([])
	const tableHeaderRowIdx = rows.length
	rows.push([
		'№',
		'Артикул (SKU)',
		'Наименование товара',
		'Кол-во (шт.)',
		'Цена за шт. (BYN)',
		'Сумма (BYN)',
	])

	const items = Array.isArray(order.items) ? order.items : []
	items.forEach((item, idx) => {
		const qty = Number(item.quantity || 0)
		const price = Number(item.unit_price || 0)
		rows.push([
			idx + 1,
			item.sku || '',
			item.name || '',
			qty,
			Number(price.toFixed(2)),
			Number((qty * price).toFixed(2)),
		])
	})

	const totalRowIdx = rows.length
	const totalQty = items.reduce((acc, i) => acc + Number(i.quantity || 0), 0)
	rows.push([
		'',
		'',
		'ИТОГО ПО ЗАЯВКЕ:',
		totalQty,
		'',
		Number(Number(order.products_total_byn || 0).toFixed(2)),
	])

	const ws = XLSX.utils.aoa_to_sheet(rows)

	styleDocumentHeaderBlock(ws, rows, tableHeaderRowIdx, 6, {
		statusKey: order.status,
		statusRowIdx: 1,
		commentRowIdx,
	})
	styleOrderItemsTable(ws, tableHeaderRowIdx, totalRowIdx)

	ws['!cols'] = [
		{ wch: 20 },
		{ wch: 26 },
		{ wch: 44 },
		{ wch: 18 },
		{ wch: 24 },
		{ wch: 18 },
	]
	ws['!rows'] = rows.map((_, idx) => ({
		hpt: idx === 0 ? 28 : idx === tableHeaderRowIdx ? 28 : 22,
	}))

	const wb = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(wb, ws, `Заказ_${order.number || order.id}`)
	const safeNum = String(order.number || order.id).replace(
		/[^A-Za-zА-Яа-яЁё0-9_-]/g,
		'_',
	)
	await saveWorkbookCrossPlatform(wb, `Zayavka_${safeNum}_SandrinTime.xlsx`)
}

/**
 * Формирует Blob актуального оптового прайс-листа (.xlsx) по списку товаров
 */
export function buildWholesalePriceBlob(products = []) {
	const visibleProducts = products.filter(p => !p.isHidden)

	const rows = [
		['АКТУАЛЬНЫЙ ОПТОВЫЙ ПРАЙС-ЛИСТ — ООО «Сандринтайм»', '', '', '', '', ''],
		[
			'Дата формирования:',
			new Date().toLocaleDateString('ru-RU'),
			'',
			'Тел. оптового отдела:',
			'+375 (29) 651-19-83',
			'',
		],
		[],
		[
			'Артикул',
			'Категория',
			'Наименование товара',
			'Опт цена (BYN)',
			'Мин. партия (шт.)',
			'Остаток (шт.)',
		],
	]

	visibleProducts.forEach(p => {
		rows.push([
			p.sku || '',
			p.category || '',
			p.name || '',
			Number(Number(p.wholesalePrice || 0).toFixed(2)),
			Number(p.minWholesaleQty || 1),
			Number(p.stock || 0),
		])
	})

	const ws = XLSX.utils.aoa_to_sheet(rows)
	ws['!autofilter'] = { ref: `A4:F${rows.length}` }
	ws['!freeze'] = { xSplit: 0, ySplit: 4 }

	for (let r = 0; r < rows.length; r++) {
		for (let c = 0; c < 6; c++) {
			const ref = XLSX.utils.encode_cell({ r, c })
			if (!ws[ref]) ws[ref] = { t: 's', v: '' }

			if (r === 0) {
				ws[ref].s = {
					font: { bold: true, sz: 12, color: { rgb: EXCEL_PALETTE.navy } },
					fill: { fgColor: { rgb: EXCEL_PALETTE.sky } },
					alignment: { vertical: 'center', horizontal: 'left' },
					border: {
						top: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
						bottom: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
					},
				}
			} else if (r === 1 && (c === 0 || c === 3)) {
				ws[ref].s = {
					font: { bold: true, sz: 10, color: { rgb: EXCEL_PALETTE.navy } },
					fill: { fgColor: { rgb: EXCEL_PALETTE.skySoft } },
					border: THIN_BORDER,
				}
			} else if (r === 1 && (c === 1 || c === 4)) {
				ws[ref].s = {
					font: { bold: true, sz: 10, color: { rgb: EXCEL_PALETTE.textMain } },
					border: THIN_BORDER,
				}
			} else if (r === 3) {
				ws[ref].s = {
					font: { bold: true, sz: 11, color: { rgb: EXCEL_PALETTE.white } },
					fill: { fgColor: { rgb: EXCEL_PALETTE.navy } },
					alignment: {
						horizontal: c === 2 ? 'left' : 'center',
						vertical: 'center',
					},
					border: HEADER_BORDER,
				}
			} else if (r > 3) {
				const isEven = r % 2 === 0
				let bgRgb = isEven ? EXCEL_PALETTE.zebra : EXCEL_PALETTE.white
				let textRgb = EXCEL_PALETTE.textMain
				let isBold = c === 0 || c === 3

				// Светофор-акцент на колонку остатка (колонка 5)
				if (c === 5) {
					const stockVal = Number(rows[r][5] || 0)
					isBold = true
					if (stockVal <= 0) {
						bgRgb = EXCEL_PALETTE.redSoft
						textRgb = EXCEL_PALETTE.redText
					} else if (stockVal <= 3) {
						bgRgb = EXCEL_PALETTE.amber
						textRgb = EXCEL_PALETTE.amberText
					} else {
						bgRgb = EXCEL_PALETTE.greenSoft
						textRgb = EXCEL_PALETTE.greenText
					}
				}

				ws[ref].s = {
					font: { sz: 10, bold: isBold, color: { rgb: textRgb } },
					fill: { fgColor: { rgb: bgRgb } },
					alignment: {
						horizontal:
							c === 0 || c >= 4 ? 'center' : c === 3 ? 'right' : 'left',
						vertical: 'center',
					},
					border: THIN_BORDER,
				}
				if (c === 3) ws[ref].z = '0.00'
			}
		}
	}

	ws['!cols'] = [
		{ wch: 16 },
		{ wch: 26 },
		{ wch: 46 },
		{ wch: 18 },
		{ wch: 18 },
		{ wch: 16 },
	]
	ws['!rows'] = rows.map((_, idx) => ({ hpt: idx === 0 || idx === 3 ? 28 : 21 }))

	const wb = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(wb, ws, 'Оптовый прайс')
	const dateStr = new Date().toISOString().slice(0, 10)
	return {
		blob: workbookToBlob(wb),
		filename: `SandrinTime_Opt_Price_${dateStr}.xlsx`,
	}
}



/**
 * Собирает смету по конкретному заказу (для юрлиц в личном кабинете) и сохраняет её в .xlsx.
 */
export async function exportAccountOrderToExcel(order, user) {
	if (!user || user.role !== 'wholesale') return

	const sheetRows = [
		['ЗАЯВКА ПОКУПАТЕЛЯ №', order.number, '', 'Дата оформления:', order.createdAt, ''],
		[
			'Статус заявки:',
			getOrderStatusMeta(order.status).label,
			'',
			'Трек-номер:',
			order.trackCode || '—',
			'',
		],
		[],
		['ПОСТАВЩИК:', 'ООО «Сандринтайм»', '', 'ПОКУПАТЕЛЬ:', user.name, ''],
		['УНП поставщика:', '690876665', '', 'УНП покупателя:', user.unp || '—', ''],
		[
			'Юридический адрес:',
			'223053, Минский р-н, Боровлянский с/с, д. Боровая, д. 7, ком. 1',
			'',
			'Контактное лицо:',
			order.recipient?.full_name || user.contactName || '—',
			'',
		],
		[
			'Фактический адрес:',
			'Минский р-н, пересечение Логойского тракта и МКАД, ТРЦ «Экспобел», пав. 218/219',
			'',
			'Телефон покупателя:',
			order.recipient?.phone || '—',
			'',
		],
		['Телефоны:', '+375 (29) 651-19-83, +375 (29) 000-00-00', '', '', '', '', ''],
		[],
	]

	const tableHeaderRowIdx = sheetRows.length
	sheetRows.push([
		'№',
		'Артикул',
		'Наименование товара',
		'Кол-во (шт.)',
		'Цена за шт. (BYN)',
		'Сумма (BYN)',
	])

	let totalQty = 0
	order.items.forEach((item, index) => {
		const qty = Number(item.quantity || 0)
		const price = Number(item.unit_price || 0)
		totalQty += qty
		sheetRows.push([
			index + 1,
			item.sku || '',
			item.name || '',
			qty,
			Number(price.toFixed(2)),
			Number((qty * price).toFixed(2)),
		])
	})

	const totalRowIdx = sheetRows.length
	sheetRows.push([
		'',
		'',
		'ИТОГО ПО ЗАЯВКЕ:',
		totalQty,
		'',
		Number(Number(order.products_total_byn || 0).toFixed(2)),
	])

	const worksheet = XLSX.utils.aoa_to_sheet(sheetRows)

	styleDocumentHeaderBlock(worksheet, sheetRows, tableHeaderRowIdx, 6, {
		statusKey: order.status,
		statusRowIdx: 1,
	})
	styleOrderItemsTable(worksheet, tableHeaderRowIdx, totalRowIdx)

	worksheet['!cols'] = [
		{ wch: 20 },
		{ wch: 26 },
		{ wch: 44 },
		{ wch: 18 },
		{ wch: 24 },
		{ wch: 18 },
	]
	worksheet['!rows'] = sheetRows.map((_, idx) => ({
		hpt: idx === 0 || idx === tableHeaderRowIdx ? 28 : 22,
	}))

	const workbook = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(workbook, worksheet, `Заявка ${order.number}`)

	await saveWorkbookCrossPlatform(
		workbook,
		`Order_${order.number}_SandrinTime.xlsx`,
	)
}

/**
 * Формирует стилизованную книгу Excel актуального оптового прайс-листа для каталога
 * (включает цвет, характеристики, оптовую цену, мин. партию, остаток и РРЦ).
 */
export function buildCatalogPriceWorkbook(products = []) {
	if (!products || products.length === 0) return null

	const visibleProducts = products.filter(p => !p.isHidden)

	const rows = [
		['АКТУАЛЬНЫЙ ОПТОВЫЙ ПРАЙС-ЛИСТ — ООО «Сандринтайм»', '', '', '', '', '', '', '', ''],
		[],
		[
			'Артикул',
			'Категория',
			'Наименование',
			'Цвет',
			'Характеристики',
			'Оптовая цена (BYN)',
			'Мин. партия (шт.)',
			'Остаток на складе (шт.)',
			'РРЦ / Розница (BYN)',
		],
	]

	visibleProducts.forEach(p => {
		rows.push([
			p.sku || '',
			p.category || '',
			p.name || '',
			p.colorName || '—',
			p.specs || '',
			Number(Number(p.wholesalePrice || 0).toFixed(2)),
			Number(p.minWholesaleQty || 1),
			Number(p.stock ?? 0),
			Number(Number(p.retailPrice || 0).toFixed(2)),
		])
	})

	const ws = XLSX.utils.aoa_to_sheet(rows)
	ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 8 } }]
	ws['!autofilter'] = { ref: `A3:I${rows.length}` }
	ws['!freeze'] = { xSplit: 0, ySplit: 3 }

	for (let r = 0; r < rows.length; r++) {
		for (let c = 0; c < 9; c++) {
			const ref = XLSX.utils.encode_cell({ r, c })
			if (!ws[ref]) ws[ref] = { t: 's', v: '' }

			if (r === 0) {
				// Главный баннер на всю ширину таблицы
				ws[ref].s = {
					font: { bold: true, sz: 12, color: { rgb: EXCEL_PALETTE.navy } },
					fill: { fgColor: { rgb: EXCEL_PALETTE.sky } },
					alignment: { vertical: 'center', horizontal: 'left' },
					border: {
						top: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
						bottom: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
					},
				}
			} else if (r === 2) {
				// Шапка таблицы (#0F172A)
				ws[ref].s = {
					font: { bold: true, sz: 10.5, color: { rgb: EXCEL_PALETTE.white } },
					fill: { fgColor: { rgb: EXCEL_PALETTE.navy } },
					alignment: {
						horizontal: c === 2 || c === 4 ? 'left' : 'center',
						vertical: 'center',
						wrapText: true,
					},
					border: HEADER_BORDER,
				}
			} else if (r > 2) {
				const isEven = r % 2 === 0
				let bgRgb = isEven ? EXCEL_PALETTE.zebra : EXCEL_PALETTE.white
				let textRgb = EXCEL_PALETTE.textMain
				let isBold = c === 0 || c === 5

				// Акцент на колонку «Оптовая цена» (мягкий голубой)
				if (c === 5) {
					bgRgb = EXCEL_PALETTE.skyTint
				}

				// Светофор-акцент на колонку «Остаток на складе» (колонка 7)
				if (c === 7) {
					const stockVal = Number(rows[r][7] || 0)
					isBold = true
					if (stockVal <= 0) {
						bgRgb = EXCEL_PALETTE.redSoft
						textRgb = EXCEL_PALETTE.redText
					} else if (stockVal <= 3) {
						bgRgb = EXCEL_PALETTE.amber
						textRgb = EXCEL_PALETTE.amberText
					} else {
						bgRgb = EXCEL_PALETTE.greenSoft
						textRgb = EXCEL_PALETTE.greenText
					}
				}

				ws[ref].s = {
					font: { sz: 10, bold: isBold, color: { rgb: textRgb } },
					fill: { fgColor: { rgb: bgRgb } },
					alignment: {
						horizontal:
							c === 0 || c === 3 || c === 6 || c === 7
								? 'center'
								: c === 5 || c === 8
									? 'right'
									: 'left',
						vertical: 'center',
						wrapText: true,
					},
					border: THIN_BORDER,
				}
				if (c === 5 || c === 8) ws[ref].z = '0.00'
			}
		}
	}

	ws['!cols'] = [
		{ wch: 15 }, // Артикул
		{ wch: 22 }, // Категория
		{ wch: 36 }, // Наименование
		{ wch: 16 }, // Цвет
		{ wch: 34 }, // Характеристики
		{ wch: 20 }, // Оптовая цена
		{ wch: 19 }, // Мин. партия
		{ wch: 23 }, // Остаток на складе
		{ wch: 20 }, // РРЦ / Розница
	]
	ws['!rows'] = rows.map((_, idx) => ({
		hpt: idx === 0 ? 28 : idx === 1 ? 10 : idx === 2 ? 30 : 22,
	}))

	const wb = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(wb, ws, 'Прайс-лист Сандринтайм')
	return wb
}
