import { ref } from 'vue'
import * as XLSX from 'xlsx'
import { api } from '../services/api.js'
import {
	saveWorkbookCrossPlatform,
	workbookToBlob,
} from '../utils/excelExport.js'

/**
 * Excel-смета корзины для оптовиков: сборка, скачивание, отправка на email.
 * Wholesale cart Excel estimate: build, download, email.
 *
 * @param {Object} deps
 * @param {import('vue').Ref<Array>} deps.items
 * @param {import('vue').Ref<boolean>} deps.isWholesale
 * @param {import('vue').Ref<Object|null>} deps.currentUser
 * @param {import('vue').ComputedRef<number>} deps.productsTotal
 * @param {(item: object) => number} deps.getUnitPrice
 */
export function useCartSmeta({
	items,
	isWholesale,
	currentUser,
	productsTotal,
	getUnitPrice,
}) {
	const emailState = ref('idle') // 'idle' | 'sending' | 'sent' | 'error'
	const emailMessage = ref('')

	const buildWorkbook = () => {
		if (!isWholesale.value || items.value.length === 0) return null

		const today = new Date().toLocaleDateString('ru-RU')

		const sheetRows = [
			['ПРЕДВАРИТЕЛЬНАЯ СМЕТА ЗАКАЗА', '', '', 'Дата:', today],
			[],
			[
				'ПОСТАВЩИК:',
				'ООО «Сандринтайм»',
				'',
				'ПОКУПАТЕЛЬ:',
				currentUser.value?.name || '—',
			],
			[
				'УНП поставщика:',
				'690876665',
				'',
				'УНП покупателя:',
				currentUser.value?.unp || '—',
			],
			[
				'Юридический адрес:',
				'223053, Минский р-н, Боровлянский с/с, д. Боровая, д. 7, ком. 1',
				'',
				'Контактное лицо:',
				currentUser.value?.contactName || '—',
			],
			[
				'Фактический адрес:',
				'Минский р-н, пересечение Логойского тракта и МКАД, ТРЦ «Экспобел», пав. 218/219',
				'',
				'Email:',
				currentUser.value?.email || '—',
			],
			['Телефоны:', '+375 (29) 651-19-83, +375 (29) 000-00-00', '', '', ''],
			[],
			[
				'№',
				'Артикул',
				'Наименование товара',
				'Кол-во (шт.)',
				'Оптовая цена (BYN)',
				'Сумма (BYN)',
			],
		]

		items.value.forEach((item, index) => {
			const qty = Number(item.quantity || 0)
			const price = Number(getUnitPrice(item) || 0)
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
			'ИТОГО ПО СМЕТЕ (BYN):',
			Number(productsTotal.value.toFixed(2)),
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
		XLSX.utils.book_append_sheet(workbook, worksheet, 'Смета заказа')
		return workbook
	}

	const exportToExcel = async () => {
		const workbook = buildWorkbook()
		if (!workbook) return

		const fileDate = new Date().toISOString().slice(0, 10)
		await saveWorkbookCrossPlatform(
			workbook,
			`Smeta_SandrinTime_${fileDate}.xlsx`,
		)
	}

	const emailToUser = async () => {
		if (emailState.value === 'sending') return
		const workbook = buildWorkbook()
		if (!workbook) return

		const fileDate = new Date().toISOString().slice(0, 10)
		const filename = `Smeta_SandrinTime_${fileDate}.xlsx`
		const blob = workbookToBlob(workbook)

		emailState.value = 'sending'
		emailMessage.value = ''

		try {
			const res = await api.sendExcelToEmail(blob, filename, 'smeta')
			emailState.value = 'sent'
			emailMessage.value = `Смета отправлена на ${res.email}`
			setTimeout(() => {
				emailState.value = 'idle'
				emailMessage.value = ''
			}, 5000)
		} catch (err) {
			emailState.value = 'error'
			emailMessage.value = err.message
			setTimeout(() => {
				emailState.value = 'idle'
				emailMessage.value = ''
			}, 5000)
		}
	}

	return {
		emailState,
		emailMessage,
		exportToExcel,
		emailToUser,
	}
}
