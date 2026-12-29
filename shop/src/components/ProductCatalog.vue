<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'



import { api } from '../services/api.js'
import {
	Building2,
	FileSpreadsheet,
	Mail,
	Check,
	Loader2,
	Search,
	X,
	ArrowUp,
} from 'lucide-vue-next'
import {
	saveWorkbookCrossPlatform,
	workbookToBlob,
	buildCatalogPriceWorkbook,
} from '../utils/excelExport.js'
import { usePagination } from '../composables/usePagination.js'
import ProductCard from './catalog/ProductCard.vue'
import CatalogPagination from './catalog/CatalogPagination.vue'

const props = defineProps({
	products: { type: Array, default: () => [] },
	userRole: { type: String, default: 'retail' },
	currentUser: { type: Object, default: null },
	cartItems: { type: Array, default: () => [] },
	searchQuery: { type: String, default: '' },
	selectedCategory: { type: String, default: '' },
	selectedSubcategory: { type: String, default: '' },
})

const emit = defineEmits([
	'add-to-cart',
	'update-qty',
	'set-qty',
	'reset-filters',
	'select-product',
	'update-search',
])

// === Фильтрация / Filtering ===
const filteredProducts = computed(() => {
	const query = props.searchQuery.trim().toLowerCase()

	return (props.products || []).filter((product) => {
		const matchesCategory =
			!props.selectedCategory || product.category === props.selectedCategory
		const matchesSubcategory =
			!props.selectedSubcategory ||
			product.subcategory === props.selectedSubcategory
		const matchesSearch =
			!query ||
			product.name.toLowerCase().includes(query) ||
			product.sku.toLowerCase().includes(query) ||
			(product.specs || '').toLowerCase().includes(query)

		return matchesCategory && matchesSubcategory && matchesSearch
	})
})

const hasActiveFilters = computed(() =>
	Boolean(
		props.selectedCategory ||
			props.selectedSubcategory ||
			props.searchQuery.trim(),
	),
)

// === Пагинация с URL-синхронизацией / URL-synced pagination ===
const {
	itemsPerPage,
	safePage,
	totalPages,
	paginatedItems,
	visiblePages,
	goToPage,
} = usePagination(filteredProducts, {
	itemsPerPage: 24,
	resetDeps: [
		() => props.selectedCategory,
		() => props.selectedSubcategory,
		() => props.searchQuery,
	],
})

// === Количество товара в корзине по ID / Cart quantity by product id ===
const getItemQtyInCart = (productId) => {
	const found = props.cartItems.find((item) => item.id === productId)
	return found ? found.quantity : 0
}

// === Проброс событий карточки наружу / Forward card events ===
const onSelect = (product) => emit('select-product', product)
const onAddToCart = (product) => emit('add-to-cart', product)
const onUpdateQty = (payload) => emit('update-qty', payload)
const onSetQty = (payload) => emit('set-qty', payload)

// === Кнопка «Наверх» / Scroll-to-top button ===
const showScrollTop = ref(false)

const handleWindowScroll = () => {
	showScrollTop.value = window.scrollY > 450
}

const scrollToTop = () => {
	window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
	window.addEventListener('scroll', handleWindowScroll, { passive: true })
})

onUnmounted(() => {
	window.removeEventListener('scroll', handleWindowScroll)
})

// === Экспорт прайса в Excel / Excel price list export ===
const buildPriceListWorkbook = () => buildCatalogPriceWorkbook(props.products)

const exportPriceListToExcel = async () => {
	const workbook = buildPriceListWorkbook()
	if (!workbook) return

	const today = new Date().toISOString().slice(0, 10)
	await saveWorkbookCrossPlatform(workbook, `Price_SandrinTime_${today}.xlsx`)
}

const emailSendState = ref('idle') // 'idle' | 'sending' | 'sent' | 'error'
const emailSendMessage = ref('')

const emailPriceListToUser = async () => {
	if (emailSendState.value === 'sending') return
	const workbook = buildPriceListWorkbook()
	if (!workbook) return

	const today = new Date().toISOString().slice(0, 10)
	const filename = `Price_SandrinTime_${today}.xlsx`
	const blob = workbookToBlob(workbook)

	emailSendState.value = 'sending'
	emailSendMessage.value = ''

	try {
		const res = await api.sendExcelToEmail(blob, filename, 'pricelist')
		emailSendState.value = 'sent'
		emailSendMessage.value = `Отправлено на ${res.email}`
		setTimeout(() => {
			emailSendState.value = 'idle'
			emailSendMessage.value = ''
		}, 5000)
	} catch (err) {
		emailSendState.value = 'error'
		emailSendMessage.value = err.message
		setTimeout(() => {
			emailSendState.value = 'idle'
			emailSendMessage.value = ''
		}, 5000)
	}
}
</script>

<template>
	<section id="catalog" class="catalog-section">
		<div class="catalog-container">
			<!-- Шапка каталога -->
			<div class="catalog-header">
				<div class="catalog-header-top">
					<div>
						<h1 class="catalog-title">
						{{ selectedSubcategory || selectedCategory || 'Часы оптом и в розницу в Беларуси — каталог' }}
						</h1>
						<p class="catalog-subtitle">
							Найдено моделей: {{ filteredProducts.length }} • Оптово-розничные
							поставки по Беларуси
						</p>
					</div>

					<div v-if="userRole === 'wholesale'" class="wholesale-header-actions">
						<div class="wholesale-badge">
							<Building2 :size="16" style="vertical-align: -3px; margin-right: 4px" />
							Вы вошли как юрлицо — активны <strong>оптовые цены</strong>
						</div>
						<button
							type="button"
							class="btn-download-price"
							@click="exportPriceListToExcel"
							title="Скачать актуальный оптовый прайс-лист в формате Excel (.xlsx)"
						>
							<FileSpreadsheet :size="16" />
							<span>Скачать прайс (Excel)</span>
						</button>
						<button
							v-if="currentUser?.email"
							type="button"
							class="btn-email-price"
							:class="{ sent: emailSendState === 'sent', error: emailSendState === 'error' }"
							:disabled="emailSendState === 'sending'"
							@click="emailPriceListToUser"
							:title="`Отправить прайс-лист на ${currentUser.email}`"
						>
							<Loader2 v-if="emailSendState === 'sending'" :size="16" class="spin-icon" />
							<Check v-else-if="emailSendState === 'sent'" :size="16" />
							<Mail v-else :size="16" />
							<span>
								{{
									emailSendState === 'sending'
										? 'Отправка...'
										: emailSendMessage || 'На Email'
								}}
							</span>
						</button>
					</div>
				</div>

				<!-- Строка поиска (только ПК) / Search bar (desktop only) -->
				<div class="catalog-search-wrapper">
					<div class="catalog-search-bar">
						<Search :size="19" :stroke-width="2.2" class="search-lead-icon" />
						<input
							:value="searchQuery"
							type="text"
							class="catalog-search-input"
							placeholder="Найти часы по названию, бренду, характеристикам или артикулу..."
							@input="emit('update-search', $event.target.value)"
						/>
						<button
							v-if="searchQuery"
							type="button"
							class="catalog-search-clear"
							aria-label="Очистить поиск"
							@click="emit('update-search', '')"
						>
							<X :size="15" />
						</button>
					</div>
				</div>
			</div>

			<!-- Панель активных фильтров -->
			<div v-if="hasActiveFilters" class="active-filters-bar">
				<div class="filter-chips">
					<span v-if="selectedCategory" class="filter-chip">
						Категория: <strong>{{ selectedCategory }}</strong>
					</span>
					<span v-if="selectedSubcategory" class="filter-chip">
						Подкатегория: <strong>{{ selectedSubcategory }}</strong>
					</span>
					<span v-if="searchQuery.trim()" class="filter-chip">
						Поиск: <strong>«{{ searchQuery.trim() }}»</strong>
					</span>
				</div>

				<button type="button" class="btn-reset-filters" @click="emit('reset-filters')">
					✕ Сбросить фильтры
				</button>
			</div>

			<!-- Пустое состояние -->
			<div v-if="filteredProducts.length === 0" class="empty-search-state">
				<div class="empty-search-icon">
					<Search :size="44" :stroke-width="1.6" color="#64748b" />
				</div>
				<h2>По вашему запросу ничего не найдено</h2>
				<p>Попробуйте изменить поисковый запрос или сбросить выбранную категорию.</p>
				<button type="button" class="btn-reset-main" @click="emit('reset-filters')">
					Показать все часы
				</button>
			</div>

			<!-- Сетка карточек -->
			<div v-else class="products-grid">
				<ProductCard
					v-for="product in paginatedItems"
					:key="product.id"
					:product="product"
					:user-role="userRole"
					:cart-quantity="getItemQtyInCart(product.id)"
					@select="onSelect"
					@add-to-cart="onAddToCart"
					@update-qty="onUpdateQty"
					@set-qty="onSetQty"
				/>
			</div>

			<!-- Пагинация -->
			<CatalogPagination
				v-if="totalPages > 1"
				:safe-page="safePage"
				:total-pages="totalPages"
				:visible-pages="visiblePages"
				:items-per-page="itemsPerPage"
				:total-items="filteredProducts.length"
				@go-to-page="goToPage"
			/>
			<!-- SEO-текст под каталогом / Catalog SEO text block -->
			<div v-if="!hasActiveFilters" class="catalog-seo-text">
				<h2>Часы оптом в Беларуси — наручные, настенные, настольные и будильники</h2>
				<p>
					В каталоге «СандринТайм» представлены наручные, настенные, настольные часы и будильники
					с оптовыми и розничными ценами в BYN. Для юридических лиц и индивидуальных предпринимателей
					по УНП доступны специальные оптовые цены в личном кабинете.
				</p>
				<p>
					Оптовые партии комплектуются под заказ, доступна выгрузка актуального прайс-листа в Excel (.xlsx)
					и отправка на email. Доставка осуществляется по всей Республике Беларусь через Европочту
					и транспортные компании, условия отгрузки согласовываются с менеджером.
				</p>
			</div>
		</div>

		<!-- Плавающая кнопка «Наверх» -->
		<Teleport to="body">
			<Transition name="fade-up">
				<button
					v-if="showScrollTop"
					type="button"
					class="sandrin-scroll-top-btn"
					aria-label="Прокрутить наверх"
					title="Наверх"
					@click="scrollToTop"
				>
					<ArrowUp :size="20" :stroke-width="2.4" />
					<span class="scroll-top-text">Наверх</span>
				</button>
			</Transition>
		</Teleport>
	</section>
</template>

<style scoped>
.catalog-section {
	width: 100%;
	padding: 40px 32px 48px;
}

.catalog-container {
	max-width: 1440px;
	margin: 0 auto;
	width: 100%;
}

.catalog-header {
	display: flex;
	flex-direction: column;
	gap: 16px;
	margin-bottom: 24px;
	background-color: rgba(255, 255, 255, 0.85);
	backdrop-filter: blur(8px);
	padding: 20px 24px;
	border-radius: 18px;
	border: 1px solid rgba(255, 255, 255, 0.95);
	box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
}

.catalog-header-top {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 16px;
	width: 100%;
}

.catalog-title {
	font-size: 24px;
	font-weight: 800;
	color: #0f172a;
	line-height: 1.2;
}

.catalog-subtitle {
	font-size: 14px;
	color: #475569;
	margin-top: 4px;
}

.catalog-search-wrapper {
	width: 100%;
}

.catalog-search-bar {
	width: 100%;
	height: 48px;
	background-color: #ffffff;
	border: 2px solid #cbd5e1;
	border-radius: 14px;
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 0 14px;
	transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.catalog-search-bar:focus-within {
	border-color: #0f172a;
	box-shadow: 0 0 0 3px rgba(163, 210, 249, 0.45);
}

.search-lead-icon {
	color: #64748b;
	flex-shrink: 0;
}

.catalog-search-bar:focus-within .search-lead-icon {
	color: #0f172a;
}

.catalog-search-input {
	flex: 1;
	width: 100%;
	min-width: 0;
	border: none;
	outline: none;
	background: transparent;
	font-size: 15px;
	color: #0f172a;
}

.catalog-search-input::placeholder {
	color: #94a3b8;
}

.catalog-search-clear {
	width: 28px;
	height: 28px;
	border-radius: 8px;
	border: none;
	background-color: #f1f5f9;
	color: #475569;
	font-size: 13px;
	font-weight: 700;
	cursor: pointer;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	transition: all 0.15s ease;
}

.catalog-search-clear:hover {
	background-color: #0f172a;
	color: #ffffff;
}

@media (max-width: 960px) {
	.catalog-search-wrapper {
		display: none;
	}
}

/* Сетка карточек */
.products-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
	gap: 20px;
}

/* Панель активных фильтров */
.active-filters-bar {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
	margin-bottom: 18px;
	padding: 10px 16px;
	background-color: #0f172a;
	color: #f8fafc;
	border-radius: 12px;
}

.filter-chips {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}

.filter-chip {
	background-color: #1e293b;
	color: #A3D2F9;
	font-size: 13px;
	padding: 4px 10px;
	border-radius: 8px;
}

.btn-reset-filters {
	background-color: #A3D2F9;
	color: #0f172a;
	border: none;
	border-radius: 8px;
	padding: 6px 12px;
	font-size: 13px;
	font-weight: 700;
	cursor: pointer;
}

.btn-reset-filters:hover {
	background-color: #82c2f7;
}

/* Пустое состояние */
.empty-search-state {
	background-color: rgba(255, 255, 255, 0.85);
	border-radius: 18px;
	padding: 48px 20px;
	text-align: center;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10px;
}

.empty-search-icon {
	font-size: 44px;
}

.empty-search-state h2 {
	font-size: 20px;
	font-weight: 800;
	color: #0f172a;
}

.empty-search-state p {
	font-size: 14px;
	color: #64748b;
}

.btn-reset-main {
	margin-top: 8px;
	padding: 11px 22px;
	border: none;
	border-radius: 12px;
	background-color: #0f172a;
	color: #A3D2F9;
	font-size: 14px;
	font-weight: 700;
	cursor: pointer;
}

/* Блок «оптовик» */
.wholesale-header-actions {
	display: flex;
	align-items: center;
	gap: 10px;
	flex-wrap: wrap;
}

.btn-download-price {
	height: 36px;
	padding: 0 14px;
	border-radius: 10px;
	border: 1.5px solid #0284c7;
	background-color: #ffffff;
	color: #0284c7;
	font-size: 13px;
	font-weight: 700;
	cursor: pointer;
	display: inline-flex;
	align-items: center;
	gap: 6px;
	transition: all 0.18s ease;
}

.btn-download-price:hover {
	background-color: #0284c7;
	color: #ffffff;
}

.btn-email-price {
	height: 36px;
	padding: 0 14px;
	border-radius: 10px;
	border: 1.5px solid #0f172a;
	background-color: #0f172a;
	color: #A3D2F9;
	font-size: 13px;
	font-weight: 700;
	cursor: pointer;
	display: inline-flex;
	align-items: center;
	gap: 6px;
	transition: all 0.18s ease;
}

.btn-email-price:hover:not(:disabled) {
	background-color: #1e293b;
}

.btn-email-price:disabled {
	opacity: 0.7;
	cursor: wait;
}

.btn-email-price.sent {
	border-color: #16a34a;
	background-color: #dcfce7;
	color: #15803d;
}

.btn-email-price.error {
	border-color: #dc2626;
	background-color: #fee2e2;
	color: #b91c1c;
}

.spin-icon {
	animation: spin 1s linear infinite;
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}

/* Мобильная версия */
@media (max-width: 680px) {
	.catalog-section {
		padding: 14px 10px 32px;
	}

	.catalog-header {
		padding: 12px 14px;
		margin-bottom: 14px;
		border-radius: 12px;
	}

	.catalog-title {
		font-size: 18px;
	}

	.catalog-subtitle {
		font-size: 12px;
	}

	.products-grid {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
	}
}
</style>

<style>
/* --- Кнопка «Наверх» --- */
.sandrin-scroll-top-btn {
	position: fixed;
	right: 28px;
	bottom: 28px;
	z-index: 999;
	height: 46px;
	padding: 0 18px;
	border-radius: 999px;
	border: 1.5px solid rgba(163, 210, 249, 0.55);
	background-color: #0f172a;
	color: #A3D2F9;
	font-family: inherit;
	font-size: 13.5px;
	font-weight: 800;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 7px;
	cursor: pointer;
	box-shadow: 0 10px 26px rgba(15, 23, 42, 0.32);
	transition: transform 0.18s ease, background-color 0.18s ease,
		color 0.18s ease, border-color 0.18s ease;
}

.sandrin-scroll-top-btn:hover {
	background-color: #A3D2F9;
	color: #0f172a;
	border-color: #0f172a;
	transform: translateY(-3px);
}

.sandrin-scroll-top-btn:active {
	transform: scale(0.96);
}

.fade-up-enter-active,
.fade-up-leave-active {
	transition: opacity 0.22s ease, transform 0.22s ease;
}

.fade-up-enter-from,
.fade-up-leave-to {
	opacity: 0;
	transform: translateY(14px);
}

@media (max-width: 960px) {
	.sandrin-scroll-top-btn {
		right: 16px;
		bottom: calc(78px + env(safe-area-inset-bottom, 0px));
		width: 44px;
		height: 44px;
		padding: 0;
	}

	.sandrin-scroll-top-btn .scroll-top-text {
		display: none;
	}
}
.catalog-seo-text {
	margin-top: 32px;
	padding: 22px 24px;
	background-color: rgba(255, 255, 255, 0.88);
	border: 1px solid #ffffff;
	border-radius: 16px;
	box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
}

.catalog-seo-text h2 {
	font-size: 20px;
	font-weight: 800;
	color: #0f172a;
	margin-bottom: 10px;
}

.catalog-seo-text p {
	font-size: 14px;
	line-height: 1.65;
	color: #334155;
	margin-bottom: 8px;
}

.catalog-seo-text p:last-child {
	margin-bottom: 0;
}
</style>