import { ref } from 'vue'
import { api } from '../services/api.js'

/**
 * Управление данными админ-панели: загрузка, кэш, действия с заказами/товарами.
 * Admin panel data management: fetching, caching, order/product actions.
 *
 * @param {Function} emit — emit из AdminPanel (для обновления App.vue)
 */
export function useAdminData(emit) {
	const isLoading = ref(false)
	const actionMessage = ref('')
	const errorMessage = ref('')

	const wholesaleRequests = ref([])
	const allOrders = ref([])
	const archiveOrders = ref([])
	const allProducts = ref([])
	const allCategories = ref([])

	const orderDrafts = ref({})
	const productQuickDrafts = ref({})

	const ordersTotalCount = ref(0)
	const hasMoreOrders = ref(false)
	const isLoadingMoreOrders = ref(false)

	const archiveTotalCount = ref(0)
	const hasMoreArchive = ref(false)
	const isLoadingMoreArchive = ref(false)

	const ORDERS_PAGE_SIZE = 20

	const showToast = msg => {
		actionMessage.value = msg
		setTimeout(() => {
			actionMessage.value = ''
		}, 3000)
	}

	const setError = msg => {
		errorMessage.value = msg
	}

	const fillOrderDrafts = ordersArray => {
		const updated = { ...orderDrafts.value }
		for (const o of ordersArray) {
			updated[o.id] = { status: o.status, trackCode: o.trackCode || '' }
		}
		orderDrafts.value = updated
	}

	const syncProductsState = productsList => {
		allProducts.value = Array.isArray(productsList) ? productsList : []
		const pDrafts = {}
		for (const p of allProducts.value) {
			pDrafts[p.id] = {
				retailPrice: p.retailPrice,
				wholesalePrice: p.wholesalePrice,
				stock: p.stock ?? 0,
			}
		}
		productQuickDrafts.value = pDrafts
	}

	const loadAdminData = async () => {
		isLoading.value = true
		errorMessage.value = ''
		try {
			const [reqRes, ordersRes, productsRes, categoriesRes, archiveRes] =
				await Promise.allSettled([
					api.adminGetWholesaleRequests(),
					api.adminGetOrders('active', ORDERS_PAGE_SIZE, 0),
					api.getProducts(),
					api.getCategories(),
					api.adminGetOrders('archive', ORDERS_PAGE_SIZE, 0),
				])

			if (reqRes.status === 'fulfilled') {
				wholesaleRequests.value = Array.isArray(reqRes.value)
					? reqRes.value
					: []
			}

			orderDrafts.value = {}

			if (ordersRes.status === 'fulfilled') {
				const data = ordersRes.value
				const items = Array.isArray(data)
					? data
					: Array.isArray(data?.items)
						? data.items
						: []
				allOrders.value = items
				ordersTotalCount.value = Array.isArray(data)
					? items.length
					: (data?.total ?? items.length)
				hasMoreOrders.value = Boolean(data?.hasMore)
				fillOrderDrafts(allOrders.value)
			}

			if (archiveRes.status === 'fulfilled') {
				const aData = archiveRes.value
				const aItems = Array.isArray(aData)
					? aData
					: Array.isArray(aData?.items)
						? aData.items
						: []
				archiveOrders.value = aItems
				archiveTotalCount.value = Array.isArray(aData)
					? aItems.length
					: (aData?.total ?? aItems.length)
				hasMoreArchive.value = Boolean(aData?.hasMore)
				fillOrderDrafts(archiveOrders.value)
			}

			if (productsRes.status === 'fulfilled') {
				syncProductsState(productsRes.value)
			}

			if (categoriesRes.status === 'fulfilled') {
				allCategories.value = Array.isArray(categoriesRes.value)
					? categoriesRes.value
					: []
			}

			const firstRejected = [
				reqRes,
				ordersRes,
				productsRes,
				categoriesRes,
				archiveRes,
			].find(r => r.status === 'rejected')
			if (firstRejected) {
				errorMessage.value =
					firstRejected.reason?.message || 'Часть данных не загрузилась'
			}
		} finally {
			isLoading.value = false
		}
	}

	const handleWholesaleDecision = async ({ userId, decision }) => {
		errorMessage.value = ''
		try {
			await api.adminReviewWholesale(userId, decision)
			const target = wholesaleRequests.value.find(u => u.id === userId)
			if (target) {
				target.wholesaleStatus = decision
				target.role = decision === 'approved' ? 'wholesale' : 'retail'
			}
			showToast(
				decision === 'approved'
					? 'Оптовый доступ одобрен!'
					: 'Заявка отклонена',
			)
		} catch (err) {
			errorMessage.value = err.message || 'Не удалось обновить статус юрлица'
		}
	}

	const fetchOrdersList = async (reset = true) => {
		const offset = reset ? 0 : allOrders.value.length
		if (!reset) isLoadingMoreOrders.value = true
		try {
			const res = await api.adminGetOrders('active', ORDERS_PAGE_SIZE, offset)
			const loadedItems = Array.isArray(res?.items) ? res.items : []
			allOrders.value = reset
				? loadedItems
				: [...allOrders.value, ...loadedItems]
			ordersTotalCount.value = res?.total ?? allOrders.value.length
			hasMoreOrders.value = Boolean(res?.hasMore)
			fillOrderDrafts(loadedItems)
		} finally {
			isLoadingMoreOrders.value = false
		}
	}

	const fetchArchiveList = async (reset = true) => {
		const offset = reset ? 0 : archiveOrders.value.length
		if (!reset) isLoadingMoreArchive.value = true
		try {
			const res = await api.adminGetOrders('archive', ORDERS_PAGE_SIZE, offset)
			const loadedItems = Array.isArray(res?.items) ? res.items : []
			archiveOrders.value = reset
				? loadedItems
				: [...archiveOrders.value, ...loadedItems]
			archiveTotalCount.value = res?.total ?? archiveOrders.value.length
			hasMoreArchive.value = Boolean(res?.hasMore)
			fillOrderDrafts(loadedItems)
		} finally {
			isLoadingMoreArchive.value = false
		}
	}

	const saveOrderChanges = async orderId => {
		const draft = orderDrafts.value[orderId]
		if (!draft) return
		errorMessage.value = ''
		try {
			await api.adminUpdateOrder(orderId, {
				status: draft.status,
				trackCode: draft.trackCode,
			})

			const isArchivedStatus =
				draft.status === 'completed' || draft.status === 'cancelled'
			const activeIdx = allOrders.value.findIndex(o => o.id === orderId)
			const archiveIdx = archiveOrders.value.findIndex(o => o.id === orderId)

			if (activeIdx !== -1) {
				const updatedOrder = {
					...allOrders.value[activeIdx],
					status: draft.status,
					trackCode: draft.trackCode,
				}
				if (isArchivedStatus) {
					allOrders.value.splice(activeIdx, 1)
					ordersTotalCount.value = Math.max(0, ordersTotalCount.value - 1)
					archiveOrders.value.unshift(updatedOrder)
					archiveTotalCount.value += 1
				} else {
					allOrders.value[activeIdx] = updatedOrder
				}
			} else if (archiveIdx !== -1) {
				const updatedOrder = {
					...archiveOrders.value[archiveIdx],
					status: draft.status,
					trackCode: draft.trackCode,
				}
				if (!isArchivedStatus) {
					archiveOrders.value.splice(archiveIdx, 1)
					archiveTotalCount.value = Math.max(0, archiveTotalCount.value - 1)
					allOrders.value.unshift(updatedOrder)
					ordersTotalCount.value += 1
				} else {
					archiveOrders.value[archiveIdx] = updatedOrder
				}
			}

			if (draft.status === 'cancelled' || archiveIdx !== -1) {
				const freshProducts = await api.getProducts()
				if (Array.isArray(freshProducts)) {
					syncProductsState(freshProducts)
					emit('products-updated')
				}
			}

			showToast(
				draft.status === 'cancelled'
					? 'Заказ отменён, остатки возвращены на склад'
					: isArchivedStatus
						? 'Заказ перенесён в архив'
						: 'Статус заказа обновлён',
			)
		} catch (err) {
			errorMessage.value = err.message || 'Ошибка сохранения заказа'
		}
	}

	const handleDeleteOrder = async ({ order, fromArchive }) => {
		const warningText = fromArchive
			? `Удалить архивный заказ №${order.number} из истории навсегда?`
			: `Удалить активный заказ №${order.number}? Товары из заказа автоматически вернутся на склад.`
		if (!confirm(warningText)) return

		errorMessage.value = ''
		try {
			await api.adminDeleteOrder(order.id)
			if (fromArchive) {
				archiveOrders.value = archiveOrders.value.filter(o => o.id !== order.id)
				archiveTotalCount.value = Math.max(0, archiveTotalCount.value - 1)
			} else {
				allOrders.value = allOrders.value.filter(o => o.id !== order.id)
				ordersTotalCount.value = Math.max(0, ordersTotalCount.value - 1)
				const freshProducts = await api.getProducts()
				if (Array.isArray(freshProducts)) {
					syncProductsState(freshProducts)
					emit('products-updated')
				}
			}
			showToast(
				fromArchive
					? 'Запись удалена из архива'
					: 'Заказ удалён, остатки возвращены на склад',
			)
		} catch (err) {
			errorMessage.value = err.message || 'Не удалось удалить заказ'
		}
	}

	const handleProductsUpdated = async () => {
		try {
			const freshProducts = await api.getProducts()
			syncProductsState(freshProducts)
			emit('products-updated')
		} catch (err) {
			errorMessage.value = err.message || 'Не удалось обновить список товаров'
		}
	}

	const handleCategoriesUpdated = async () => {
		try {
			const freshCategories = await api.getCategories()
			allCategories.value = Array.isArray(freshCategories)
				? freshCategories
				: []
			emit('categories-updated')
		} catch (err) {
			errorMessage.value = err.message || 'Не удалось обновить категории'
		}
	}

	const handleCatalogRestored = async () => {
		await loadAdminData()
		emit('categories-updated')
		emit('catalog-restored')
	}

	return {
		isLoading,
		actionMessage,
		errorMessage,
		wholesaleRequests,
		allOrders,
		archiveOrders,
		allProducts,
		allCategories,
		orderDrafts,
		productQuickDrafts,
		ordersTotalCount,
		hasMoreOrders,
		isLoadingMoreOrders,
		archiveTotalCount,
		hasMoreArchive,
		isLoadingMoreArchive,
		showToast,
		setError,
		loadAdminData,
		handleWholesaleDecision,
		fetchOrdersList,
		fetchArchiveList,
		saveOrderChanges,
		handleDeleteOrder,
		handleProductsUpdated,
		handleCategoriesUpdated,
		handleCatalogRestored,
	}
}
