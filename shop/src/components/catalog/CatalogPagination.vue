<script setup>
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

defineProps({
	safePage: { type: Number, required: true },
	totalPages: { type: Number, required: true },
	visiblePages: { type: Array, required: true },
	itemsPerPage: { type: Number, required: true },
	totalItems: { type: Number, required: true },
})

const emit = defineEmits(['go-to-page'])
</script>

<template>
	<nav class="pagination-bar" aria-label="Навигация по страницам каталога">
		<div class="pagination-info">
			Показано
			<strong>
				{{ (safePage - 1) * itemsPerPage + 1 }}–{{
					Math.min(safePage * itemsPerPage, totalItems)
				}}
			</strong>
			из <strong>{{ totalItems }}</strong>
		</div>

		<div class="pagination-controls">
			<button
				type="button"
				class="page-btn page-nav-btn"
				:disabled="safePage <= 1"
				aria-label="Предыдущая страница"
				@click="emit('go-to-page', safePage - 1)"
			>
				<ChevronLeft :size="18" />
				<span class="nav-btn-label">Назад</span>
			</button>

			<template v-for="(item, idx) in visiblePages" :key="idx">
				<span v-if="item === '...'" class="page-ellipsis">…</span>
				<button
					v-else
					type="button"
					class="page-btn"
					:class="{ active: item === safePage }"
					@click="emit('go-to-page', item)"
				>
					{{ item }}
				</button>
			</template>

			<button
				type="button"
				class="page-btn page-nav-btn"
				:disabled="safePage >= totalPages"
				aria-label="Следующая страница"
				@click="emit('go-to-page', safePage + 1)"
			>
				<span class="nav-btn-label">Вперёд</span>
				<ChevronRight :size="18" />
			</button>
		</div>
	</nav>
</template>

<style scoped>
.pagination-bar {
	margin-top: 28px;
	padding: 16px 20px;
	background-color: rgba(255, 255, 255, 0.88);
	backdrop-filter: blur(8px);
	border-radius: 16px;
	border: 1px solid rgba(255, 255, 255, 0.95);
	box-shadow: 0 4px 16px rgba(15, 23, 42, 0.06);
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 14px;
}

.pagination-info {
	font-size: 13px;
	color: #475569;
}

.pagination-info strong {
	color: #0f172a;
}

.pagination-controls {
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 6px;
}

.page-btn {
	min-width: 38px;
	height: 38px;
	padding: 0 12px;
	border-radius: 10px;
	border: 1.5px solid #cbd5e1;
	background-color: #ffffff;
	color: #0f172a;
	font-family: inherit;
	font-size: 14px;
	font-weight: 700;
	cursor: pointer;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: 4px;
	transition: all 0.16s ease;
}

.page-btn:hover:not(:disabled) {
	border-color: #0f172a;
	background-color: #f1f5f9;
}

.page-btn.active {
	background-color: #0f172a;
	border-color: #0f172a;
	color: #A3D2F9;
}

.page-btn:disabled {
	opacity: 0.42;
	cursor: not-allowed;
}

.page-ellipsis {
	padding: 0 4px;
	color: #64748b;
	font-weight: 700;
	user-select: none;
}

@media (max-width: 680px) {
	.pagination-bar {
		flex-direction: column;
		align-items: center;
		padding: 14px 12px;
		margin-top: 20px;
	}

	.nav-btn-label {
		display: none;
	}

	.page-btn {
		min-width: 34px;
		height: 34px;
		padding: 0 8px;
		font-size: 13px;
	}
}
</style>