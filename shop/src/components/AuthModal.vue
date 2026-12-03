<script setup>
import { ref, watch } from 'vue'
import { X, ArrowLeft, KeyRound } from 'lucide-vue-next'
import { useBackdropClose } from '../composables/useBackdropClose.js'
import { useAuthForm, clearAuthMessages } from '../composables/useAuthForm.js'
import LoginForm from './auth/LoginForm.vue'
import RegisterForm from './auth/RegisterForm.vue'
import ForgotPasswordForm from './auth/ForgotPasswordForm.vue'
import ResetPasswordForm from './auth/ResetPasswordForm.vue'
import './auth/auth-form.css'

const props = defineProps({
	isOpen: { type: Boolean, default: false },
	initialMode: { type: String, default: 'login' },
})

const emit = defineEmits(['close', 'success'])
const { onBackdropMouseDown, onBackdropMouseUp } = useBackdropClose(() => emit('close'))

// mode живёт в модалке; форма и сообщения — в useAuthForm (singleton)
// mode lives in the modal; form + messages live in useAuthForm (singleton)
const mode = ref(props.initialMode)
const { personalDataConsent } = useAuthForm()

watch(
	() => props.initialMode,
	(newVal) => {
		mode.value = newVal
		clearAuthMessages()
	},
)

watch(
	() => props.isOpen,
	(opened) => {
		if (opened) {
			clearAuthMessages()
			personalDataConsent.value = false
			if (mode.value === 'forgot' || mode.value === 'reset') {
				mode.value = props.initialMode || 'login'
			}
		}
	},
)

const switchMode = (newMode) => {
	mode.value = newMode
	clearAuthMessages()
}

const handleSuccess = (payload) => {
	emit('success', payload)
	emit('close')
}
</script>

<template>
	<Transition name="fade">
		<div
			v-if="isOpen"
			class="modal-backdrop"
			@mousedown.self="onBackdropMouseDown"
			@mouseup.self="onBackdropMouseUp"
		>
			<div class="modal-card" role="dialog" aria-modal="true" aria-label="Вход и регистрация">
				<div class="modal-header">
					<div class="modal-brand">
						<span class="brand-title">Сандрин<span class="brand-accent">Тайм</span></span>
					</div>
					<button
						type="button"
						class="close-btn"
						aria-label="Закрыть окно"
						@click="emit('close')"
					>
						<X :size="18" />
					</button>
				</div>

				<!-- Вкладки Вход / Регистрация -->
				<div v-if="mode === 'login' || mode === 'register'" class="auth-tabs">
					<button
						type="button"
						class="tab-btn"
						:class="{ active: mode === 'login' }"
						@click="switchMode('login')"
					>
						Вход в аккаунт
					</button>
					<button
						type="button"
						class="tab-btn"
						:class="{ active: mode === 'register' }"
						@click="switchMode('register')"
					>
						Регистрация
					</button>
				</div>

				<!-- Шапка режима восстановления пароля -->
				<div v-else class="recovery-header">
					<button type="button" class="back-login-link" @click="switchMode('login')">
						<ArrowLeft :size="15" />
						<span>Вернуться ко входу</span>
					</button>
					<div class="recovery-title">
						<KeyRound :size="18" color="#0284c7" />
						<span>
							{{ mode === 'forgot' ? 'Восстановление пароля' : 'Ввод кода и нового пароля' }}
						</span>
					</div>
				</div>

				<LoginForm
					v-if="mode === 'login'"
					@success="handleSuccess"
					@switch-mode="switchMode"
				/>
				<RegisterForm
					v-else-if="mode === 'register'"
					@success="handleSuccess"
					@switch-mode="switchMode"
				/>
				<ForgotPasswordForm
					v-else-if="mode === 'forgot'"
					@success="handleSuccess"
					@switch-mode="switchMode"
				/>
				<ResetPasswordForm
					v-else-if="mode === 'reset'"
					@success="handleSuccess"
					@switch-mode="switchMode"
				/>
			</div>
		</div>
	</Transition>
</template>

<style scoped>
.modal-backdrop {
	position: fixed;
	inset: 0;
	background-color: rgba(15, 23, 42, 0.68);
	backdrop-filter: blur(4px);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 16px;
	z-index: 350;
	overflow-y: auto;
}

.modal-card {
	width: 100%;
	max-width: 480px;
	max-height: 92vh;
	background-color: #ffffff;
	border-radius: 20px;
	box-shadow: 0 24px 50px rgba(15, 23, 42, 0.35);
	overflow: hidden;
	display: flex;
	flex-direction: column;
	color: #0f172a;
}

.modal-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 16px 22px;
	background-color: #0f172a;
	color: #ffffff;
}

.brand-title {
	font-size: 20px;
	font-weight: 800;
}

.brand-accent {
	color: #f59e0b;
}

.close-btn {
	width: 34px;
	height: 34px;
	border-radius: 10px;
	border: 1px solid rgba(255, 255, 255, 0.25);
	background: transparent;
	color: #ffffff;
	font-size: 16px;
	cursor: pointer;
	display: inline-flex;
	align-items: center;
	justify-content: center;
}

.close-btn:hover {
	background-color: rgba(255, 255, 255, 0.14);
}

.auth-tabs {
	display: grid;
	grid-template-columns: 1fr 1fr;
	padding: 16px 22px 0;
	gap: 8px;
}

.tab-btn {
	height: 40px;
	border: none;
	border-bottom: 2px solid #e2e8f0;
	background: transparent;
	font-size: 14px;
	font-weight: 700;
	color: #64748b;
	cursor: pointer;
	transition: all 0.2s ease;
}

.tab-btn.active {
	color: #0f172a;
	border-bottom-color: #0284c7;
	background-color: rgba(163, 210, 249, 0.18);
	border-radius: 10px 10px 0 0;
}

.recovery-header {
	padding: 16px 22px 0;
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.back-login-link {
	align-self: flex-start;
	display: inline-flex;
	align-items: center;
	gap: 5px;
	background: transparent;
	border: none;
	padding: 0;
	font-size: 13px;
	font-weight: 700;
	color: #64748b;
	cursor: pointer;
}

.back-login-link:hover {
	color: #0f172a;
}

.recovery-title {
	display: flex;
	align-items: center;
	gap: 8px;
	font-size: 17px;
	font-weight: 800;
	color: #0f172a;
}

.fade-enter-active,
.fade-leave-active {
	transition: opacity 0.22s ease;
}

.fade-enter-from,
.fade-leave-to {
	opacity: 0;
}
</style>