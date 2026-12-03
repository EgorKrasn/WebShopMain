import XLSX from 'xlsx-js-style'
import { saveWorkbookCrossPlatform } from './excelExport.js'

export const getStockStatusLabel = stockQty => {
	const qty = Number(stockQty ?? 0)
	if (qty <= 0) return 'Нет в наличии (0)'
	if (qty <= 3) return 'Мало (≤ 3 шт.)'
	return 'В наличии'
}

export const generateUpdateTemplate = async products => {
	const sourceList =
		products && products.length > 0
			? products
			: [
					{
						sku: 'ST-1111',
						name: 'Пример товара',
						colorName: 'Чёрный',
						category: 'Наручные часы',
						retailPrice: 100,
						wholesalePrice: 70,
						stock: 10,
					},
				]

	const rows = sourceList.map((p, index) => ({
		'№': index + 1,
		'Артикул (SKU)*': p.sku || '',
		'Наименование (справочно)': p.name || '',
		Цвет: p.colorName || '—',
		'Категория (справочно)': p.category || '',
		'Статус склада': getStockStatusLabel(p.stock),
		'Текущая розница (BYN)': Number(p.retailPrice || 0),
		'Новая розничная цена (BYN)': '',
		'Текущий опт (BYN)': Number(p.wholesalePrice || 0),
		'Новая оптовая цена (BYN)': '',
		'Текущий остаток (шт.)': Number(p.stock ?? 0),
		'Остаток (прибавить или заменить, шт.)': '',
	}))

	const ws = XLSX.utils.json_to_sheet(rows)
	const lastRow = rows.length + 1

	ws['!autofilter'] = { ref: `A1:L${lastRow}` }
	ws['!freeze'] = { xSplit: 0, ySplit: 1 }

	ws['!cols'] = [
		{ wch: 6 },
		{ wch: 18 },
		{ wch: 36 },
		{ wch: 16 },
		{ wch: 24 },
		{ wch: 19 },
		{ wch: 22 },
		{ wch: 26 },
		{ wch: 20 },
		{ wch: 24 },
		{ wch: 22 },
		{ wch: 34 },
	]

	for (let r = 2; r <= lastRow; r++) {
		for (const col of ['G', 'H', 'I', 'J']) {
			if (ws[`${col}${r}`]) ws[`${col}${r}`].z = '0.00'
		}
		for (const col of ['K', 'L']) {
			if (ws[`${col}${r}`]) ws[`${col}${r}`].z = '0'
		}
	}

	const borderThin = {
		top: { style: 'thin', color: { rgb: '94A3B8' } },
		bottom: { style: 'thin', color: { rgb: '94A3B8' } },
		left: { style: 'thin', color: { rgb: '94A3B8' } },
		right: { style: 'thin', color: { rgb: '94A3B8' } },
	}
	const headerBaseStyle = {
		font: { bold: true, color: { rgb: 'FFFFFF' }, sz: 11 },
		alignment: { vertical: 'center', horizontal: 'center', wrapText: true },
		border: {
			top: { style: 'medium', color: { rgb: '0F172A' } },
			bottom: { style: 'medium', color: { rgb: '0F172A' } },
			left: { style: 'thin', color: { rgb: '475569' } },
			right: { style: 'thin', color: { rgb: '475569' } },
		},
	}

	const colsLetters = [
		'A',
		'B',
		'C',
		'D',
		'E',
		'F',
		'G',
		'H',
		'I',
		'J',
		'K',
		'L',
	]
	const oldValueCols = new Set([6, 8, 10])
	const newValueCols = new Set([7, 9, 11])

	ws['!rows'] = [{ hpt: 30 }, ...rows.map(() => ({ hpt: 21 }))]

	colsLetters.forEach((col, idx) => {
		const ref = `${col}1`
		if (!ws[ref]) return
		ws[ref].s = {
			...headerBaseStyle,
			alignment: {
				vertical: 'center',
				horizontal: idx >= 1 && idx <= 4 ? 'left' : 'center',
				wrapText: true,
			},
			fill: { fgColor: { rgb: newValueCols.has(idx) ? '14532D' : '0F172A' } },
		}
	})

	for (let r = 2; r <= lastRow; r++) {
		const isEven = r % 2 === 0
		const rowData = rows[r - 2]

		colsLetters.forEach((col, idx) => {
			const ref = `${col}${r}`
			if (!ws[ref]) ws[ref] = { t: 's', v: '' }

			let bgRgb = isEven ? 'E0F2FE' : 'FFFFFF'
			let fontStyle = { color: { rgb: '0F172A' }, sz: 10.5 }
			let horizontalAlign = 'left'

			if (idx === 0) {
				horizontalAlign = 'center'
			} else if (oldValueCols.has(idx)) {
				fontStyle = { color: { rgb: '0F172A' }, bold: true, sz: 10.5 }
				horizontalAlign = 'center'
			} else if (newValueCols.has(idx)) {
				bgRgb = isEven ? 'DCFCE7' : 'F0FDF4'
				fontStyle = { color: { rgb: '0F172A' }, bold: false, sz: 10.5 }
				horizontalAlign = 'center'
			} else if (idx === 5 && rowData) {
				horizontalAlign = 'center'
				const statusText = String(rowData['Статус склада'] || '')
				if (statusText.includes('Нет в наличии')) {
					bgRgb = 'FEE2E2'
					fontStyle = { color: { rgb: 'B91C1C' }, bold: true, sz: 10.5 }
				} else if (statusText.includes('Мало')) {
					bgRgb = 'FEF3C7'
					fontStyle = { color: { rgb: '92400E' }, bold: true, sz: 10.5 }
				} else {
					bgRgb = 'DCFCE7'
					fontStyle = { color: { rgb: '15803D' }, bold: true, sz: 10.5 }
				}
			}

			ws[ref].s = {
				fill: { fgColor: { rgb: bgRgb } },
				font: fontStyle,
				border: borderThin,
				alignment: { vertical: 'center', horizontal: horizontalAlign },
			}
		})
	}

	const wb = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(wb, ws, 'Цены и остатки')
	const today = new Date().toISOString().slice(0, 10)
	await saveWorkbookCrossPlatform(
		wb,
		`Template_Update_Prices_Stock_${today}.xlsx`,
	)
}

export const generateCreateTemplate = async categories => {
	const defaultCat = props.categories?.[0]?.name || 'Будильники'
	const defaultSub = props.categories?.[0]?.subcategories?.[0] || 'Стрелочные'

	// Обязательные колонки помечены звёздочкой (*)
	const sampleRows = [
		{
			'Артикул (SKU)*': 'ПРИМЕР-001',
			'Группа цвета (groupId)*': 'watch-classic',
			'Цвет*': 'Чёрный',
			'Категория*': defaultCat,
			'Подкатегория*': defaultSub,
			'Наименование*': 'Пример карточки (удалите или замените эту строку)',
			'Краткие характеристики': 'Кварцевый • Сталь • 5 ATM',
			Описание: 'Подробное описание модели для карточки товара.',
			'Розничная цена (BYN)': 120.0,
			'Оптовая цена (BYN)': 85.0,
			'Мин. партия опт (шт.)': 5,
			'Начальный остаток (шт.)': 20,
			'Старая розница (BYN)': '',
			'Старый опт (BYN)': '',
			'Акционный бейдж': '',
		},
	]

	const borderThin = {
		top: { style: 'thin', color: { rgb: '94A3B8' } },
		bottom: { style: 'thin', color: { rgb: '94A3B8' } },
		left: { style: 'thin', color: { rgb: '94A3B8' } },
		right: { style: 'thin', color: { rgb: '94A3B8' } },
	}

	const headerBorder = {
		top: { style: 'medium', color: { rgb: '0F172A' } },
		bottom: { style: 'medium', color: { rgb: '0F172A' } },
		left: { style: 'thin', color: { rgb: '475569' } },
		right: { style: 'thin', color: { rgb: '475569' } },
	}

	const wsProducts = XLSX.utils.json_to_sheet(sampleRows)
	const totalTemplateRows = 50
	wsProducts['!autofilter'] = { ref: `A1:O${totalTemplateRows}` }
	wsProducts['!freeze'] = { xSplit: 0, ySplit: 1 }
	wsProducts['!cols'] = [
		{ wch: 19 }, // A: Артикул*
		{ wch: 24 }, // B: Группа цвета*
		{ wch: 16 }, // C: Цвет*
		{ wch: 26 }, // D: Категория*
		{ wch: 24 }, // E: Подкатегория*
		{ wch: 38 }, // F: Наименование*
		{ wch: 28 }, // G: Характеристики
		{ wch: 34 }, // H: Описание
		{ wch: 22 }, // I: Розница
		{ wch: 20 }, // J: Опт
		{ wch: 22 }, // K: Мин партия
		{ wch: 22 }, // L: Начальный остаток
		{ wch: 20 }, // M: Старая розница
		{ wch: 18 }, // N: Старый опт
		{ wch: 18 }, // O: Бейдж
	]

	wsProducts['!rows'] = [
		{ hpt: 30 },
		...Array.from({ length: totalTemplateRows - 1 }, () => ({ hpt: 21 })),
	]

	const prodCols = [
		'A',
		'B',
		'C',
		'D',
		'E',
		'F',
		'G',
		'H',
		'I',
		'J',
		'K',
		'L',
		'M',
		'N',
		'O',
	]

	// Шапка: первые 6 обязательных колонок (A:F) — насыщенный сине-бордовый акцент, остальные — тёмно-синий
	prodCols.forEach((col, idx) => {
		const ref = `${col}1`
		if (!wsProducts[ref]) return
		const isRequiredCol = idx <= 5
		wsProducts[ref].s = {
			fill: { fgColor: { rgb: isRequiredCol ? '1E3A8A' : '0F172A' } },
			font: {
				bold: true,
				color: { rgb: isRequiredCol ? 'FDE047' : 'FFFFFF' },
				sz: 11,
			},
			alignment: { vertical: 'center', horizontal: 'left', wrapText: true },
			border: headerBorder,
		}
	})

	// Строка 2 (ПРИМЕР-001) — мягкая жёлтая подсветка образца
	prodCols.forEach(col => {
		const ref = `${col}2`
		if (!wsProducts[ref]) wsProducts[ref] = { t: 's', v: '' }
		wsProducts[ref].s = {
			fill: { fgColor: { rgb: 'FEF9C3' } },
			font: { color: { rgb: '713F12' }, italic: true, sz: 10.5 },
			border: borderThin,
			alignment: { vertical: 'center', horizontal: 'left' },
		}
	})

	// Строки 3..50 — полосатая зебра с рамками (обязательные колонки A:F чуть теплее/заметнее)
	for (let r = 3; r <= totalTemplateRows; r++) {
		const isEven = r % 2 === 0
		prodCols.forEach((col, idx) => {
			const ref = `${col}${r}`
			if (!wsProducts[ref]) wsProducts[ref] = { t: 's', v: '' }
			const isRequiredCol = idx <= 5
			let bgRgb = isEven ? 'EFF6FF' : 'FFFFFF'
			if (isRequiredCol) {
				bgRgb = isEven ? 'DBEAFE' : 'F8FAFC'
			}
			wsProducts[ref].s = {
				fill: { fgColor: { rgb: bgRgb } },
				font: { color: { rgb: '0F172A' }, sz: 10.5 },
				border: borderThin,
				alignment: { vertical: 'center', horizontal: 'left' },
			}
		})
	}

	// Лист 2: Справочник категорий и подкатегорий
	const catReferenceRows = (props.categories || []).map((c, idx) => ({
		'№': idx + 1,
		'Допустимая категория (копируйте точное название)': c.name,
		'Допустимые подкатегории': Array.isArray(c.subcategories)
			? c.subcategories.join(', ')
			: '',
	}))
	const finalCatRows =
		catReferenceRows.length > 0
			? catReferenceRows
			: [
					{
						'№': 1,
						'Допустимая категория (копируйте точное название)': 'Будильники',
						'Допустимые подкатегории': 'Стрелочные',
					},
				]

	const lastCatRow = finalCatRows.length + 1
	const wsCats = XLSX.utils.json_to_sheet(finalCatRows)
	wsCats['!autofilter'] = { ref: `A1:C${lastCatRow}` }
	wsCats['!freeze'] = { xSplit: 0, ySplit: 1 }
	wsCats['!cols'] = [{ wch: 6 }, { wch: 44 }, { wch: 52 }]
	wsCats['!rows'] = [{ hpt: 28 }, ...finalCatRows.map(() => ({ hpt: 21 }))]
	;['A', 'B', 'C'].forEach(col => {
		const ref = `${col}1`
		if (wsCats[ref]) {
			wsCats[ref].s = {
				fill: { fgColor: { rgb: '0F172A' } },
				font: { bold: true, color: { rgb: 'FFFFFF' }, sz: 11 },
				alignment: { vertical: 'center', horizontal: 'left' },
				border: headerBorder,
			}
		}
	})

	for (let r = 2; r <= lastCatRow; r++) {
		const isEven = r % 2 === 0
		;['A', 'B', 'C'].forEach((col, idx) => {
			const ref = `${col}${r}`
			if (!wsCats[ref]) wsCats[ref] = { t: 's', v: '' }
			wsCats[ref].s = {
				fill: { fgColor: { rgb: isEven ? 'E0F2FE' : 'FFFFFF' } },
				font: { color: { rgb: '0F172A' }, sz: 10.5 },
				border: borderThin,
				alignment: {
					vertical: 'center',
					horizontal: idx === 0 ? 'center' : 'left',
				},
			}
		})
	}

	const wb = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(wb, wsProducts, 'Новые товары')
	XLSX.utils.book_append_sheet(wb, wsCats, 'Справочник категорий')

	const today = new Date().toISOString().slice(0, 10)
	await saveWorkbookCrossPlatform(wb, `Template_New_Products_${today}.xlsx`)
}

