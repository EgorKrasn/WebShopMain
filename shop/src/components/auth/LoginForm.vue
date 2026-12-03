<script setup>
import { useAuthForm } from '../../composables/useAuthForm.js'

const emit = defineEmits(['success', 'switch-mode'])
const { form, isLoading, errorMessage, infoMessage, submitLogin } = useAuthForm()

const onSubmit = async () => {
	const result = await submitLogin()
	if (result?.ok) {
		emit('success', { mode: 'login', user: result.user, token: result.token })
	}
}
</script>

<template>
	<form class="auth-form" @submit.prevent="onSubmit">
		<div class="field-group">
			<label>Электронная почта (Email) *</label>
			<input v-model="form.email" type="email" placeholder="name@example.by" required />
		</div>

		<div class="field-group">
			<div class="password-label-row">
				<label>Пароль *</label>
				<button
					type="button"
					class="forgot-link-btn"
					@click="emit('switch-mode', 'forgot')"
				>
					Забыли пароль?
				</button>
			</div>
			<input v-model="form.password" type="password" placeholder="Введите пароль" required />
		</div>

		<div v-if="infoMessage" class="info-banner">{{ infoMessage }}</div>
		<div v-if="errorMessage" class="error-banner">{{ errorMessage }}</div>

		<button type="submit" class="submit-btn" :disabled="isLoading">
			<span v-if="isLoading">Подождите...</span>
			<span v-else>Войти</span>
		</button>
	</form>
</template>