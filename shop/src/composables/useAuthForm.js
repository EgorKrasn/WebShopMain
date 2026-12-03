import { reactive, ref } from 'vue'
import { api } from '../services/api.js'

// === Единый модульный state (синглтон) ===
// Shared module-level state (singleton): сохраняется между формами
const form = reactive({
	email: '',
	password: '',
	confirmPassword: '',
	fullName: '',
	phone: '',
	unp: '',
	companyName: '',
	legalAddress: '',
	resetCode: '',
	newPassword: '',
	confirmNewPassword: '',
})

const accountType = ref('retail') // 'retail' | 'wholesale'
const personalDataConsent = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')
const infoMessage = ref('')

export function clearAuthMessages() {
	errorMessage.value = ''
	infoMessage.value = ''
}

export function resetAuthForm() {
	Object.keys(form).forEach(key => {
		form[key] = ''
	})
	accountType.value = 'retail'
	personalDataConsent.value = false
	isLoading.value = false
	clearAuthMessages()
}

const onUnpInput = event => {
	const digitsOnly = event.target.value.replace(/[^0-9]/g, '').slice(0, 9)
	form.unp = digitsOnly
	event.target.value = digitsOnly
}

const onResetCodeInput = event => {
	const digitsOnly = event.target.value.replace(/[^0-9]/g, '').slice(0, 6)
	form.resetCode = digitsOnly
	event.target.value = digitsOnly
}

const submitLogin = async () => {
	clearAuthMessages()
	isLoading.value = true
	try {
		const userData = await api.login({
			email: form.email.trim(),
			password: form.password,
		})
		return { ok: true, user: userData.user, token: userData.access_token }
	} catch (err) {
		errorMessage.value = err.message || 'Ошибка соединения с сервером'
		return { ok: false }
	} finally {
		isLoading.value = false
	}
}

const submitRegister = async () => {
	clearAuthMessages()

	if (form.password.length < 8) {
		errorMessage.value = 'Пароль должен содержать минимум 8 символов'
		return { ok: false }
	}
	if (form.password !== form.confirmPassword) {
		errorMessage.value = 'Введённые пароли не совпадают'
		return { ok: false }
	}
	if (!personalDataConsent.value) {
		errorMessage.value = 'Подтвердите согласие на обработку персональных данных'
		return { ok: false }
	}

	if (accountType.value === 'wholesale') {
		const cleanUnp = form.unp.replace(/[^0-9]/g, '')
		if (cleanUnp.length !== 9) {
			errorMessage.value =
				'УНП для Республики Беларусь должен состоять ровно из 9 цифр'
			return { ok: false }
		}
		if (!form.companyName.trim()) {
			errorMessage.value = 'Укажите наименование организации или ИП'
			return { ok: false }
		}
	}

	isLoading.value = true
	try {
		const userData = await api.register({
			role: accountType.value,
			email: form.email.trim(),
			password: form.password,
			full_name: form.fullName.trim(),
			phone: form.phone.trim(),
			personal_data_consent: personalDataConsent.value,
			...(accountType.value === 'wholesale' && {
				unp: form.unp.replace(/[^0-9]/g, ''),
				company_name: form.companyName.trim(),
				legal_address: form.legalAddress.trim(),
			}),
		})
		return { ok: true, user: userData.user, token: userData.access_token }
	} catch (err) {
		errorMessage.value = err.message || 'Ошибка соединения с сервером'
		return { ok: false }
	} finally {
		isLoading.value = false
	}
}

const submitForgot = async () => {
	clearAuthMessages()
	if (!form.email.trim()) {
		errorMessage.value = 'Укажите email, привязанный к вашему аккаунту'
		return { ok: false }
	}

	isLoading.value = true
	try {
		const res = await api.forgotPassword({ email: form.email.trim() })
		form.resetCode = ''
		form.newPassword = ''
		form.confirmNewPassword = ''
		infoMessage.value =
			res?.message ||
			'Если аккаунт с таким email зарегистрирован, мы отправили на него 6-значный код.'
		return { ok: true }
	} catch (err) {
		errorMessage.value =
			err.message || 'Не удалось отправить код восстановления'
		return { ok: false }
	} finally {
		isLoading.value = false
	}
}

const submitReset = async () => {
	clearAuthMessages()

	const cleanCode = form.resetCode.replace(/[^0-9]/g, '')
	if (cleanCode.length !== 6) {
		errorMessage.value = 'Введите 6-значный код из письма'
		return { ok: false }
	}
	if (form.newPassword.length < 8) {
		errorMessage.value = 'Новый пароль должен содержать минимум 8 символов'
		return { ok: false }
	}
	if (form.newPassword !== form.confirmNewPassword) {
		errorMessage.value = 'Новые пароли не совпадают'
		return { ok: false }
	}

	isLoading.value = true
	try {
		const res = await api.resetPassword({
			email: form.email.trim(),
			code: cleanCode,
			new_password: form.newPassword,
		})
		form.password = ''
		infoMessage.value =
			res?.message || 'Пароль успешно изменён! Войдите с новым паролем.'
		return { ok: true }
	} catch (err) {
		errorMessage.value = err.message || 'Не удалось сбросить пароль'
		return { ok: false }
	} finally {
		isLoading.value = false
	}
}

export function useAuthForm() {
	return {
		form,
		accountType,
		personalDataConsent,
		isLoading,
		errorMessage,
		infoMessage,
		onUnpInput,
		onResetCodeInput,
		submitLogin,
		submitRegister,
		submitForgot,
		submitReset,
	}
}
