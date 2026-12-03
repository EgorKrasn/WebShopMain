import { ref, reactive, computed, watch } from 'vue'
import { api } from '../services/api.js'

export function useAdminProductForm(props, emit) {
	const isSaving = ref(false)
	const applyToGroup = ref(false)

	const groupSyncOptions = reactive({
		category: true,
		specsAndAttrs: true,
		pricesAndPromo: true,
	})

	const productForm = reactive({
		sku: '',
		groupId: '',
		colorName: '',
		category: 'Наручные часы',
		subcategory: '',
		name: '',
		specs: '',
		description: '',
		image: '',
		icon: '⌚',
		minWholesaleQty: 5,
		stock: 10,
		isHidden: false,
		retailPrice: 0,
		wholesalePrice: 0,
		oldRetailPrice: null,
		oldWholesalePrice: null,
		promoLabel: '',
		discountPercent: 0,
		attributes: [],
	})

	const generateUniqueCopySku = baseSku => {
		const cleanBase = String(baseSku || 'ST-NEW').trim()
		const existingSkus = new Set(
			props.allProducts.map(p => p.sku.toLowerCase()),
		)
		let candidate = `${cleanBase}-COPY`
		let counter = 2
		while (existingSkus.has(candidate.toLowerCase())) {
			candidate = `${cleanBase}-COPY-${counter}`
			counter++
		}
		return candidate
	}

	const initForm = () => {
		applyToGroup.value = false
		groupSyncOptions.category = true
		groupSyncOptions.specsAndAttrs = true
		groupSyncOptions.pricesAndPromo = true

		const defaultCategory = props.categories[0]?.name || 'Наручные часы'

		if (!props.product || props.mode === 'create') {
			Object.assign(productForm, {
				sku: '',
				groupId: '',
				colorName: '',
				category: defaultCategory,
				subcategory: '',
				name: '',
				specs: '',
				description: '',
				image: '',
				icon: '⌚',
				retailPrice: 25,
				wholesalePrice: 16,
				minWholesaleQty: 10,
				stock: 20,
				isHidden: false,
				oldRetailPrice: null,
				oldWholesalePrice: null,
				promoLabel: '',
				discountPercent: 0,
				attributes: [
					{ label: 'Механизм', value: 'Кварцевый' },
					{ label: 'Материал', value: 'Пластик' },
					{ label: 'Гарантия', value: '12 месяцев' },
				],
			})
			return
		}

		const p = props.product
		const isDuplicate = props.mode === 'duplicate'
		const existingAttrs =
			Array.isArray(p.attributes) && p.attributes.length > 0
				? p.attributes.map(a => ({ label: a.label, value: a.value }))
				: [
						{ label: 'Механизм', value: p.mechanism || '' },
						{ label: 'Материал', value: p.caseMaterial || '' },
						{ label: 'Гарантия', value: p.warranty || '12 месяцев' },
					]

		Object.assign(productForm, {
			sku: isDuplicate ? generateUniqueCopySku(p.sku) : p.sku || '',
			groupId: p.groupId || '',
			colorName: p.colorName || '',
			category: p.category || defaultCategory,
			subcategory: p.subcategory || '',
			name: isDuplicate && p.name ? `${p.name} (копия)` : p.name || '',
			specs: p.specs || '',
			description: p.description || '',
			image: p.image || '',
			icon: p.icon || '⌚',
			retailPrice: p.retailPrice || 0,
			wholesalePrice: p.wholesalePrice || 0,
			minWholesaleQty: p.minWholesaleQty || 5,
			stock: p.stock ?? 0,
			isHidden: Boolean(p.isHidden),
			oldRetailPrice: p.oldRetailPrice || null,
			oldWholesalePrice: p.oldWholesalePrice || null,
			promoLabel: p.promoLabel || '',
			discountPercent: p.discountPercent || 0,
			attributes: existingAttrs,
		})
	}

	watch(
		() => [props.isOpen, props.mode, props.product],
		([opened]) => {
			if (opened) initForm()
		},
		{ immediate: true },
	)

	const availableSubcategories = computed(() => {
		const found = props.categories.find(c => c.name === productForm.category)
		return found?.subcategories || []
	})

	const siblingGroupProducts = computed(() => {
		const gid = String(productForm.groupId || '')
			.trim()
			.toLowerCase()
		if (!gid) return []
		const currentId = props.mode === 'edit' ? props.product?.id : null
		return props.allProducts.filter(
			item =>
				item.id !== currentId &&
				String(item.groupId || '')
					.trim()
					.toLowerCase() === gid,
		)
	})

	const onDiscountPercentInput = () => {
		const pct = Number(productForm.discountPercent)

		if (!pct || pct <= 0) {
			if (
				productForm.oldRetailPrice &&
				productForm.oldRetailPrice > productForm.retailPrice
			) {
				productForm.retailPrice = Number(productForm.oldRetailPrice)
			}
			productForm.oldRetailPrice = null

			if (
				productForm.oldWholesalePrice &&
				productForm.oldWholesalePrice > productForm.wholesalePrice
			) {
				productForm.wholesalePrice = Number(productForm.oldWholesalePrice)
			}
			productForm.oldWholesalePrice = null
			return
		}

		const clampedPct = Math.min(pct, 99)
		productForm.discountPercent = clampedPct
		const multiplier = 1 - clampedPct / 100

		const baseRetail =
			productForm.oldRetailPrice && productForm.oldRetailPrice > 0
				? Number(productForm.oldRetailPrice)
				: Number(productForm.retailPrice || 0)

		if (baseRetail > 0) {
			productForm.oldRetailPrice = baseRetail
			productForm.retailPrice = Number((baseRetail * multiplier).toFixed(2))
		}

		if (productForm.oldWholesalePrice && productForm.oldWholesalePrice > 0) {
			productForm.wholesalePrice = Number(
				(Number(productForm.oldWholesalePrice) * multiplier).toFixed(2),
			)
		}
	}

	const submitProductForm = async () => {
		emit('error', '')
		isSaving.value = true

		const cleanAttributes = productForm.attributes
			.filter(a => a.label.trim() && a.value.trim())
			.map(a => ({ label: a.label.trim(), value: a.value.trim() }))

		const payload = {
			sku: productForm.sku,
			groupId: productForm.groupId,
			colorName: productForm.colorName,
			category: productForm.category,
			subcategory: productForm.subcategory,
			name: productForm.name,
			specs: productForm.specs,
			description: productForm.description,
			image: productForm.image,
			icon: productForm.icon,
			retailPrice: Number(productForm.retailPrice),
			wholesalePrice: Number(productForm.wholesalePrice),
			minWholesaleQty: Number(productForm.minWholesaleQty),
			stock: Number(productForm.stock),
			isHidden: Boolean(productForm.isHidden),
			attributes: cleanAttributes,
			oldRetailPrice: productForm.oldRetailPrice
				? Number(productForm.oldRetailPrice)
				: null,
			oldWholesalePrice: productForm.oldWholesalePrice
				? Number(productForm.oldWholesalePrice)
				: null,
			promoLabel: productForm.promoLabel || '',
		}

		try {
			if (props.mode === 'edit' && props.product?.id) {
				await api.adminUpdateProduct(props.product.id, payload)
			} else {
				await api.adminCreateProduct(payload)
			}

			let syncedCount = 0
			if (applyToGroup.value && siblingGroupProducts.value.length > 0) {
				const sharedPatch = {}
				if (groupSyncOptions.category) {
					sharedPatch.category = payload.category
					sharedPatch.subcategory = payload.subcategory
				}
				if (groupSyncOptions.specsAndAttrs) {
					sharedPatch.specs = payload.specs
					sharedPatch.description = payload.description
					sharedPatch.attributes = cleanAttributes
				}
				if (groupSyncOptions.pricesAndPromo) {
					sharedPatch.retailPrice = payload.retailPrice
					sharedPatch.wholesalePrice = payload.wholesalePrice
					sharedPatch.minWholesaleQty = payload.minWholesaleQty
					sharedPatch.oldRetailPrice = payload.oldRetailPrice
					sharedPatch.oldWholesalePrice = payload.oldWholesalePrice
					sharedPatch.promoLabel = payload.promoLabel
				}

				if (Object.keys(sharedPatch).length > 0) {
					await Promise.all(
						siblingGroupProducts.value.map(sibling =>
							api.adminUpdateProduct(sibling.id, sharedPatch),
						),
					)
					syncedCount = siblingGroupProducts.value.length
				}
			}

			if (syncedCount > 0) {
				emit(
					'toast',
					`Товар сохранён и синхронизирован с ${syncedCount} расцветками группы`,
				)
			} else {
				emit(
					'toast',
					props.mode === 'edit'
						? 'Товар успешно обновлён'
						: 'Новый товар добавлен в каталог',
				)
			}
			emit('saved')
			emit('close')
		} catch (err) {
			emit('error', err.message || 'Ошибка сохранения товара')
		} finally {
			isSaving.value = false
		}
	}

	return {
		productForm,
		isSaving,
		applyToGroup,
		groupSyncOptions,
		availableSubcategories,
		siblingGroupProducts,
		initForm,
		onDiscountPercentInput,
		submitProductForm,
	}
}
