<script setup>
import { Package } from 'lucide-vue-next'
import { formatPrice } from '../../utils/format.js'

defineProps({
	orderForm: { type: Object, required: true },
	productsTotal: { type: Number, required: true },
})

const emit = defineEmits(['cancel', 'confirm'])
</script>

<template>
	<div class="warning-overlay">
		<div class="warning-dialog">
			<div class="warning-badge">
				<Package :size="14" style="vertical-align: -2px; margin-right: 4px" />
				Условия оплаты Европочтой
			</div>
			<h3 class="warning-title">Подтверждение способа оплаты</h3>
			<p class="warning-body">
				Обратите внимание: <strong>оплата заказа осуществляется через Европочту</strong>
				при получении посылки в выбранном отделении.
			</p>
			<ul class="warning-checklist">
				<li><strong>Получатель:</strong> {{ orderForm.fullName }}</li>
				<li><strong>SMS-уведомления на:</strong> {{ orderForm.phone }}</li>
				<li>
					<strong>Отделение:</strong> г. {{ orderForm.city }},
					{{ orderForm.europostOffice }}
				</li>
				<li>
					<strong>Сумма товаров:</strong> {{ formatPrice(productsTotal) }} BYN
					(+ доставка)
				</li>
			</ul>
			<p class="warning-passport-note">
				Для получения посылки на Европочте обязательно предъявление паспорта (или иного
				документа, удостоверяющего личность).
			</p>
			<div class="warning-actions">
				<button type="button" class="btn-warn-cancel" @click="emit('cancel')">
					Проверить данные
				</button>
				<button type="button" class="btn-warn-confirm" @click="emit('confirm')">
					Понятно, подтвердить
				</button>
			</div>
		</div>
	</div>
</template>

<style scoped>
.warning-overlay {
	position: absolute;
	inset: 0;
	background-color: rgba(15, 23, 42, 0.78);
	backdrop-filter: blur(3px);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 18px;
	z-index: 350;
}

.warning-dialog {
	width: 100%;
	background-color: #ffffff;
	border-radius: 18px;
	padding: 20px;
	box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
	display: flex;
	flex-direction: column;
	gap: 12px;
}

.warning-badge {
	align-self: flex-start;
	background-color: #fef3c7;
	color: #92400e;
	font-size: 12px;
	font-weight: 700;
	padding: 4px 10px;
	border-radius: 8px;
}

.warning-title {
	font-size: 18px;
	font-weight: 800;
	color: #0f172a;
}

.warning-body {
	font-size: 14px;
	color: #334155;
	line-height: 1.45;
}

.warning-checklist {
	list-style: none;
	background-color: #f8fafc;
	border: 1px solid #e2e8f0;
	border-radius: 12px;
	padding: 10px 12px;
	display: flex;
	flex-direction: column;
	gap: 6px;
	font-size: 13px;
	color: #0f172a;
}

.warning-passport-note {
	font-size: 12px;
	color: #b45309;
	font-weight: 600;
	line-height: 1.35;
}

.warning-actions {
	display: grid;
	grid-template-columns: 1fr 1.3fr;
	gap: 8px;
	margin-top: 4px;
}

.btn-warn-cancel {
	height: 42px;
	border-radius: 10px;
	border: 1px solid #cbd5e1;
	background-color: #f8fafc;
	color: #334155;
	font-size: 13px;
	font-weight: 700;
	cursor: pointer;
}

.btn-warn-confirm {
	height: 42px;
	border-radius: 10px;
	border: none;
	background-color: #A3D2F9;
	color: #0f172a;
	font-size: 13px;
	font-weight: 800;
	cursor: pointer;
}

.btn-warn-confirm:hover {
	background-color: #7cc0f8;
}
</style>