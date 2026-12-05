import { ref } from 'vue'
import { describe, it, expect } from 'vitest'
import { useCartTotals } from '../useCartTotals.js'
import { useWholesaleMin } from '../useWholesaleMin.js'

describe('useCartTotals — расчёт корзины (Розница / Опт)', () => {
	const sampleItems = ref([
		{
			id: 1,
			name: 'Часы наручные A',
			retailPrice: 120,
			wholesalePrice: 80,
			quantity: 2,
			minWholesaleQty: 5,
		},
		{
			id: 2,
			name: 'Будильник B',
			retailPrice: 40,
			wholesalePrice: 25,
			quantity: 10,
			minWholesaleQty: 5,
		},
	])

	it('корректно считает розничную сумму и нулевую оптовую экономию', () => {
		const isWholesale = ref(false)
		const { totalCount, retailTotal, productsTotal, wholesaleSavings } =
			useCartTotals(sampleItems, isWholesale)

		expect(totalCount.value).toBe(12)
		expect(retailTotal.value).toBe(120 * 2 + 40 * 10) // 640
		expect(productsTotal.value).toBe(640)
		expect(wholesaleSavings.value).toBe(0)
	})

	it('пересчитывает цены по оптовому прайсу и показывает экономию для юрлиц', () => {
		const isWholesale = ref(true)
		const { retailTotal, productsTotal, wholesaleSavings, grandTotal } =
			useCartTotals(sampleItems, isWholesale)

		expect(retailTotal.value).toBe(640)
		expect(productsTotal.value).toBe(80 * 2 + 25 * 10) // 410
		expect(wholesaleSavings.value).toBe(230)
		expect(grandTotal.value).toBe(410)
	})
})

describe('useWholesaleMin — контроль минимальных оптовых партий', () => {
	it('блокирует оформление, если хотя бы по одной позиции не набрана мин. партия', () => {
		const items = ref([
			{ id: 1, quantity: 3, minWholesaleQty: 5 }, // не хватает 2 шт.
			{ id: 2, quantity: 6, minWholesaleQty: 5 }, // ок
		])
		const isWholesale = ref(true)

		const { getMissingWholesaleQty, hasUnmetWholesaleMin } = useWholesaleMin(
			items,
			isWholesale,
		)

		expect(getMissingWholesaleQty(items.value[0])).toBe(2)
		expect(getMissingWholesaleQty(items.value[1])).toBe(0)
		expect(hasUnmetWholesaleMin.value).toBe(true)

		// Увеличиваем до 5 шт. -> блокировка снимается
		items.value[0].quantity = 5
		expect(hasUnmetWholesaleMin.value).toBe(false)
	})

	it('не ограничивает розничного покупателя', () => {
		const items = ref([{ id: 1, quantity: 1, minWholesaleQty: 10 }])
		const isWholesale = ref(false)

		const { getMissingWholesaleQty, hasUnmetWholesaleMin } = useWholesaleMin(
			items,
			isWholesale,
		)

		expect(getMissingWholesaleQty(items.value[0])).toBe(0)
		expect(hasUnmetWholesaleMin.value).toBe(false)
	})
})
