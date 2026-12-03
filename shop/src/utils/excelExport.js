import XLSX from 'xlsx-js-style'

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

const ORDER_STATUS_LABELS = {
	processing: 'В обработке',
	europost_pending: 'Уточняется доставка Европочтой',
	shipped: 'Отправлено Европочтой',
	ready_pickup: 'Готово к самовывозу (ЭКСПОБЕЛ)',
	completed: 'Выполнено',
	cancelled: 'Отменён',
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
		],
		[
			'Статус заявки:',
			ORDER_STATUS_LABELS[order.status] || order.status || '',
			'',
			'Трек-номер:',
			order.trackCode || '—',
		],
		[],
		['ПОСТАВЩИК:', 'ООО «Сандринтайм»', '', 'ПОКУПАТЕЛЬ:', buyerName],
		['УНП поставщика:', '690876665', '', 'УНП покупателя:', order.unp || '—'],
		[
			'Юр. адрес:',
			'223053, Минский р-н, Боровлянский с/с, д. Боровая, д. 7, ком. 1',
			'',
			'Телефон:',
			order.recipient?.phone || '—',
		],
		[
			'Точка продаж:',
			'Минский р-н, ТРЦ «Экспобел», пав. 218/219',
			'',
			'Способ доставки:',
			deliveryText,
		],
	]

	if (order.comment) {
		rows.push(['Комментарий клиента:', order.comment, '', '', ''])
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

	const thinBorder = {
		top: { style: 'thin', color: { rgb: 'CBD5E1' } },
		bottom: { style: 'thin', color: { rgb: 'CBD5E1' } },
		left: { style: 'thin', color: { rgb: 'CBD5E1' } },
		right: { style: 'thin', color: { rgb: 'CBD5E1' } },
	}

	for (let r = 0; r < rows.length; r++) {
		for (let c = 0; c < 6; c++) {
			const cellRef = XLSX.utils.encode_cell({ r, c })
			if (!ws[cellRef]) ws[cellRef] = { t: 's', v: '' }

			if (r === 0) {
				ws[cellRef].s = {
					font: { bold: true, sz: 12, color: { rgb: '0F172A' } },
					fill: { fgColor: { rgb: 'E0F2FE' } },
				}
			} else if (r === tableHeaderRowIdx) {
				ws[cellRef].s = {
					font: { bold: true, sz: 11, color: { rgb: 'FFFFFF' } },
					fill: { fgColor: { rgb: '0F172A' } },
					alignment: {
						horizontal: c === 2 ? 'left' : 'center',
						vertical: 'center',
						wrapText: true,
					},
					border: thinBorder,
				}
			} else if (r > tableHeaderRowIdx && r < totalRowIdx) {
				const isEven = (r - tableHeaderRowIdx) % 2 === 0
				ws[cellRef].s = {
					font: { sz: 10, color: { rgb: '0F172A' } },
					fill: { fgColor: { rgb: isEven ? 'F8FAFC' : 'FFFFFF' } },
					alignment: {
						horizontal:
							c === 0 || c === 1 || c === 3
								? 'center'
								: c >= 4
									? 'right'
									: 'left',
						vertical: 'center',
						wrapText: true,
					},
					border: thinBorder,
				}
				if (c >= 4) ws[cellRef].z = '0.00'
			} else if (r === totalRowIdx) {
				ws[cellRef].s = {
					font: { bold: true, sz: 11, color: { rgb: '0F172A' } },
					fill: { fgColor: { rgb: 'FEF3C7' } },
					alignment: {
						horizontal: c === 3 ? 'center' : c === 5 ? 'right' : 'left',
						vertical: 'center',
					},
					border: thinBorder,
				}
				if (c === 5) ws[cellRef].z = '0.00'
			} else if (c === 0 || c === 3) {
				ws[cellRef].s = {
					font: { bold: true, sz: 10, color: { rgb: '334155' } },
				}
			}
		}
	}

	ws['!cols'] = [
		{ wch: 18 },
		{ wch: 24 },
		{ wch: 44 },
		{ wch: 18 },
		{ wch: 22 },
		{ wch: 18 },
	]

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

	const border = {
		top: { style: 'thin', color: { rgb: 'CBD5E1' } },
		bottom: { style: 'thin', color: { rgb: 'CBD5E1' } },
		left: { style: 'thin', color: { rgb: 'CBD5E1' } },
		right: { style: 'thin', color: { rgb: 'CBD5E1' } },
	}

	for (let r = 0; r < rows.length; r++) {
		for (let c = 0; c < 6; c++) {
			const ref = XLSX.utils.encode_cell({ r, c })
			if (!ws[ref]) ws[ref] = { t: 's', v: '' }

			if (r === 0) {
				ws[ref].s = {
					font: { bold: true, sz: 12, color: { rgb: '0F172A' } },
					fill: { fgColor: { rgb: 'A3D2F9' } },
				}
			} else if (r === 3) {
				ws[ref].s = {
					font: { bold: true, sz: 11, color: { rgb: 'FFFFFF' } },
					fill: { fgColor: { rgb: '0F172A' } },
					alignment: {
						horizontal: c === 2 ? 'left' : 'center',
						vertical: 'center',
					},
					border,
				}
			} else if (r > 3) {
				const isEven = r % 2 === 0
				ws[ref].s = {
					font: { sz: 10, color: { rgb: '0F172A' } },
					fill: { fgColor: { rgb: isEven ? 'F8FAFC' : 'FFFFFF' } },
					alignment: {
						horizontal:
							c === 0 || c >= 4 ? 'center' : c === 3 ? 'right' : 'left',
						vertical: 'center',
					},
					border,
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
		{ wch: 15 },
	]

	const wb = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(wb, ws, 'Оптовый прайс')
	const dateStr = new Date().toISOString().slice(0, 10)
	return {
		blob: workbookToBlob(wb),
		filename: `SandrinTime_Opt_Price_${dateStr}.xlsx`,
	}
}



/**
 * Собирает смету по конкретному заказу (для юрлиц) и сохраняет её в .xlsx.
 * Builds a workbook for a specific order (wholesale) and saves it to .xlsx.
 *
 * @param {Object} order — заказ из /api/orders
 * @param {Object} user  — профиль пользователя (localUser)
 */
export async function exportAccountOrderToExcel(order, user) {
	if (!user || user.role !== 'wholesale') return

	const sheetRows = [
		['Заявка №', order.number, '', 'Дата:', order.createdAt],
		[],
		['ПОСТАВЩИК:', 'ООО «Сандринтайм»', '', 'ПОКУПАТЕЛЬ:', user.name],
		['УНП поставщика:', '690876665', '', 'УНП покупателя:', user.unp || '—'],
		[
			'Юридический адрес:',
			'223053, Минский р-н, Боровлянский с/с, д. Боровая, д. 7, ком. 1',
			'',
			'Контактное лицо:',
			order.recipient?.full_name || user.contactName || '—',
		],
		[
			'Фактический адрес:',
			'Минский р-н, пересечение Логойского тракта и МКАД, ТРЦ «Экспобел», пав. 218/219',
			'',
			'Телефон покупателя:',
			order.recipient?.phone || '—',
		],
		['Телефоны:', '+375 (29) 651-19-83, +375 (29) 000-00-00', '', '', ''],
		[],
		[
			'№',
			'Артикул',
			'Наименование товара',
			'Кол-во (шт.)',
			'Цена за шт. (BYN)',
			'Сумма (BYN)',
		],
	]

	order.items.forEach((item, index) => {
		const qty = Number(item.quantity || 0)
		const price = Number(item.unit_price || 0)
		sheetRows.push([
			index + 1,
			item.sku || '',
			item.name || '',
			qty,
			price,
			Number((qty * price).toFixed(2)),
		])
	})

	sheetRows.push([])
	sheetRows.push([
		'',
		'',
		'',
		'',
		'ИТОГО (BYN):',
		Number(order.products_total_byn || 0),
	])

	const worksheet = XLSX.utils.aoa_to_sheet(sheetRows)

	const colCount = 6
	const colWidths = []
	for (let c = 0; c < colCount; c++) {
		let maxLen = 12
		for (let r = 0; r < sheetRows.length; r++) {
			const cellVal = sheetRows[r]?.[c]
			if (cellVal !== undefined && cellVal !== null) {
				maxLen = Math.max(maxLen, String(cellVal).length)
			}
		}
		colWidths.push({ wch: maxLen + 4 })
	}
	worksheet['!cols'] = colWidths

	const workbook = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(workbook, worksheet, `Заявка ${order.number}`)

	await saveWorkbookCrossPlatform(
		workbook,
		`Order_${order.number}_SandrinTime.xlsx`,
	)
}