import { ref, computed } from 'vue'
import XLSX from 'xlsx-js-style'
import { parseOptionalNumber, parseOptionalInt } from '../utils/parseNumbers.js'
import { generateCreateTemplate } from '../utils/adminExcelTemplates.js'
import { api } from '../services/api.js'

export function useAdminBulkCreate(products, categories, emit) {
	const createFileInput = ref(null)
	const createFileName = ref('')
	const parsedCreateRows = ref([])
	const isApplyingCreate = ref(false)
	const createAsHidden = ref(true)

	const productsBySku = computed(() => {
		const map = new Map()
		for (const p of products.value) {
			if (p.sku) map.set(String(p.sku).trim().toLowerCase(), p)
		}
		return map
	})

	const categorySubcategoriesMap = computed(() => {
		const map = new Map()
		for (const c of categories.value || []) {
			const catName = String(c.name || '').trim()
			if (!catName) continue
			const subs = Array.isArray(c.subcategories)
				? c.subcategories.map(s => String(s).trim()).filter(Boolean)
				: []
			map.set(catName, new Set(subs))
		}
		return map
	})

	const downloadCreateTemplate = () => generateCreateTemplate(categories.value)

	const handleCreateFileChange = async event => {
		const file = event.target.files?.[0]
		event.target.value = ''
		if (!file) return

		emit('error', '')
		createFileName.value = file.name
		parsedCreateRows.value = []

		try {
			const buffer = await file.arrayBuffer()
			const wb = XLSX.read(buffer, { type: 'array' })
			const ws = wb.Sheets[wb.SheetNames[0]]
			const rawRows = XLSX.utils.sheet_to_json(ws, { defval: '' })

			const seenInFile = new Set()
			const parsed = []

			for (const r of rawRows) {
				const sku = String(r['Артикул (SKU)*'] ?? r['Артикул'] ?? '').trim()
				const name = String(
					r['Наименование*'] ?? r['Наименование'] ?? '',
				).trim()
				const groupId = String(
					r['Группа цвета (groupId)*'] ??
						r['Группа цвета (groupId)'] ??
						r['Группа цвета'] ??
						'',
				).trim()
				const colorName = String(r['Цвет*'] ?? r['Цвет'] ?? '').trim()
				const category = String(r['Категория*'] ?? r['Категория'] ?? '').trim()
				const subcategory = String(
					r['Подкатегория*'] ?? r['Подкатегория'] ?? '',
				).trim()

				if (
					!sku &&
					!name &&
					!groupId &&
					!colorName &&
					!category &&
					!subcategory
				)
					continue
				if (sku.toUpperCase() === 'ПРИМЕР-001') continue

				const specs = String(
					r['Краткие характеристики'] ?? r['Характеристики'] ?? '',
				).trim()
				const description = String(r['Описание'] ?? '').trim()
				const promoLabel = String(r['Акционный бейдж'] ?? '').trim()

				const retailPrice =
					parseOptionalNumber(
						r['Розничная цена (BYN)'] ??
							r['Розничная цена (BYN)*'] ??
							r['Розничная цена'],
					) ?? 0
				const wholesalePrice =
					parseOptionalNumber(
						r['Оптовая цена (BYN)'] ??
							r['Оптовая цена (BYN)*'] ??
							r['Оптовая цена'],
					) ?? 0
				const minWholesaleQty = Math.max(
					1,
					parseOptionalInt(r['Мин. партия опт (шт.)']) ?? 5,
				)
				const stock = Math.max(
					0,
					parseOptionalInt(r['Начальный остаток (шт.)']) ?? 0,
				)
				const oldRetailPrice = parseOptionalNumber(r['Старая розница (BYN)'])
				const oldWholesalePrice = parseOptionalNumber(r['Старый опт (BYN)'])

				const allowedSubs = categorySubcategoriesMap.value.get(category)

				let errorReason = ''
				if (!sku) errorReason = 'Не указан артикул'
				else if (!groupId) errorReason = 'Не указана группа цвета'
				else if (!colorName) errorReason = 'Не указан цвет'
				else if (!category) errorReason = 'Не указана категория'
				else if (categorySubcategoriesMap.value.size > 0 && !allowedSubs)
					errorReason = `Категория «${category}» не найдена`
				else if (!subcategory) errorReason = 'Не указана подкатегория'
				else if (
					allowedSubs &&
					allowedSubs.size > 0 &&
					!allowedSubs.has(subcategory)
				)
					errorReason = `Подкатегория «${subcategory}» не входит в «${category}»`
				else if (!name) errorReason = 'Не указано наименование'
				else if (productsBySku.value.has(sku.toLowerCase()))
					errorReason = 'Артикул уже есть в каталоге'
				else if (seenInFile.has(sku.toLowerCase()))
					errorReason = 'Дубликат артикула внутри файла'

				if (sku) seenInFile.add(sku.toLowerCase())

				parsed.push({
					sku,
					groupId,
					colorName,
					category,
					subcategory,
					name,
					specs,
					description,
					retailPrice,
					wholesalePrice,
					minWholesaleQty,
					stock,
					oldRetailPrice,
					oldWholesalePrice,
					promoLabel,
					isValid: !errorReason,
					errorReason,
				})
			}

			if (parsed.length === 0) {
				emit('error', 'В файле не найдено новых строк для добавления.')
				return
			}
			parsedCreateRows.value = parsed
		} catch (err) {
			emit('error', 'Не удалось прочитать Excel-файл.')
		}
	}

	const validCreateRows = computed(() =>
		parsedCreateRows.value.filter(r => r.isValid),
	)
	const invalidCreateRows = computed(() =>
		parsedCreateRows.value.filter(r => !r.isValid),
	)

	const executeBulkCreate = async () => {
		if (validCreateRows.value.length === 0) return
		isApplyingCreate.value = true
		emit('error', '')
		try {
			const res = await api.adminBulkCreateProducts({
				items: validCreateRows.value.map(r => ({
					...r,
					isHidden: createAsHidden.value,
				})),
			})
			emit('updated')
			let msg = `Успешно создано карточек товаров: ${res.createdCount} шт.`
			if (createAsHidden.value) msg += ' (скрыты с витрины)'
			if (res.skipped?.length) msg += ` • пропущено: ${res.skipped.length}`
			emit('toast', msg)
			parsedCreateRows.value = []
			createFileName.value = ''
		} catch (err) {
			emit('error', err.message || 'Ошибка при массовом добавлении карточек')
		} finally {
			isApplyingCreate.value = false
		}
	}

	return {
		createFileInput,
		createFileName,
		parsedCreateRows,
		isApplyingCreate,
		createAsHidden,
		downloadCreateTemplate,
		handleCreateFileChange,
		validCreateRows,
		invalidCreateRows,
		executeBulkCreate,
	}
}
