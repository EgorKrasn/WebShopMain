<script setup>
import { Watch, ShoppingCart } from 'lucide-vue-next'
import { resolveImageUrl } from '../../services/api.js'
import { formatPrice } from '../../utils/format.js'

const props = defineProps({
	product: { type: Object, required: true },
	userRole: { type: String, default: 'retail' },
	cartQuantity: { type: Number, default: 0 },
})

const emit = defineEmits(['select', 'add-to-cart', 'update-qty', 'set-qty'])

const handleDirectQtyInput = (event) => {
	const parsed = parseInt(event.target.value, 10)
	if (isNaN(parsed) || parsed <= 0) {
		emit('set-qty', { id: props.product.id, quantity: 0 })
	} else {
		emit('set-qty', { id: props.product.id, quantity: parsed })
	}
}
</script>

<template>
	<article
		class="product-card"
		:class="{ 'out-of-stock': (product.stock ?? 0) <= 0 }"
	>
		<!-- Клик по фото открывает подробную карточку -->
		<div class="image-placeholder" @click="emit('select', product)">
			<span class="sku-badge">Арт. {{ product.sku }}</span>
			<span
				v-if="product.discountPercent > 0 || product.promoLabel"
				class="promo-badge"
			>
				{{ product.promoLabel || `-${product.discountPercent}%` }}
			</span>

			<span class="category-tag">{{ product.category }}</span>

			<img
				v-if="product.image"
				:src="resolveImageUrl(product.image)"
				:alt="product.name"
				class="product-photo"
			/>

			<div v-else class="placeholder-center">
				<span class="placeholder-icon">
					<Watch :size="40" :stroke-width="1.6" color="#94a3b8" />
				</span>
				<span class="placeholder-text">Фото товара</span>
				<span class="placeholder-hint">400 × 400 px</span>
			</div>
		</div>

		<div class="card-body">
			<h2 class="product-title" @click="emit('select', product)">
				{{ product.name }}
			</h2>
			<p class="product-specs">{{ product.specs }}</p>

			<!-- Цены по роли / Role-based prices -->
			<div class="price-box">
				<template v-if="userRole === 'wholesale'">
					<div class="price-line-row">
						<div class="price-wholesale">{{ formatPrice(product.wholesalePrice) }} BYN</div>
						<span
							v-if="product.oldWholesalePrice && product.oldWholesalePrice > product.wholesalePrice"
							class="old-price-strike"
						>
							{{ formatPrice(product.oldWholesalePrice) }} BYN
						</span>
					</div>
					<div class="price-retail-sub">Розница: {{ formatPrice(product.retailPrice) }} BYN</div>
				</template>
				<template v-else>
					<div class="price-line-row">
						<div class="price-retail">{{ formatPrice(product.retailPrice) }} BYN</div>
						<span
							v-if="product.oldRetailPrice && product.oldRetailPrice > product.retailPrice"
							class="old-price-strike"
						>
							{{ formatPrice(product.oldRetailPrice) }} BYN
						</span>
					</div>
				</template>
			</div>

			<!-- Счётчик или кнопка «В корзину» -->
			<div v-if="cartQuantity > 0" class="catalog-qty-control">
				<button
					type="button"
					class="cat-qty-btn"
					aria-label="Уменьшить количество"
					@click="emit('update-qty', { id: product.id, delta: -1 })"
				>
					−
				</button>

				<input
					type="number"
					min="1"
					class="cat-qty-input"
					:value="cartQuantity"
					aria-label="Количество в корзине"
					@change="handleDirectQtyInput"
				/>

				<button
					type="button"
					class="cat-qty-btn"
					aria-label="Увеличить количество"
					@click="emit('update-qty', { id: product.id, delta: 1 })"
				>
					+
				</button>
			</div>

			<button
				v-else
				type="button"
				class="btn-add-cart"
				:disabled="(product.stock ?? 0) <= 0"
				@click="emit('add-to-cart', product)"
			>
				<span v-if="(product.stock ?? 0) <= 0">Нет в наличии</span>
				<template v-else>
					<ShoppingCart :size="17" :stroke-width="2.2" />
					<span>В корзину</span>
				</template>
			</button>
		</div>
	</article>
</template>

<style scoped>
.product-card {
	background-color: #ffffff;
	border-radius: 16px;
	overflow: hidden;
	display: flex;
	flex-direction: column;
	border: 1px solid rgba(255, 255, 255, 0.9);
	box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
	transition: transform 0.2s ease, box-shadow 0.2s ease;
	min-width: 0;
}

.product-card:hover {
	transform: translateY(-4px);
	box-shadow: 0 14px 30px rgba(15, 23, 42, 0.14);
}

.image-placeholder {
	position: relative;
	padding: 38px 16px 34px;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
	cursor: pointer;
}

.product-photo {
	max-width: 100%;
	max-height: 150px;
	object-fit: contain;
	position: relative;
	z-index: 1;
}

.sku-badge {
	position: absolute;
	top: 10px;
	left: 10px;
	z-index: 3;
	background-color: rgba(15, 23, 42, 0.85);
	color: #f8fafc;
	font-size: 11px;
	font-weight: 600;
	padding: 3px 8px;
	border-radius: 7px;
	white-space: nowrap;
}

.promo-badge {
	position: absolute;
	top: 10px;
	right: 10px;
	z-index: 3;
	background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
	color: #ffffff;
	font-size: 11px;
	font-weight: 800;
	padding: 3px 8px;
	border-radius: 7px;
	letter-spacing: 0.02em;
	box-shadow: 0 4px 10px rgba(220, 38, 38, 0.3);
}

.category-tag {
	position: absolute;
	bottom: 8px;
	left: 10px;
	right: 10px;
	z-index: 3;
	width: fit-content;
	max-width: calc(100% - 20px);
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	background-color: rgba(255, 255, 255, 0.92);
	color: #334155;
	font-size: 11px;
	font-weight: 600;
	padding: 3px 8px;
	border-radius: 6px;
}

.placeholder-center {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	color: #64748b;
	text-align: center;
}

.placeholder-icon {
	font-size: 42px;
	opacity: 0.75;
}

.placeholder-text {
	font-size: 13px;
	font-weight: 700;
	color: #475569;
}

.placeholder-hint {
	font-size: 11px;
	color: #94a3b8;
}

.card-body {
	flex: 1;
	padding: 16px;
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.product-title {
	font-size: 15px;
	font-weight: 700;
	color: #0f172a;
	line-height: 1.35;
	cursor: pointer;
}

.product-specs {
	font-size: 13px;
	color: #64748b;
	line-height: 1.4;
}

.price-box {
	margin-top: auto;
	padding-top: 8px;
	border-top: 1px solid #f1f5f9;
	display: flex;
	flex-direction: column;
	gap: 3px;
}

.price-line-row {
	display: flex;
	align-items: baseline;
	gap: 8px;
	flex-wrap: wrap;
}

.price-retail,
.price-wholesale {
	font-size: 20px;
	font-weight: 800;
	color: #0f172a;
	line-height: 1.2;
}

.price-wholesale {
	color: #0284c7;
}

.price-retail-sub {
	font-size: 12px;
	color: #64748b;
	font-weight: 500;
}

.old-price-strike {
	font-size: 13.5px;
	font-weight: 600;
	color: #94a3b8;
	text-decoration: line-through;
}

.btn-add-cart {
	margin-top: 6px;
	height: 42px;
	width: 100%;
	border: none;
	border-radius: 12px;
	background-color: #A3D2F9;
	color: #0f172a;
	font-size: 14px;
	font-weight: 700;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 6px;
	cursor: pointer;
	transition: background-color 0.2s ease, transform 0.1s ease;
}

.btn-add-cart:hover {
	background-color: #7cc0f8;
}

.btn-add-cart:active {
	transform: scale(0.98);
}

.btn-add-cart:disabled {
	background-color: #e2e8f0;
	color: #64748b;
	cursor: not-allowed;
}

.btn-add-cart:disabled:hover {
	background-color: #e2e8f0;
	transform: none;
}

.catalog-qty-control {
	margin-top: 6px;
	height: 42px;
	width: 100%;
	border-radius: 12px;
	background-color: #0f172a;
	color: #A3D2F9;
	display: grid;
	grid-template-columns: 44px 1fr 44px;
	align-items: center;
	overflow: hidden;
	border: 1.5px solid #0f172a;
}

.cat-qty-btn {
	height: 100%;
	border: none;
	background: transparent;
	color: #A3D2F9;
	font-size: 19px;
	font-weight: 700;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: background-color 0.18s ease, color 0.18s ease;
}

.cat-qty-btn:hover {
	background-color: #A3D2F9;
	color: #0f172a;
}

.cat-qty-btn:active {
	transform: scale(0.95);
}

.cat-qty-input {
	width: 100%;
	height: 100%;
	border: none;
	background: transparent;
	color: #ffffff;
	text-align: center;
	font-size: 15px;
	font-weight: 800;
	outline: none;
}

.cat-qty-input::-webkit-outer-spin-button,
.cat-qty-input::-webkit-inner-spin-button {
	-webkit-appearance: none;
	margin: 0;
}

.cat-qty-input[type='number'] {
	-moz-appearance: textfield;
}

.product-card.out-of-stock {
	opacity: 0.62;
	background-color: #f8fafc;
}

.product-card.out-of-stock:hover {
	opacity: 0.85;
}

.product-card.out-of-stock img {
	filter: grayscale(70%);
}

@media (max-width: 680px) {
	.product-card {
		border-radius: 12px;
	}

	.image-placeholder {
		height: 168px;
		padding: 32px 10px 28px;
	}

	.product-photo {
		max-height: 112px;
	}

	.sku-badge {
		top: 7px;
		left: 7px;
		font-size: 9.5px;
		padding: 2px 6px;
		border-radius: 6px;
	}

	.promo-badge {
		top: 7px;
		right: 7px;
		font-size: 9.5px;
		padding: 2px 6px;
	}

	.category-tag {
		bottom: 6px;
		left: 7px;
		right: 7px;
		max-width: calc(100% - 14px);
		font-size: 9.5px;
		padding: 2px 6px;
	}

	.placeholder-icon {
		font-size: 32px;
	}

	.placeholder-text {
		font-size: 11px;
	}

	.placeholder-hint {
		display: none;
	}

	.card-body {
		padding: 10px;
		gap: 6px;
	}

	.product-title {
		font-size: 13px;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.product-specs {
		font-size: 11px;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.btn-add-cart {
		height: 36px;
		font-size: 12px;
		border-radius: 10px;
		padding: 0 8px;
	}

	.btn-add-cart svg {
		width: 15px;
		height: 15px;
	}

	.catalog-qty-control {
		height: 36px;
		border-radius: 10px;
		grid-template-columns: 36px 1fr 36px;
	}

	.cat-qty-btn {
		font-size: 16px;
	}

	.cat-qty-input {
		font-size: 13px;
	}

	.price-retail,
	.price-wholesale {
		font-size: 16px;
	}

	.price-retail-sub {
		font-size: 11px;
	}

	.old-price-strike {
		font-size: 11.5px;
	}
}
</style>