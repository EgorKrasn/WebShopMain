<script setup>
import { CheckCircle2 } from 'lucide-vue-next'
import { useBackdropClose } from '../composables/useBackdropClose.js'

defineProps({
	info: { type: Object, default: null },
})

const emit = defineEmits(['close'])

const backdrop = useBackdropClose(() => emit('close'))
</script>

<template>
	<Transition name="fade">
		<div
			v-if="info"
			class="success-backdrop"
			@mousedown.self="backdrop.onBackdropMouseDown"
			@mouseup.self="backdrop.onBackdropMouseUp"
		>
			<div class="success-modal" role="dialog" aria-modal="true">
				<div class="success-icon">
					<CheckCircle2 :size="48" color="#16a34a" :stroke-width="2" />
				</div>

				<h3 class="success-title">{{ info.title }}</h3>
				<p class="success-main-msg">{{ info.message }}</p>
				<p class="success-sub-msg">{{ info.subtext }}</p>
				<button type="button" class="btn-success-ok" @click="emit('close')">
					Понятно
				</button>
			</div>
		</div>
	</Transition>
</template>

<style scoped>
.success-backdrop {
	position: fixed;
	inset: 0;
	background-color: rgba(15, 23, 42, 0.65);
	backdrop-filter: blur(4px);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 16px;
	z-index: 400;
}

.success-modal {
	width: 100%;
	max-width: 420px;
	background-color: #ffffff;
	border-radius: 20px;
	padding: 28px 24px 24px;
	text-align: center;
	box-shadow: 0 24px 50px rgba(15, 23, 42, 0.35);
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10px;
}

.success-icon {
	font-size: 46px;
	margin-bottom: 4px;
}

.success-title {
	font-size: 20px;
	font-weight: 800;
	color: #0f172a;
}

.success-main-msg {
	font-size: 15px;
	font-weight: 700;
	color: #0284c7;
	line-height: 1.4;
}

.success-sub-msg {
	font-size: 13px;
	color: #475569;
	line-height: 1.45;
}

.btn-success-ok {
	margin-top: 8px;
	height: 44px;
	width: 100%;
	border: none;
	border-radius: 12px;
	background-color: #A3D2F9;
	color: #0f172a;
	font-size: 15px;
	font-weight: 800;
	cursor: pointer;
	transition: background-color 0.2s ease;
}

.btn-success-ok:hover {
	background-color: #7cc0f8;
}
</style>