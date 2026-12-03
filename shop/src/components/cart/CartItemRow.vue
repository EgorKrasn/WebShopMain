<script setup>
import { Watch, Trash2 } from 'lucide-vue-next'
import { resolveImageUrl } from '../../services/api.js'
import { formatPrice } from '../../utils/format.js'

defineProps({
	item: { type: Object, required: true },
	isWholesale: { type: Boolean, default: false },
	unitPrice: { type: Number, required: true },
	lineTotal: { type: Number, required: true },
	retailLineTotal: { type: Number, required: true },
	missingQty: { type: Number, default: 0 },
	minQty: { type: Number, default: 1 },
})

const emit = defineEmits(['remove', 'update-qty', 'set-qty'])
</script>

<template>
	<li class="cart-item">
		<div class="item-thumb">
			<img
				v-if="item.image"
				:src="resolveImageUrl(item.image)"
				:alt="item.name"
				class="item-thumb-img"
			/>
			<span v-else><Watch :size="24" color="#0f172a" /></span>
		</div>

		<div class="item-details">
			<div class="item-top">
				<div>
					<span class="item-sku">Арт. {{ item.sku }}</span>
					<h4 class="item-name">{{ item.name }}</h4>
				</div>
				<button
					type="button"
					class="item-remove"
					aria-label="Удалить"
					@click="emit('remove', item.id)"
				>
					<Trash2 :size="16" />
				</button>
			</div>

			<div class="item-bottom">
				<div v-if="missingQty > 0" class="wholesale-min-alert">
					<span>Для опта добавьте ещё <strong>{{ missingQty }} шт.</strong></span>
					<button
						type="button"
						class="btn-fill-min"
						@click="emit('set-qty', { id: item.id, quantity: minQty })"
					>
						Добить до {{ minQty }} шт.
					</button>
				</div>

				<div class="qty-control">
					<button
						type="button"
						class="qty-btn"
						@click="emit('update-qty', { id: item.id, delta: -1 })"
					>
						−
					</button>
					<span class="qty-value">{{ item.quantity }}</span>
					<button
						type="button"
						class="qty-btn"
						@click="emit('update-qty', { id: item.id, delta: 1 })"
					>
						+
					</button>
				</div>

				<div class="item-price-block">
					<span v-if="isWholesale" class="item-old-price">
						{{ formatPrice(retailLineTotal) }} BYN
					</span>
					<span class="item-current-price">{{ formatPrice(lineTotal) }} BYN</span>
					<span class="item-unit-note">{{ formatPrice(unitPrice) }} BYN / шт.</span>
				</div>
			</div>
		</div>
	</li>
</template>

<style scoped>
.cart-item {
	display: flex;
	gap: 12px;
	padding: 12px;
	border-radius: 14px;
	background-color: #f8fafc;
	border: 1px solid #e2e8f0;
}

.item-thumb {
	width: 60px;
	height: 60px;
	border-radius: 12px;
	background: linear-gradient(135deg, #A3D2F9 0%, #D4EAFC 100%);
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 26px;
	flex-shrink: 0;
	overflow: hidden;
}

.item-thumb-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
}

.item-details {
	flex: 1;
	min-width: 0;
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.item-top {
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	gap: 8px;
}

.item-sku {
	display: block;
	font-size: 11px;
	color: #64748b;
}

.item-name {
	font-size: 14px;
	font-weight: 700;
	color: #0f172a;
	line-height: 1.3;
}

.item-remove {
	background: transparent;
	border: none;
	color: #94a3b8;
	cursor: pointer;
	font-size: 15px;
	padding: 2px 4px;
}

.item-remove:hover {
	color: #ef4444;
}

.item-bottom {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
	flex-wrap: wrap;
}

.qty-control {
	display: inline-flex;
	align-items: center;
	background-color: #ffffff;
	border: 1px solid #cbd5e1;
	border-radius: 10px;
	overflow: hidden;
}

.qty-btn {
	width: 30px;
	height: 30px;
	border: none;
	background: transparent;
	font-size: 16px;
	font-weight: 700;
	color: #0f172a;
	cursor: pointer;
}

.qty-btn:hover {
	background-color: #A3D2F9;
}

.qty-value {
	min-width: 28px;
	text-align: center;
	font-size: 14px;
	font-weight: 700;
}

.item-price-block {
	display: flex;
	flex-direction: column;
	align-items: flex-end;
	margin-left: auto;
}

.item-old-price {
	font-size: 11px;
	color: #94a3b8;
	text-decoration: line-through;
}

.item-current-price {
	font-size: 15px;
	font-weight: 800;
	color: #0f172a;
}

.item-unit-note {
	font-size: 11px;
	color: #64748b;
}

.wholesale-min-alert {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	padding: 8px 10px;
	border-radius: 10px;
	background-color: #fef3c7;
	border: 1px solid #f59e0b;
	font-size: 12px;
	color: #78350f;
	width: 100%;
}

.btn-fill-min {
	height: 28px;
	padding: 0 10px;
	border-radius: 8px;
	border: none;
	background-color: #0f172a;
	color: #A3D2F9;
	font-size: 11px;
	font-weight: 700;
	cursor: pointer;
}
</style>