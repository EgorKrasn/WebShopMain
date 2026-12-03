import { computed } from 'vue'

/**
 * Минимальные оптовые партии по позициям корзины.
 * Minimum wholesale quantities per cart item.
 *
 * @param {import('vue').Ref<Array>|import('vue').ComputedRef<Array>} items
 * @param {import('vue').Ref<boolean>|import('vue').ComputedRef<boolean>} isWholesale
 */
export function useWholesaleMin(items, isWholesale) {
	const getMinWholesaleQty = item => Number(item.minWholesaleQty || 1)

	const getMissingWholesaleQty = item => {
		if (!isWholesale.value) return 0
		const minQty = getMinWholesaleQty(item)
		return item.quantity < minQty ? minQty - item.quantity : 0
	}

	const hasUnmetWholesaleMin = computed(() => {
		if (!isWholesale.value) return false
		return items.value.some(item => getMissingWholesaleQty(item) > 0)
	})

	return {
		getMinWholesaleQty,
		getMissingWholesaleQty,
		hasUnmetWholesaleMin,
	}
}
