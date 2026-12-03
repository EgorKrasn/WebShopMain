import { ref, computed } from 'vue'
import XLSX from 'xlsx-js-style'
import { parseOptionalNumber, parseOptionalInt } from '../utils/parseNumbers.js'
import { generateUpdateTemplate } from '../utils/adminExcelTemplates.js'
import { api } from '../services/api.js'

export function useAdminBulkUpdate(products, emit) {
	const stockMode = ref('add')
	const updateFileInput = ref(null)
	const updateFileName = ref('')
	const parsedUpdateRows = ref([])
	const isApplyingUpdate = ref(false)
	const isReplaceConfirmOpen = ref(false)
	const previewSearchQuery = ref('')

	const productsBySku = computed(() => {
		const map = new Map()
		for (const p of products.value) {
			if (p.sku) map.set(String(p.sku).trim().toLowerCase(), p)
		}
		return map
	})

	const downloadUpdateTemplate = () => generateUpdateTemplate(products.value)

	const handleUpdateFileChange = async event => {
		const file = event.target.files?.[0]
		event.target.value = ''
		if (!file) return

		emit('error', '')
		updateFileName.value = file.name
		parsedUpdateRows.value = []

		try {
			const buffer = await file.arrayBuffer()
			const wb = XLSX.read(buffer, { type: 'array' })
			const ws = wb.Sheets[wb.SheetNames[0]]
			const rawRows = XLSX.utils.sheet_to_json(ws, { defval: '' })

			const parsed = []
			for (const r of rawRows) {
				const sku = String(
					r['Артикул (SKU)*'] ?? r['Артикул'] ?? r['SKU'] ?? '',
				).trim()
				if (!sku) continue

				const retailPrice = parseOptionalNumber(
					r['Новая розничная цена (BYN)'] ?? r['Новая розница'],
				)
				const wholesalePrice = parseOptionalNumber(
					r['Новая оптовая цена (BYN)'] ?? r['Новый опт'],
				)
				const stockValue = parseOptionalInt(
					r['Остаток (прибавить или заменить, шт.)'] ?? r['Остаток'],
				)

				if (
					retailPrice === null &&
					wholesalePrice === null &&
					stockValue === null
				)
					continue

				const existing = productsBySku.value.get(sku.toLowerCase()) || null

				parsed.push({
					sku,
					found: Boolean(existing),
					name: existing
						? existing.name
						: String(
								r['Наименование (справочно)'] || 'Артикул не найден в базе',
							),
					currentRetail: existing ? Number(existing.retailPrice || 0) : null,
					currentWholesale: existing
						? Number(existing.wholesalePrice || 0)
						: null,
					currentStock: existing ? Number(existing.stock ?? 0) : null,
					retailPrice,
					wholesalePrice,
					stockValue,
				})
			}

			if (parsed.length === 0) {
				emit(
					'error',
					'В файле не найдено ни одной заполненной строки с изменениями.',
				)
				return
			}
			parsedUpdateRows.value = parsed
		} catch (err) {
			emit('error', 'Не удалось прочитать Excel-файл. Проверьте формат .xlsx')
		}
	}

	const validUpdateRows = computed(() =>
		parsedUpdateRows.value.filter(r => r.found),
	)
	const missingUpdateRows = computed(() =>
		parsedUpdateRows.value.filter(r => !r.found),
	)
	const stockAffectedCount = computed(
		() => validUpdateRows.value.filter(r => r.stockValue !== null).length,
	)
	const zeroStockReplaceCount = computed(
		() => validUpdateRows.value.filter(r => r.stockValue === 0).length,
	)

	const filteredUpdatePreview = computed(() => {
		const q = previewSearchQuery.value.trim().toLowerCase()
		if (!q) return parsedUpdateRows.value
		return parsedUpdateRows.value.filter(
			r =>
				r.sku.toLowerCase().includes(q) ||
				r.name.toLowerCase().includes(q) ||
				(r.colorName && r.colorName.toLowerCase().includes(q)),
		)
	})

	const calcPreviewStock = row => {
		if (!row.found || row.stockValue === null) return null
		if (stockMode.value === 'add')
			return Math.max(0, (row.currentStock ?? 0) + row.stockValue)
		return Math.max(0, row.stockValue)
	}

	const triggerApplyUpdate = () => {
		if (validUpdateRows.value.length === 0) return
		if (stockMode.value === 'replace' && stockAffectedCount.value > 0) {
			isReplaceConfirmOpen.value = true
			return
		}
		executeBulkUpdate()
	}

	const executeBulkUpdate = async () => {
		isReplaceConfirmOpen.value = false
		isApplyingUpdate.value = true
		emit('error', '')
		try {
			const res = await api.adminBulkUpdateProducts({
				stockMode: stockMode.value,
				items: validUpdateRows.value.map(r => ({
					sku: r.sku,
					retailPrice: r.retailPrice,
					wholesalePrice: r.wholesalePrice,
					stockValue: r.stockValue,
				})),
			})
			emit('updated')
			let msg = `Массовое обновление завершено: обновлено позиций — ${res.updatedCount}`
			if (res.notFoundSkus?.length)
				msg += ` (не найдено SKU: ${res.notFoundSkus.length})`
			emit('toast', msg)
			parsedUpdateRows.value = []
			updateFileName.value = ''
		} catch (err) {
			emit('error', err.message || 'Ошибка при массовом обновлении')
		} finally {
			isApplyingUpdate.value = false
		}
	}

	return {
		stockMode,
		updateFileInput,
		updateFileName,
		parsedUpdateRows,
		isApplyingUpdate,
		isReplaceConfirmOpen,
		previewSearchQuery,
		downloadUpdateTemplate,
		handleUpdateFileChange,
		validUpdateRows,
		missingUpdateRows,
		stockAffectedCount,
		zeroStockReplaceCount,
		filteredUpdatePreview,
		calcPreviewStock,
		triggerApplyUpdate,
		executeBulkUpdate,
	}
}
