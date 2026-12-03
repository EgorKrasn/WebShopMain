import { ref, computed } from 'vue'
import { api } from '../services/api.js'
import { isValidToken, isValidUser, safeParseJSON } from '../utils/storage.js'

const TOKEN_KEY = 'sandrintime_token'
const USER_KEY = 'sandrintime_user'
const ROLE_KEY = 'sandrintime_role'

export function useAuth() {
	const currentUser = ref(null)
	const userOrders = ref([])

	const userRole = computed(() => currentUser.value?.role || 'retail')
	const isAdmin = computed(() => currentUser.value?.role === 'admin')

	const loadUserOrders = async () => {
		const token = localStorage.getItem(TOKEN_KEY)
		if (!token || !currentUser.value) {
			userOrders.value = []
			return
		}

		try {
			userOrders.value = await api.getOrders()
		} catch (err) {
			console.error('Ошибка загрузки заявок:', err)
			// Если сессия истекла (401) — разлогиниваем
			// If session expired (401) — log out
			if (
				err.message.includes('Сессия истекла') ||
				err.message.includes('авторизованы')
			) {
				handleLogout()
			}
		}
	}

	const setUser = async (updatedUser, token) => {
		if (!updatedUser) return

		const nextUser = {
			id: updatedUser.id,
			role: updatedUser.role,
			wholesaleStatus: updatedUser.wholesaleStatus || null,
			email: updatedUser.email,
			name: updatedUser.name,
			companyName: updatedUser.companyName || null,
			contactName: updatedUser.contactName,
			unp: updatedUser.unp,
		}

		// Защита от невалидных данных (например, сломанного ответа бэкенда)
		// Guard against invalid data (e.g., broken backend response)
		if (!isValidUser(nextUser)) {
			console.error('[useAuth] Invalid user payload, ignoring')
			return
		}
		if (token && !isValidToken(token)) {
			console.error('[useAuth] Invalid token, ignoring')
			return
		}

		currentUser.value = nextUser
		localStorage.setItem(USER_KEY, JSON.stringify(nextUser))

		if (token) {
			localStorage.setItem(TOKEN_KEY, token)
		}

		localStorage.setItem(ROLE_KEY, nextUser.role || 'retail')
		await loadUserOrders()
	}

	const handleLogout = () => {
		currentUser.value = null
		userOrders.value = []
		localStorage.removeItem(USER_KEY)
		localStorage.removeItem(TOKEN_KEY)
		localStorage.removeItem(ROLE_KEY)
	}

	const initAuth = async () => {
		const savedUserRaw = localStorage.getItem(USER_KEY)
		const token = localStorage.getItem(TOKEN_KEY)

		// Очищаем битые/поддельные данные в localStorage
		// Purge corrupted / forged localStorage entries
		if (savedUserRaw && !isValidToken(token || '')) {
			localStorage.removeItem(USER_KEY)
			localStorage.removeItem(TOKEN_KEY)
			localStorage.removeItem(ROLE_KEY)
			return
		}

		if (!savedUserRaw) return

		const parsedUser = safeParseJSON(savedUserRaw, null)
		if (!isValidUser(parsedUser)) {
			localStorage.removeItem(USER_KEY)
			localStorage.removeItem(TOKEN_KEY)
			localStorage.removeItem(ROLE_KEY)
			return
		}

		currentUser.value = parsedUser
		await loadUserOrders()
	}

	return {
		currentUser,
		userOrders,
		userRole,
		isAdmin,
		loadUserOrders,
		setUser,
		handleLogout,
		initAuth,
	}
}
