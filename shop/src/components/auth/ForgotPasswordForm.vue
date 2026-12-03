<script setup>
import { useAuthForm } from '../../composables/useAuthForm.js'

const emit = defineEmits(['success', 'switch-mode'])
const { form, isLoading, errorMessage, infoMessage, submitForgot } = useAuthForm()

const onSubmit = async () => {
	const result = await submitForgot()
	if (result?.ok) {
		// Переключаем модалку на ввод кода / Switch modal to the reset step
		emit('switch-mode', 'reset')
	}
}
</script>

<template>
	<form class="auth-form" @submit.prevent="onSubmit">
		<p class="recovery-desc">
			Укажите электронную почту, которую вы использовали при регистрации. Мы отправим на неё
			6-значный код для сброса пароля.
		</p>

		<div class="field-group">
			<label>Электронная почта (Email) *</label>
			<input v-model="form.email" type="email" placeholder="name@example.by" required />
		</div>

		<div v-if="infoMessage" class="info-banner">{{ infoMessage }}</div>
		<div v-if="errorMessage" class="error-banner">{{ errorMessage }}</div>

		<button type="submit" class="submit-btn" :disabled="isLoading">
			<span v-if="isLoading">Подождите...</span>
			<span v-else>Отправить код на Email</span>
		</button>
	</form>
</template>