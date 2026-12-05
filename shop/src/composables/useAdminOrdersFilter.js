import { ref, computed } from 'vue'
import { normalizeOrderStatus } from '../utils/orderStatuses.js'
/**
 * Фильтрация и управление сворачиванием карточек заказов в админке.
 * Filtering and collapse logic for admin order cards.
 *
 * @param {import('vue').Ref<Array>|import('vue').ComputedRef<Array>} orders — список заказов
 */
export function useAdminOrdersFilter(orders) {
	const selectedOrderStatus = ref('all')
	const selectedOrderRole = ref('all')
	const orderSearchQuery = ref('')

	const collapsedOrderIds = ref(new Set())

	const isOrderCollapsed = id => collapsedOrderIds.value.has(id)

	const toggleOrderCollapse = id => {
		const next = new Set(collapsedOrderIds.value)
		if (next.has(id)) next.delete(id)
		else next.add(id)
		collapsedOrderIds.value = next
	}

	// Сначала фильтруем по роли и поиску (без учета статуса)
	// Filter by role and search (ignoring status yet)
	const baseFilteredOrders = computed(() => {
		const q = orderSearchQuery.value.trim().toLowerCase()

		return orders.value.filter(order => {
			const matchesRole =
				selectedOrderRole.value === 'all' ||
				order.role === selectedOrderRole.value

			if (!matchesRole) return false
			if (!q) return true

			const numberMatch = (order.number || '').toLowerCase().includes(q)
			const nameMatch = (order.recipient?.full_name || '')
				.toLowerCase()
				.includes(q)
			const phoneMatch = (order.recipient?.phone || '')
				.toLowerCase()
				.includes(q)
			const companyMatch = (order.companyName || '').toLowerCase().includes(q)
			const unpMatch = (order.unp || '').toLowerCase().includes(q)
			const trackMatch = (order.trackCode || '').toLowerCase().includes(q)
			const itemsMatch = (order.items || []).some(
				i =>
					(i.sku || '').toLowerCase().includes(q) ||
					(i.name || '').toLowerCase().includes(q),
			)

			return (
				numberMatch ||
				nameMatch ||
				phoneMatch ||
				companyMatch ||
				unpMatch ||
				trackMatch ||
				itemsMatch
			)
		})
	})
	// Считаем количество заказов для каждого статуса (для бейджей на кнопках)
	// Count orders per status (for filter pills)
	const orderCountsByStatus = computed(() => {
		const counts = { all: baseFilteredOrders.value.length }
		for (const order of baseFilteredOrders.value) {
			const normStatus = normalizeOrderStatus(order.status)
			counts[normStatus] = (counts[normStatus] || 0) + 1
		}
		return counts
	})

	// Финальная фильтрация (с учетом выбранного статуса)
	// Final filtering (respecting the selected status)
	const filteredAdminOrders = computed(() => {
		if (selectedOrderStatus.value === 'all') {
			return baseFilteredOrders.value
		}
		return baseFilteredOrders.value.filter(
			o => normalizeOrderStatus(o.status) === selectedOrderStatus.value,
		)
	})

	const allFilteredCollapsed = computed(() => {
		if (filteredAdminOrders.value.length === 0) return false
		return filteredAdminOrders.value.every(o =>
			collapsedOrderIds.value.has(o.id),
		)
	})

	const collapseAllOrders = () => {
		collapsedOrderIds.value = new Set(filteredAdminOrders.value.map(o => o.id))
	}

	const expandAllOrders = () => {
		collapsedOrderIds.value = new Set()
	}

	const resetOrderFilters = () => {
		orderSearchQuery.value = ''
		selectedOrderRole.value = 'all'
		selectedOrderStatus.value = 'all'
	}

	return {
		selectedOrderStatus,
		selectedOrderRole,
		orderSearchQuery,
		isOrderCollapsed,
		toggleOrderCollapse,
		orderCountsByStatus,
		filteredAdminOrders,
		allFilteredCollapsed,
		collapseAllOrders,
		expandAllOrders,
		resetOrderFilters,
	}
}
