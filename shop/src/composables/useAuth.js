import { ref, computed } from 'vue'
import { api } from '../services/api.js'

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

		currentUser.value = {
			id: updatedUser.id,
			role: updatedUser.role,
			wholesaleStatus: updatedUser.wholesaleStatus || null,
			email: updatedUser.email,
			name: updatedUser.name,
			companyName: updatedUser.companyName || null,
			contactName: updatedUser.contactName,
			unp: updatedUser.unp,
		}

		localStorage.setItem(USER_KEY, JSON.stringify(currentUser.value))

		if (token) {
			localStorage.setItem(TOKEN_KEY, token)
		}

		localStorage.setItem(ROLE_KEY, currentUser.value.role || 'retail')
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
		const savedUser = localStorage.getItem(USER_KEY)
		if (savedUser) {
			try {
				currentUser.value = JSON.parse(savedUser)
				await loadUserOrders()
			} catch {
				localStorage.removeItem(USER_KEY)
			}
		}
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
