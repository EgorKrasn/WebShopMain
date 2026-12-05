import XLSX from 'xlsx-js-style'
import { getOrderStatusMeta } from './orderStatuses.js'

/**
 * Фирменная цветовая палитра Excel-документов ООО «Сандринтайм».
 * Brand color palette for SandrinTime Excel workbooks.
 */
export const EXCEL_PALETTE = {
	navy: '0F172A', // Основной тёмный (шапки таблиц, заголовки)
	navyLight: '1E293B',
	sky: 'A3D2F9', // Фирменный небесно-голубой (главный баннер документа)
	skySoft: 'E0F2FE', // Мягкий голубой (акцентные ячейки реквизитов)
	skyTint: 'F0F9FF', // Едва заметный голубой (колонка количества / зебра)
	zebra: 'F8FAFC', // Чередование строк
	white: 'FFFFFF',
	amber: 'FEF3C7', // Фирменный янтарный (ИТОГО, комментарии, внимание)
	amberText: '92400E',
	amberBorder: 'F59E0B',
	greenSoft: 'DCFCE7', // В наличии / разрешённые поля
	greenText: '166534',
	redSoft: 'FEE2E2', // Нет в наличии / критично
	redText: 'B91C1C',
	border: 'CBD5E1',
	textMain: '0F172A',
	textMuted: '475569',
}

export const THIN_BORDER = {
	top: { style: 'thin', color: { rgb: EXCEL_PALETTE.border } },
	bottom: { style: 'thin', color: { rgb: EXCEL_PALETTE.border } },
	left: { style: 'thin', color: { rgb: EXCEL_PALETTE.border } },
	right: { style: 'thin', color: { rgb: EXCEL_PALETTE.border } },
}

export const HEADER_BORDER = {
	top: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
	bottom: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
	left: { style: 'thin', color: { rgb: EXCEL_PALETTE.textMuted } },
	right: { style: 'thin', color: { rgb: EXCEL_PALETTE.textMuted } },
}

export const TOTAL_BORDER = {
	top: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
	bottom: { style: 'double', color: { rgb: EXCEL_PALETTE.navy } },
	left: { style: 'thin', color: { rgb: EXCEL_PALETTE.border } },
	right: { style: 'thin', color: { rgb: EXCEL_PALETTE.border } },
}

/**
 * Стилизует шапку документа (строка 0) и блок реквизитов (строки 1 .. tableHeaderRowIdx - 1).
 * Акцентирует внимание на ключевых полях: статус, трек-номер, УНП, комментарий.
 */
export function styleDocumentHeaderBlock(
	ws,
	rows,
	tableHeaderRowIdx,
	colCount = 6,
	options = {},
) {
	const { statusKey = null, commentRowIdx = -1, statusRowIdx = -1 } = options
	const statusMeta = statusKey ? getOrderStatusMeta(statusKey) : null
	const statusBgHex = statusMeta
		? statusMeta.bg.replace('#', '').toUpperCase()
		: EXCEL_PALETTE.skySoft
	const statusColorHex = statusMeta
		? statusMeta.color.replace('#', '').toUpperCase()
		: EXCEL_PALETTE.navy

	for (let r = 0; r < tableHeaderRowIdx; r++) {
		const rowArr = rows[r] || []
		const isEmptyRow = rowArr.every(
			v => v === '' || v === null || v === undefined,
		)

		for (let c = 0; c < colCount; c++) {
			const ref = XLSX.utils.encode_cell({ r, c })
			if (!ws[ref]) ws[ref] = { t: 's', v: '' }

			// 1. Главный фирменный баннер документа (строка 0)
			if (r === 0) {
				ws[ref].s = {
					font: { bold: true, sz: 12, color: { rgb: EXCEL_PALETTE.navy } },
					fill: { fgColor: { rgb: EXCEL_PALETTE.sky } },
					alignment: {
						horizontal: c === 1 || c === 4 ? 'left' : 'left',
						vertical: 'center',
					},
					border: {
						top: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
						bottom: { style: 'medium', color: { rgb: EXCEL_PALETTE.navy } },
					},
				}
				continue
			}

			if (isEmptyRow) continue

			// 2. Строка комментария клиента — яркий янтарный акцент на всю ширину
			if (r === commentRowIdx) {
				ws[ref].s = {
					font: {
						bold: c === 0,
						italic: c > 0,
						sz: 10,
						color: { rgb: EXCEL_PALETTE.amberText },
					},
					fill: { fgColor: { rgb: EXCEL_PALETTE.amber } },
					alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
					border: THIN_BORDER,
				}
				continue
			}

			// 3. Строка со статусом заявки и трек-номером
			if (r === statusRowIdx) {
				if (c === 1 && statusMeta) {
					ws[ref].s = {
						font: { bold: true, sz: 10, color: { rgb: statusColorHex } },
						fill: { fgColor: { rgb: statusBgHex } },
						alignment: { horizontal: 'center', vertical: 'center' },
						border: THIN_BORDER,
					}
					continue
				}
				if (c === 4 && String(rowArr[4] || '').trim() && rowArr[4] !== '—') {
					// Трек-номер выделяем голубым акцентом, чтобы сразу бросался в глаза
					ws[ref].s = {
						font: { bold: true, sz: 10.5, color: { rgb: EXCEL_PALETTE.navy } },
						fill: { fgColor: { rgb: EXCEL_PALETTE.skySoft } },
						alignment: { horizontal: 'center', vertical: 'center' },
						border: THIN_BORDER,
					}
					continue
				}
			}

			// 4. Обычные строки реквизитов (метки в колонках 0 и 3 — на мягком голубом фоне)
			const isLabelCol =
				(c === 0 || c === 3) && String(rowArr[c] || '').trim() !== ''
			const isImportantVal = r === 2 && (c === 1 || c === 4) // ПОСТАВЩИК и ПОКУПАТЕЛЬ

			ws[ref].s = {
				font: {
					bold: isLabelCol || isImportantVal,
					sz: 10,
					color: {
						rgb: isLabelCol ? EXCEL_PALETTE.navy : EXCEL_PALETTE.textMain,
					},
				},
				fill: {
					fgColor: {
						rgb: isLabelCol ? EXCEL_PALETTE.skySoft : EXCEL_PALETTE.white,
					},
				},
				alignment: { horizontal: 'left', vertical: 'center', wrapText: true },
				border: THIN_BORDER,
			}
		}
	}
}

/**
 * Стилизует стандартную 6-колоночную таблицу товаров заказа/сметы:
 * [№, Артикул, Наименование, Кол-во, Цена, Сумма] + строка ИТОГО.
 */
export function styleOrderItemsTable(ws, tableHeaderRowIdx, totalRowIdx) {
	const colCount = 6

	// Шапка таблицы (#0F172A + белый жирный текст)
	for (let c = 0; c < colCount; c++) {
		const ref = XLSX.utils.encode_cell({ r: tableHeaderRowIdx, c })
		if (!ws[ref]) ws[ref] = { t: 's', v: '' }
		ws[ref].s = {
			font: { bold: true, sz: 10.5, color: { rgb: EXCEL_PALETTE.white } },
			fill: { fgColor: { rgb: EXCEL_PALETTE.navy } },
			alignment: {
				horizontal: c === 2 ? 'left' : 'center',
				vertical: 'center',
				wrapText: true,
			},
			border: HEADER_BORDER,
		}
	}

	// Строки товаров (зебра + акцент на Артикул и Количество)
	for (let r = tableHeaderRowIdx + 1; r < totalRowIdx; r++) {
		const isEven = (r - tableHeaderRowIdx) % 2 === 0
		const rowBg = isEven ? EXCEL_PALETTE.zebra : EXCEL_PALETTE.white

		for (let c = 0; c < colCount; c++) {
			const ref = XLSX.utils.encode_cell({ r, c })
			if (!ws[ref]) ws[ref] = { t: 's', v: '' }

			const isSku = c === 1
			const isQty = c === 3
			const isSum = c === 5

			ws[ref].s = {
				font: {
					bold: isSku || isQty || isSum,
					sz: 10,
					color: { rgb: EXCEL_PALETTE.textMain },
				},
				fill: {
					fgColor: { rgb: isQty ? EXCEL_PALETTE.skyTint : rowBg },
				},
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
				border: THIN_BORDER,
			}
			if (c >= 4) ws[ref].z = '0.00'
		}
	}

	// Строка ИТОГО (янтарный акцент + двойная нижняя граница)
	for (let c = 0; c < colCount; c++) {
		const ref = XLSX.utils.encode_cell({ r: totalRowIdx, c })
		if (!ws[ref]) ws[ref] = { t: 's', v: '' }
		ws[ref].s = {
			font: { bold: true, sz: 11, color: { rgb: EXCEL_PALETTE.navy } },
			fill: { fgColor: { rgb: EXCEL_PALETTE.amber } },
			alignment: {
				horizontal: c === 3 ? 'center' : c >= 4 ? 'right' : 'left',
				vertical: 'center',
			},
			border: TOTAL_BORDER,
		}
		if (c === 5) ws[ref].z = '0.00'
	}
}
