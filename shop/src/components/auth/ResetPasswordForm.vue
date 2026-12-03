<script setup>
import { useAuthForm } from '../../composables/useAuthForm.js'

const emit = defineEmits(['success', 'switch-mode'])
const {
	form,
	isLoading,
	errorMessage,
	infoMessage,
	onResetCodeInput,
	submitReset,
} = useAuthForm()

const onSubmit = async () => {
	const result = await submitReset()
	if (result?.ok) {
		emit('switch-mode', 'login')
	}
}
</script>

<template>
	<form class="auth-form" @submit.prevent="onSubmit">
		<div class="field-group">
			<label>Электронная почта</label>
			<input v-model="form.email" type="email" required />
		</div>

		<div class="field-group">
			<label>Одноразовый код из письма (6 цифр) *</label>
			<input
				:value="form.resetCode"
				@input="onResetCodeInput"
				type="text"
				inputmode="numeric"
				maxlength="6"
				placeholder="000000"
				class="code-input"
				required
			/>
		</div>

		<div class="field-group">
			<label>Новый пароль *</label>
			<input
				v-model="form.newPassword"
				type="password"
				placeholder="Минимум 8 символов"
				required
			/>
		</div>

		<div class="field-group">
			<label>Повторите новый пароль *</label>
			<input
				v-model="form.confirmNewPassword"
				type="password"
				placeholder="Введите новый пароль ещё раз"
				required
			/>
		</div>

		<button
			type="button"
			class="resend-code-btn"
			:disabled="isLoading"
			@click="emit('switch-mode', 'forgot')"
		>
			Отправить код повторно
		</button>

		<div v-if="infoMessage" class="info-banner">{{ infoMessage }}</div>
		<div v-if="errorMessage" class="error-banner">{{ errorMessage }}</div>

		<button type="submit" class="submit-btn" :disabled="isLoading">
			<span v-if="isLoading">Подождите...</span>
			<span v-else>Сохранить новый пароль</span>
		</button>
	</form>
</template>