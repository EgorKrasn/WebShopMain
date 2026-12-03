import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

/**
 * Пагинация с синхронизацией номера страницы в URL (?page=N).
 * URL-synced pagination with ?page=N.
 *
 * @param {import('vue').Ref<Array>|import('vue').ComputedRef<Array>} sourceList
 *   Отфильтрованный список (computed). / Filtered list (computed).
 * @param {Object} opts
 * @param {number} [opts.itemsPerPage=24] — размер страницы / page size
 * @param {Array} [opts.resetDeps=[]] — источники, при изменении которых сбрасываем на 1-ю страницу
 *                                       sources that reset pagination to page 1
 */
export function usePagination(sourceList, opts = {}) {
	const { itemsPerPage = 24, resetDeps = [] } = opts
	const route = useRoute()
	const router = useRouter()

	const currentPage = computed(() => {
		const raw = Number(route.query.page)
		return Number.isInteger(raw) && raw > 0 ? raw : 1
	})

	const totalPages = computed(() =>
		Math.max(1, Math.ceil(sourceList.value.length / itemsPerPage)),
	)

	// Если в URL ?page=99, а страниц всего 3 — берём безопасную страницу
	// If URL has ?page=99 but there are only 3 pages — clamp
	const safePage = computed(() => Math.min(currentPage.value, totalPages.value))

	const paginatedItems = computed(() => {
		const start = (safePage.value - 1) * itemsPerPage
		return sourceList.value.slice(start, start + itemsPerPage)
	})

	// [1, '...', 4, 5, 6, '...', 12]
	const visiblePages = computed(() => {
		const total = totalPages.value
		const current = safePage.value
		if (total <= 7) {
			return Array.from({ length: total }, (_, i) => i + 1)
		}

		const pages = [1]
		if (current > 3) pages.push('...')

		const start = Math.max(2, current - 1)
		const end = Math.min(total - 1, current + 1)
		for (let i = start; i <= end; i++) pages.push(i)

		if (current < total - 2) pages.push('...')
		pages.push(total)
		return pages
	})

	const goToPage = (page, shouldScroll = true) => {
		const target = Math.min(Math.max(1, Number(page) || 1), totalPages.value)
		const nextQuery = { ...route.query }

		// Для 1-й страницы держим чистый URL без ?page=1
		// Keep a clean URL for page 1 (no ?page=1)
		if (target === 1) {
			delete nextQuery.page
		} else {
			nextQuery.page = String(target)
		}

		router.push({ query: nextQuery })

		if (shouldScroll) {
			const el = document.getElementById('catalog')
			if (el) {
				el.scrollIntoView({ behavior: 'smooth', block: 'start' })
			} else {
				window.scrollTo({ top: 0, behavior: 'smooth' })
			}
		}
	}

	// При смене фильтров — сброс на 1-ю страницу / Reset on filter change
	if (resetDeps.length > 0) {
		watch(resetDeps, () => {
			if (route.query.page) {
				const nextQuery = { ...route.query }
				delete nextQuery.page
				router.replace({ query: nextQuery })
			}
		})
	}

	// Если страница ушла за пределы — корректируем URL / Clamp out-of-range page
	watch([totalPages, currentPage], ([total, curr]) => {
		if (curr > total && route.query.page) {
			const nextQuery = { ...route.query }
			if (total <= 1) {
				delete nextQuery.page
			} else {
				nextQuery.page = String(total)
			}
			router.replace({ query: nextQuery })
		}
	})

	return {
		itemsPerPage,
		currentPage,
		safePage,
		totalPages,
		paginatedItems,
		visiblePages,
		goToPage,
	}
}
