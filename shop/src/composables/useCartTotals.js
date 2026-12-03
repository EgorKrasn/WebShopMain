import { computed } from 'vue'

/**
 * Расчёты сумм корзины с учётом роли пользователя.
 * Cart totals computed based on the user role.
 *
 * @param {import('vue').Ref<Array>|import('vue').ComputedRef<Array>} items
 * @param {import('vue').Ref<boolean>|import('vue').ComputedRef<boolean>} isWholesale
 */
export function useCartTotals(items, isWholesale) {
	const getUnitPrice = item => {
		return isWholesale.value ? item.wholesalePrice : item.retailPrice
	}

	const totalCount = computed(() =>
		items.value.reduce((sum, item) => sum + item.quantity, 0),
	)

	const retailTotal = computed(() =>
		items.value.reduce(
			(sum, item) => sum + item.retailPrice * item.quantity,
			0,
		),
	)

	const productsTotal = computed(() =>
		items.value.reduce(
			(sum, item) => sum + getUnitPrice(item) * item.quantity,
			0,
		),
	)

	const wholesaleSavings = computed(() =>
		isWholesale.value ? retailTotal.value - productsTotal.value : 0,
	)

	// Доставка обсуждается менеджером / Delivery cost is agreed with manager
	const deliveryCost = computed(() => 0)

	const grandTotal = computed(() => productsTotal.value + deliveryCost.value)

	return {
		getUnitPrice,
		totalCount,
		retailTotal,
		productsTotal,
		wholesaleSavings,
		grandTotal,
	}
}
