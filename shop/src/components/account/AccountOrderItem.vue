<script setup>
import { computed } from 'vue'
import {
	Clock,
	Package,
	Truck,
	Store,
	CheckCircle2,
	XCircle,
	Handshake,
	FileSpreadsheet,
	RotateCw,
	Copy,
	Check,
} from 'lucide-vue-next'
import { formatPrice } from '../../utils/format.js'

const props = defineProps({
	order: { type: Object, required: true },
	localUser: { type: Object, default: null },
	copiedTrackId: { type: [Number, String], default: null },
})

const emit = defineEmits(['copy-track', 'repeat-order', 'export-excel'])

const STATUS_MAP = {
	processing: { label: 'В обработке', class: 'status-processing', icon: Clock },
	europost_pending: { label: 'Уточняется доставка Европочтой', class: 'status-europost', icon: Package },
	shipped: { label: 'Отправлено Европочтой', class: 'status-shipped', icon: Truck },
	ready_pickup: { label: 'Готово к самовывозу (ЭКСПОБЕЛ)', class: 'status-ready', icon: Store },
	completed: { label: 'Выполнено', class: 'status-completed', icon: CheckCircle2 },
	cancelled: { label: 'Отменён', class: 'status-cancelled', icon: XCircle },
}

const badge = computed(() => STATUS_MAP[props.order.status] || STATUS_MAP.processing)
const trackCode = computed(() => props.order.trackCode || props.order.delivery?.track_code)
</script>

<template>
	<article class="order-item">
		<div class="order-head">
			<div class="order-id-block">
				<span class="order-number">Заявка №{{ order.number }}</span>
				<span class="order-date">от {{ order.createdAt }}</span>
			</div>
			<span
				class="status-badge"
				:class="badge.class"
				style="display: inline-flex; align-items: center; gap: 5px"
			>
				<component :is="badge.icon" :size="13" />
				<span>{{ badge.label }}</span>
			</span>
		</div>

		<div class="order-delivery-info">
			<template v-if="order.delivery.method === 'manager'">
				<div class="delivery-line">
					<strong><Handshake :size="14" /> Доставка и оплата:</strong> Согласование с
					менеджером (оптовый заказ)
				</div>
				<div class="delivery-line">
					<strong>Контактное лицо:</strong> {{ order.recipient.full_name }} ({{
						order.recipient.phone
					}})
				</div>
			</template>

			<template v-else-if="order.delivery.method === 'europost'">
				<div v-if="trackCode" class="delivery-line track-box">
					<span>
						<strong>Трек-номер Европочты:</strong>
						<code class="track-code-val">{{ trackCode }}</code>
					</span>
					<button
						type="button"
						class="btn-copy-track"
						title="Скопировать трек-номер"
						@click="emit('copy-track', order.id, trackCode)"
					>
						<Check v-if="copiedTrackId === order.id" :size="13" />
						<Copy v-else :size="13" />
						<span>{{ copiedTrackId === order.id ? 'Скопировано' : 'Копировать' }}</span>
					</button>
				</div>
			</template>

			<template v-else>
				<div class="delivery-line">
					<strong><Store :size="14" /> Самовывоз:</strong> Рынок «ЭКСПОБЕЛ», пав. 218/219,
					1 этаж, 4 ряд
				</div>
				<div class="delivery-line">
					<strong>Получатель:</strong> {{ order.recipient.full_name }} ({{
						order.recipient.phone
					}})
				</div>
			</template>
		</div>

		<ul class="order-products">
			<li v-for="item in order.items" :key="item.product_id" class="order-product-row">
				<span class="prod-name">
					<span class="prod-sku">[{{ item.sku }}]</span> {{ item.name }}
				</span>
				<span class="prod-qty-price">
					{{ item.quantity }} шт. × {{ formatPrice(item.unit_price) }} BYN
				</span>
			</li>
		</ul>

		<div class="order-foot">
			<div class="order-total">
				Сумма товаров: <strong>{{ formatPrice(order.products_total_byn) }} BYN</strong>
				<span v-if="order.delivery.method === 'europost'" class="delivery-note">
					(+ доставка Европочтой)
				</span>
			</div>

			<div class="order-foot-actions">
				<button
					v-if="localUser?.role === 'wholesale'"
					type="button"
					class="btn-excel-order"
					title="Выгрузить состав заявки в файл Excel (.xlsx)"
					@click="emit('export-excel', order)"
				>
					<FileSpreadsheet :size="14" /> В Excel
				</button>

				<button type="button" class="btn-repeat" @click="emit('repeat-order', order.items)">
					<RotateCw :size="13" /> Повторить заявку
				</button>
			</div>
		</div>
	</article>
</template>

<style scoped>
.order-item {
	border: 1px solid #e2e8f0;
	border-radius: 16px;
	background-color: #f8fafc;
	padding: 16px;
	display: flex;
	flex-direction: column;
	gap: 12px;
}

.order-head {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	padding-bottom: 10px;
	border-bottom: 1px solid #e2e8f0;
}

.order-id-block {
	display: flex;
	align-items: baseline;
	gap: 8px;
}

.order-number {
	font-size: 15px;
	font-weight: 800;
	color: #0f172a;
}

.order-date {
	font-size: 12px;
	color: #64748b;
}

.status-badge {
	font-size: 12px;
	font-weight: 700;
	padding: 4px 10px;
	border-radius: 999px;
}
.status-processing { background-color: #e0f2fe; color: #0369a1; }
.status-europost { background-color: #fef3c7; color: #92400e; }
.status-shipped { background-color: #ede9fe; color: #5b21b6; }
.status-ready { background-color: #dcfce7; color: #166534; }
.status-completed { background-color: #f1f5f9; color: #475569; }
.status-cancelled { background-color: #fee2e2; color: #b91c1c; }

.order-delivery-info {
	background-color: #ffffff;
	border: 1px solid #e2e8f0;
	border-radius: 10px;
	padding: 10px 12px;
	display: flex;
	flex-direction: column;
	gap: 4px;
	font-size: 13px;
	color: #334155;
}

.track-box {
	margin-top: 4px;
	padding: 6px 10px;
	border-radius: 8px;
	background-color: #f0f9ff;
	border: 1px dashed #7dd3fc;
	color: #0369a1;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	flex-wrap: wrap;
}

.track-code-val {
	font-family: monospace;
	font-size: 13px;
	font-weight: 800;
	background-color: #ffffff;
	padding: 2px 6px;
	border-radius: 5px;
	border: 1px solid #bae6fd;
	margin-left: 4px;
	color: #0f172a;
}

.btn-copy-track {
	display: inline-flex;
	align-items: center;
	gap: 4px;
	height: 26px;
	padding: 0 8px;
	border-radius: 6px;
	border: 1px solid #7dd3fc;
	background-color: #ffffff;
	color: #0284c7;
	font-size: 11px;
	font-weight: 700;
	cursor: pointer;
	transition: all 0.15s ease;
}

.btn-copy-track:hover {
	background-color: #0284c7;
	color: #ffffff;
}

.order-products {
	list-style: none;
	display: flex;
	flex-direction: column;
	gap: 6px;
}

.order-product-row {
	display: flex;
	justify-content: space-between;
	align-items: baseline;
	gap: 12px;
	font-size: 13px;
}

.prod-sku {
	color: #64748b;
	font-size: 12px;
}

.prod-qty-price {
	font-weight: 600;
	color: #0f172a;
	white-space: nowrap;
}

.order-foot {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
	padding-top: 10px;
	border-top: 1px solid #e2e8f0;
}

.order-total {
	font-size: 14px;
	color: #0f172a;
}

.order-total strong {
	font-size: 16px;
	font-weight: 800;
}

.delivery-note {
	font-size: 12px;
	color: #64748b;
}

.order-foot-actions {
	display: flex;
	align-items: center;
	gap: 8px;
	flex-wrap: wrap;
}

.btn-excel-order {
	height: 34px;
	padding: 0 12px;
	border-radius: 9px;
	border: 1px solid #16a34a;
	background-color: #dcfce7;
	color: #15803d;
	font-size: 12px;
	font-weight: 700;
	cursor: pointer;
	transition: all 0.15s ease;
}

.btn-excel-order:hover {
	background-color: #16a34a;
	color: #ffffff;
}

.btn-repeat {
	height: 34px;
	padding: 0 12px;
	border-radius: 9px;
	border: 1px solid #cbd5e1;
	background-color: #ffffff;
	color: #0f172a;
	font-size: 12px;
	font-weight: 700;
	cursor: pointer;
	transition: all 0.15s ease;
}

.btn-repeat:hover {
	background-color: #A3D2F9;
	border-color: #A3D2F9;
}

@media (max-width: 600px) {
	.order-product-row {
		flex-direction: column;
		gap: 2px;
	}
}
</style>