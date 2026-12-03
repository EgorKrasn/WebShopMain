import { ref, reactive, watch } from 'vue'
import { api } from '../services/api.js'

/**
 * Управление профилем в личном кабинете: обновление getMe, переключение роли.
 * Account profile management: getMe refresh, role switching.
 */
export function useAccountProfile(props, emit) {
	const localUser = ref(props.currentUser ? { ...props.currentUser } : null)

	watch(
		() => props.currentUser,
		newVal => {
			localUser.value = newVal ? { ...newVal } : null
		},
		{ deep: true, immediate: true },
	)

	// Фоновое обновление профиля при открытии
	watch(
		() => props.isOpen,
		async opened => {
			if (!opened || !localUser.value) return
			try {
				const freshData = await api.getMe()
				if (freshData?.user) {
					const prevRole = localUser.value.role
					const prevStatus = localUser.value.wholesaleStatus
					localUser.value = { ...freshData.user }

					if (
						prevRole !== freshData.user.role ||
						prevStatus !== freshData.user.wholesaleStatus
					) {
						emit('user-updated', freshData)
					}
				}
			} catch {
				// Сетевые ошибки фоновой проверки игнорируем
			}
		},
	)

	const isUpgradeFormOpen = ref(false)
	const isSwitching = ref(false)
	const switchError = ref('')

	const upgradeForm = reactive({
		unp: '',
		companyName: '',
	})

	const openUpgradeForm = () => {
		switchError.value = ''
		upgradeForm.unp = localUser.value?.unp || ''
		upgradeForm.companyName =
			localUser.value?.companyName ||
			(localUser.value?.role === 'wholesale' ? localUser.value.name : '')
		isUpgradeFormOpen.value = true
	}

	const onUnpInput = event => {
		const digitsOnly = event.target.value.replace(/[^0-9]/g, '').slice(0, 9)
		upgradeForm.unp = digitsOnly
		event.target.value = digitsOnly
	}

	const submitUpgradeToWholesale = async () => {
		switchError.value = ''
		if (upgradeForm.unp.length !== 9) {
			switchError.value = 'УНП должен состоять ровно из 9 цифр'
			return
		}
		if (!upgradeForm.companyName.trim()) {
			switchError.value = 'Укажите наименование организации или ИП'
			return
		}

		isSwitching.value = true
		try {
			const result = await api.switchRole({
				role: 'wholesale',
				unp: upgradeForm.unp,
				company_name: upgradeForm.companyName.trim(),
			})

			const updatedUser = result?.user
				? result.user
				: {
						...localUser.value,
						wholesaleStatus: 'pending',
						unp: upgradeForm.unp,
						companyName: upgradeForm.companyName.trim(),
					}

			localUser.value = { ...updatedUser }
			emit('user-updated', { ...result, user: updatedUser })
			isUpgradeFormOpen.value = false
		} catch (err) {
			switchError.value = err.message || 'Не удалось отправить заявку'
		} finally {
			isSwitching.value = false
		}
	}

	const switchToRetail = async () => {
		switchError.value = ''
		isSwitching.value = true
		try {
			const result = await api.switchRole({ role: 'retail' })

			const updatedUser = result?.user
				? result.user
				: {
						...localUser.value,
						role: 'retail',
						name: localUser.value?.contactName || localUser.value?.name,
					}

			localUser.value = { ...updatedUser }
			emit('user-updated', { ...result, user: updatedUser })
			isUpgradeFormOpen.value = false
		} catch (err) {
			switchError.value = err.message || 'Не удалось переключить на физлицо'
		} finally {
			isSwitching.value = false
		}
	}

	return {
		localUser,
		isUpgradeFormOpen,
		isSwitching,
		switchError,
		upgradeForm,
		openUpgradeForm,
		onUnpInput,
		submitUpgradeToWholesale,
		switchToRetail,
	}
}
