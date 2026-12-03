import { ref, computed, watch } from 'vue'

/**
 * Логика фильтрации, сортировки и пагинации для таблицы товаров.
 * Filtering, sorting and pagination logic for the products table.
 *
 * @param {import('vue').Ref<Array>} products — все товары
 * @param {import('vue').Ref<Array>} categories — категории
 */
export function useAdminProductsFilters(products, categories) {
	const productSearch = ref('')
	const selectedCategory = ref('')
	const selectedSubcategory = ref('')
	const activeStockChip = ref('all') // 'all' | 'zero' | 'low' | 'promo' | 'no_image' | 'hidden'
	const activeGroupFilter = ref('')
	const sortBy = ref('default') // 'default' | 'stock_asc' | 'stock_desc' | 'price_asc' | 'price_desc'

	const PAGE_SIZE = 40
	const currentPage = ref(1)

	const filterSubcategories = computed(() => {
		if (!selectedCategory.value) return []
		const found = categories.value.find(c => c.name === selectedCategory.value)
		return found?.subcategories || []
	})

	const baseMatchedProducts = computed(() => {
		const q = productSearch.value.trim().toLowerCase()
		const grp = activeGroupFilter.value.trim().toLowerCase()

		return products.value.filter(p => {
			if (
				grp &&
				String(p.groupId || '')
					.trim()
					.toLowerCase() !== grp
			) {
				return false
			}
			if (selectedCategory.value && p.category !== selectedCategory.value) {
				return false
			}
			if (
				selectedSubcategory.value &&
				p.subcategory !== selectedSubcategory.value
			) {
				return false
			}
			if (!q) return true

			return (
				p.sku.toLowerCase().includes(q) ||
				p.name.toLowerCase().includes(q) ||
				(p.groupId && p.groupId.toLowerCase().includes(q)) ||
				(p.colorName && p.colorName.toLowerCase().includes(q))
			)
		})
	})

	const chipCounts = computed(() => {
		const list = baseMatchedProducts.value
		return {
			all: list.length,
			zero: list.filter(p => (p.stock ?? 0) <= 0).length,
			low: list.filter(p => (p.stock ?? 0) > 0 && (p.stock ?? 0) < 5).length,
			promo: list.filter(
				p => (p.discountPercent ?? 0) > 0 || Boolean(p.promoLabel),
			).length,
			no_image: list.filter(p => !p.image || !String(p.image).trim()).length,
			hidden: list.filter(p => Boolean(p.isHidden)).length,
		}
	})

	const filteredAndSortedProducts = computed(() => {
		let list = baseMatchedProducts.value

		if (activeStockChip.value === 'zero') {
			list = list.filter(p => (p.stock ?? 0) <= 0)
		} else if (activeStockChip.value === 'low') {
			list = list.filter(p => (p.stock ?? 0) > 0 && (p.stock ?? 0) < 5)
		} else if (activeStockChip.value === 'promo') {
			list = list.filter(
				p => (p.discountPercent ?? 0) > 0 || Boolean(p.promoLabel),
			)
		} else if (activeStockChip.value === 'no_image') {
			list = list.filter(p => !p.image || !String(p.image).trim())
		} else if (activeStockChip.value === 'hidden') {
			list = list.filter(p => Boolean(p.isHidden))
		}

		if (sortBy.value === 'default') return list

		const copy = [...list]
		if (sortBy.value === 'stock_asc') {
			copy.sort((a, b) => (a.stock ?? 0) - (b.stock ?? 0))
		} else if (sortBy.value === 'stock_desc') {
			copy.sort((a, b) => (b.stock ?? 0) - (a.stock ?? 0))
		} else if (sortBy.value === 'price_asc') {
			copy.sort((a, b) => (a.retailPrice ?? 0) - (b.retailPrice ?? 0))
		} else if (sortBy.value === 'price_desc') {
			copy.sort((a, b) => (b.retailPrice ?? 0) - (a.retailPrice ?? 0))
		}
		return copy
	})

	const totalPages = computed(() => {
		return Math.max(
			1,
			Math.ceil(filteredAndSortedProducts.value.length / PAGE_SIZE),
		)
	})

	const paginatedProducts = computed(() => {
		const start = (currentPage.value - 1) * PAGE_SIZE
		return filteredAndSortedProducts.value.slice(start, start + PAGE_SIZE)
	})

	const visiblePageNumbers = computed(() => {
		const total = totalPages.value
		const current = currentPage.value
		const pages = []
		for (let i = 1; i <= total; i++) {
			if (i === 1 || i === total || (i >= current - 2 && i <= current + 2)) {
				pages.push(i)
			} else if (pages[pages.length - 1] !== '...') {
				pages.push('...')
			}
		}
		return pages
	})

	watch(
		[
			productSearch,
			selectedCategory,
			selectedSubcategory,
			activeStockChip,
			activeGroupFilter,
			sortBy,
		],
		() => {
			currentPage.value = 1
		},
	)

	watch(totalPages, newTotal => {
		if (currentPage.value > newTotal) {
			currentPage.value = newTotal
		}
	})

	const filterByGroup = groupId => {
		activeGroupFilter.value = groupId
		activeStockChip.value = 'all'
	}

	const resetAllFilters = () => {
		productSearch.value = ''
		selectedCategory.value = ''
		selectedSubcategory.value = ''
		activeStockChip.value = 'all'
		activeGroupFilter.value = ''
		sortBy.value = 'default'
	}

	const hasActiveFilters = computed(() => {
		return Boolean(
			productSearch.value.trim() ||
			selectedCategory.value ||
			selectedSubcategory.value ||
			activeStockChip.value !== 'all' ||
			activeGroupFilter.value ||
			sortBy.value !== 'default',
		)
	})

	return {
		productSearch,
		selectedCategory,
		selectedSubcategory,
		activeStockChip,
		activeGroupFilter,
		sortBy,
		currentPage,
		PAGE_SIZE,
		filterSubcategories,
		chipCounts,
		filteredAndSortedProducts,
		paginatedProducts,
		totalPages,
		visiblePageNumbers,
		filterByGroup,
		resetAllFilters,
		hasActiveFilters,
	}
}
