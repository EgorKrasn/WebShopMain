import { ref, computed, watch } from 'vue'
import { api } from '../services/api.js'

const CART_KEY = 'sandrintime_cart'

/**
 * Безопасно читает корзину из localStorage.
 * Safely reads the cart from localStorage.
 */
function readInitialCart() {
	try {
		const raw = localStorage.getItem(CART_KEY)
		if (!raw) return []
		const parsed = JSON.parse(raw)
		if (Array.isArray(parsed)) return parsed
		localStorage.removeItem(CART_KEY)
		return []
	} catch {
		localStorage.removeItem(CART_KEY)
		return []
	}
}

/**
 * @param {Object} opts
 * @param {import('vue').Ref<object|null>} opts.currentUser — текущий пользователь (ref)
 * @param {(product: object, quantity: number) => void} opts.onUnauthorized
 *   Колбэк, если гость пытается добавить товар: сохраняет отложенный товар и открывает AuthModal.
 *   Callback for a guest trying to add to cart: save pending product & open AuthModal.
 */
export function useCart({ currentUser, onUnauthorized }) {
	const cartItems = ref(readInitialCart())

	// Счётчик для бейджа корзины / Badge counter
	const totalCartCount = computed(() => {
		return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
	})

	// Автосохранение при любом изменении корзины / Auto-persist on any cart change
	watch(
		cartItems,
		newCart => {
			localStorage.setItem(CART_KEY, JSON.stringify(newCart))
		},
		{ deep: true },
	)

	const addProduct = (product, qtyToAdd) => {
		if (!currentUser.value) {
			onUnauthorized?.(product, qtyToAdd)
			return
		}

		const existing = cartItems.value.find(item => item.id === product.id)
		if (existing) {
			existing.quantity += qtyToAdd
		} else {
			cartItems.value.push({
				id: product.id,
				sku: product.sku,
				name: product.name,
				icon: product.icon,
				image: product.image || null,
				retailPrice: product.retailPrice,
				wholesalePrice: product.wholesalePrice,
				minWholesaleQty: product.minWholesaleQty || 1,
				quantity: qtyToAdd,
			})
		}
	}

	const addToCart = product => addProduct(product, 1)

	/**
	 * Повтор заказа из личного кабинета (по позициям OrderItem).
	 * Repeat a previous order (based on OrderItem rows).
	 */
	const repeatOrder = itemsToRepeat => {
		itemsToRepeat.forEach(item => {
			const existing = cartItems.value.find(c => c.id === item.product_id)
			if (existing) {
				existing.quantity += item.quantity
			} else {
				cartItems.value.push({
					id: item.product_id,
					sku: item.sku,
					name: item.name,
					icon: '⌚',
					image: null,
					retailPrice: item.unit_price,
					wholesalePrice: item.unit_price,
					quantity: item.quantity,
				})
			}
		})
	}

	const updateQty = ({ id, delta }) => {
		const item = cartItems.value.find(i => i.id === id)
		if (!item) return

		item.quantity += delta
		if (item.quantity <= 0) {
			removeItem(id)
		}
	}

	const setQty = ({ id, quantity }) => {
		if (quantity <= 0) {
			removeItem(id)
			return
		}
		const target = cartItems.value.find(item => item.id === id)
		if (target) {
			target.quantity = quantity
		}
	}

	const removeItem = id => {
		cartItems.value = cartItems.value.filter(i => i.id !== id)
	}

	const clearCart = () => {
		cartItems.value = []
	}

	/**
	 * Отправляет заявку на сервер и очищает корзину при успехе.
	 * Sends the order to the backend and clears the cart on success.
	 * UI-состояние (попап успеха, закрытие drawer) остаётся в App.vue.
	 * UI state (success popup, drawer close) stays in App.vue.
	 */
	const checkout = async orderPayload => {
		const createdOrder = await api.createOrder(orderPayload)
		cartItems.value = []
		return createdOrder
	}

	return {
		cartItems,
		totalCartCount,
		addProduct,
		addToCart,
		repeatOrder,
		updateQty,
		setQty,
		removeItem,
		clearCart,
		checkout,
	}
}
