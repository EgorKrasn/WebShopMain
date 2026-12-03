<script setup>
import { ShoppingBag, Building2 } from 'lucide-vue-next'
import { useAuthForm } from '../../composables/useAuthForm.js'
import ConsentCheckbox from '../ConsentCheckbox.vue'

const emit = defineEmits(['success', 'switch-mode'])
const {
	form,
	accountType,
	personalDataConsent,
	isLoading,
	errorMessage,
	infoMessage,
	onUnpInput,
	submitRegister,
} = useAuthForm()

const onSubmit = async () => {
	const result = await submitRegister()
	if (result?.ok) {
		emit('success', { mode: 'register', user: result.user, token: result.token })
	}
}
</script>

<template>
	<form class="auth-form" @submit.prevent="onSubmit">
		<div class="account-type-block">
			<label class="block-label">Тип покупателя:</label>
			<div class="type-cards">
				<button
					type="button"
					class="type-card"
					:class="{ selected: accountType === 'retail' }"
					@click="accountType = 'retail'"
				>
					<span class="type-icon"><ShoppingBag :size="20" color="#0284c7" /></span>
					<div class="type-info">
						<strong>Физлицо</strong>
						<span>Розничные покупки</span>
					</div>
				</button>

				<button
					type="button"
					class="type-card"
					:class="{ selected: accountType === 'wholesale' }"
					@click="accountType = 'wholesale'"
				>
					<span class="type-icon"><Building2 :size="20" color="#0f172a" /></span>
					<div class="type-info">
						<strong>Юрлицо / ИП</strong>
						<span>Оптовые цены по УНП</span>
					</div>
				</button>
			</div>
		</div>

		<div v-if="accountType === 'wholesale'" class="wholesale-fields">
			<div class="field-group">
				<label>УНП организации или ИП *</label>
				<input
					:value="form.unp"
					@input="onUnpInput"
					type="text"
					inputmode="numeric"
					maxlength="9"
					placeholder="690876665"
					required
				/>
				<span class="unp-counter" :class="{ valid: form.unp.length === 9 }">
					Введено цифр: {{ form.unp.length }} из 9
				</span>
			</div>

			<div class="field-group">
				<label>Наименование организации / ИП *</label>
				<input
					v-model="form.companyName"
					type="text"
					placeholder="ООО «Сандринтайм»"
					required
				/>
			</div>
		</div>

		<div class="field-group">
			<label>Контактное лицо (ФИО) *</label>
			<input v-model="form.fullName" type="text" placeholder="Иванов Иван Иванович" required />
		</div>

		<div class="field-group">
			<label>Телефон *</label>
			<input v-model="form.phone" type="tel" placeholder="+375 (29) 123-45-67" required />
		</div>

		<div class="field-group">
			<label>Электронная почта (Email) *</label>
			<input v-model="form.email" type="email" placeholder="name@example.by" required />
		</div>

		<div class="field-group">
			<label>Пароль *</label>
			<input v-model="form.password" type="password" placeholder="Минимум 8 символов" required />
		</div>

		<div class="field-group">
			<label>Повторите пароль *</label>
			<input
				v-model="form.confirmPassword"
				type="password"
				placeholder="Введите пароль ещё раз"
				required
			/>
		</div>

		<ConsentCheckbox v-model="personalDataConsent" />

		<div v-if="infoMessage" class="info-banner">{{ infoMessage }}</div>
		<div v-if="errorMessage" class="error-banner">{{ errorMessage }}</div>

		<button type="submit" class="submit-btn" :disabled="isLoading">
			<span v-if="isLoading">Подождите...</span>
			<span v-else>
				{{ accountType === 'wholesale' ? 'Отправить заявку на опт' : 'Зарегистрироваться' }}
			</span>
		</button>

		<p v-if="accountType === 'wholesale'" class="bottom-hint">
			Заявка с реквизитами будет проверена менеджером, после чего для аккаунта откроются
			оптовые цены.
		</p>
	</form>
</template>