<script setup>
import { ref, computed } from 'vue'
import {
  Palette,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CheckCheck,
  Trash2,
} from 'lucide-vue-next'

import AdminProductModal from './AdminProductModal.vue'
import AdminProductRow from './AdminProductRow.vue'
import { useAdminProductsFilters } from '../../composables/useAdminProductsFilters.js'
import { api } from '../../services/api.js'
import './admin.css'

const props = defineProps({
  products: { type: Array, default: () => [] },
  categories: { type: Array, default: () => [] },
  quickDrafts: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['updated', 'toast', 'error'])

// --- Фильтры и пагинация ---
const {
  productSearch,
  selectedCategory,
  selectedSubcategory,
  activeStockChip,
  activeGroupFilter,
  sortBy,
  currentPage,
  PAGE_SIZE,
  filterSubcategories,
  chipCounts,
  filteredAndSortedProducts,
  paginatedProducts,
  totalPages,
  visiblePageNumbers,
  filterByGroup,
  resetAllFilters,
  hasActiveFilters,
} = useAdminProductsFilters(computed(() => props.products), computed(() => props.categories))

// --- Состояние модалки ---
const isModalOpen = ref(false)
const modalMode = ref('create')
const modalProduct = ref(null)

const openCreateProductModal = () => {
  modalMode.value = 'create'
  modalProduct.value = null
  isModalOpen.value = true
}
const openEditProductModal = (product) => {
  modalMode.value = 'edit'
  modalProduct.value = product
  isModalOpen.value = true
}
const openDuplicateProductModal = (product) => {
  modalMode.value = 'duplicate'
  modalProduct.value = product
  isModalOpen.value = true
}

// --- Быстрое сохранение ---
const isBulkSaving = ref(false)

const isRowDirty = (product) => {
  const draft = props.quickDrafts[product.id]
  if (!draft) return false
  return (
    Number(draft.retailPrice) !== Number(product.retailPrice) ||
    Number(draft.wholesalePrice) !== Number(product.wholesalePrice) ||
    Number(draft.stock) !== Number(product.stock ?? 0)
  )
}

const dirtyProducts = computed(() => props.products.filter((p) => isRowDirty(p)))

const discardQuickDrafts = () => {
  for (const p of dirtyProducts.value) {
    if (props.quickDrafts[p.id]) {
      props.quickDrafts[p.id].retailPrice = p.retailPrice
      props.quickDrafts[p.id].wholesalePrice = p.wholesalePrice
      props.quickDrafts[p.id].stock = p.stock ?? 0
    }
  }
}

const saveQuickProductRow = async (productId) => {
  const draft = props.quickDrafts[productId]
  if (!draft) return
  emit('error', '')
  try {
    await api.adminUpdateProduct(productId, {
      retailPrice: Number(draft.retailPrice),
      wholesalePrice: Number(draft.wholesalePrice),
      stock: Number(draft.stock),
    })
    const target = props.products.find((p) => p.id === productId)
    if (target) {
      target.retailPrice = Number(draft.retailPrice)
      target.wholesalePrice = Number(draft.wholesalePrice)
      target.stock = Number(draft.stock)
    }
    emit('toast', 'Цена и остаток обновлены')
  } catch (err) {
    emit('error', err.message || 'Ошибка обновления товара')
  }
}

const saveAllDirtyProducts = async () => {
  const targets = dirtyProducts.value
  if (targets.length === 0) return
  isBulkSaving.value = true
  emit('error', '')
  try {
    await Promise.all(
      targets.map((p) => {
        const draft = props.quickDrafts[p.id]
        return api.adminUpdateProduct(p.id, {
          retailPrice: Number(draft.retailPrice),
          wholesalePrice: Number(draft.wholesalePrice),
          stock: Number(draft.stock),
        })
      })
    )
    for (const p of targets) {
      const draft = props.quickDrafts[p.id]
      p.retailPrice = Number(draft.retailPrice)
      p.wholesalePrice = Number(draft.wholesalePrice)
      p.stock = Number(draft.stock)
    }
    emit('toast', `Успешно сохранено изменений: ${targets.length} поз.`)
  } catch (err) {
    emit('error', err.message || 'Ошибка при массовом сохранении')
  } finally {
    isBulkSaving.value = false
  }
}

// --- Видимость и удаление ---
const togglingVisibilityIds = ref({})

const toggleProductVisibility = async (product) => {
  if (togglingVisibilityIds.value[product.id]) return
  const nextHiddenState = !product.isHidden
  togglingVisibilityIds.value[product.id] = true
  emit('error', '')
  try {
    await api.adminToggleProductVisibility(product.id, nextHiddenState)
    product.isHidden = nextHiddenState
    emit('updated')
    emit(
      'toast',
      nextHiddenState ? `Товар «${product.name}» скрыт из каталога` : `Товар «${product.name}» снова отображается в каталоге`
    )
  } catch (err) {
    emit('error', err.message || 'Не удалось изменить видимость товара')
  } finally {
    delete togglingVisibilityIds.value[product.id]
  }
}

const deleteProductItem = async (product) => {
  if (!confirm(`Удалить товар «${product.name}» (${product.sku})?`)) return
  emit('error', '')
  try {
    await api.adminDeleteProduct(product.id)
    emit('updated')
    emit('toast', 'Товар удалён')
  } catch (err) {
    emit('error', err.message || 'Ошибка удаления товара')
  }
}

// --- Массовое удаление ---
const selectedDeleteIds = ref(new Set())
const isBulkDeleting = ref(false)

const canProductBeBulkDeleted = (product) => (product.stock ?? 0) <= 0 && Boolean(product.isHidden)
const isSelectedForDelete = (id) => selectedDeleteIds.value.has(id)

const toggleSelectForDelete = (product) => {
  if (!canProductBeBulkDeleted(product)) return
  const next = new Set(selectedDeleteIds.value)
  if (next.has(product.id)) next.delete(product.id)
  else next.add(product.id)
  selectedDeleteIds.value = next
}

const deletableOnCurrentPage = computed(() => paginatedProducts.value.filter((p) => canProductBeBulkDeleted(p)))

const allDeletableOnPageSelected = computed(() => {
  if (deletableOnCurrentPage.value.length === 0) return false
  return deletableOnCurrentPage.value.every((p) => selectedDeleteIds.value.has(p.id))
})

const toggleSelectAllDeletableOnPage = () => {
  const next = new Set(selectedDeleteIds.value)
  if (allDeletableOnPageSelected.value) {
    deletableOnCurrentPage.value.forEach((p) => next.delete(p.id))
  } else {
    deletableOnCurrentPage.value.forEach((p) => next.add(p.id))
  }
  selectedDeleteIds.value = next
}

const clearDeleteSelection = () => {
  selectedDeleteIds.value = new Set()
}

const executeBulkDelete = async () => {
  const ids = Array.from(selectedDeleteIds.value)
  if (ids.length === 0) return
  if (!confirm(`Безвозвратно удалить выбранные скрытые товары с нулевым остатком (${ids.length} шт.)?`)) return

  isBulkDeleting.value = true
  emit('error', '')
  try {
    const res = await api.adminBulkDeleteProducts(ids)
    selectedDeleteIds.value = new Set()
    emit('updated')
    let msg = `Удалено карточек: ${res.deletedCount} шт.`
    if (res.skippedSkus?.length) {
      msg += ` (пропущено с остатком > 0 или не скрытых: ${res.skippedSkus.length})`
    }
    emit('toast', msg)
  } catch (err) {
    emit('error', err.message || 'Ошибка массового удаления товаров')
  } finally {
    isBulkDeleting.value = false
  }
}
</script>

<template>
  <div class="tab-content">
    <!-- Панель фильтров (поиск, селекты) -->
    <div class="products-toolbar">
      <div class="order-search-wrap">
        <input
          v-model="productSearch"
          type="text"
          class="admin-search-input"
          placeholder="Поиск по артикулу, названию, цвету или группе..."
        />
        <button
          v-if="productSearch"
          type="button"
          class="btn-clear-order-search"
          title="Очистить поиск"
          @click="productSearch = ''"
        >
          <X :size="14" />
        </button>
      </div>

      <button type="button" class="btn-add-product" @click="openCreateProductModal">
        + Добавить товар
      </button>
    </div>

    <div class="products-filter-row">
      <select v-model="selectedCategory" class="admin-select" @change="selectedSubcategory = ''">
        <option value="">Все категории</option>
        <option v-for="c in categories" :key="c.id" :value="c.name">{{ c.name }}</option>
      </select>

      <select v-if="filterSubcategories.length > 0" v-model="selectedSubcategory" class="admin-select">
        <option value="">Все подкатегории</option>
        <option v-for="sub in filterSubcategories" :key="sub" :value="sub">{{ sub }}</option>
      </select>

      <select v-model="sortBy" class="admin-select">
        <option value="default">Сортировка: по умолчанию</option>
        <option value="stock_asc">Остаток: сначала меньше</option>
        <option value="stock_desc">Остаток: сначала больше</option>
        <option value="price_asc">Розница: дешевле -> дороже</option>
        <option value="price_desc">Розница: дороже -> дешевле</option>
      </select>

      <button v-if="hasActiveFilters" type="button" class="btn-reset-filters-inline" @click="resetAllFilters">
        <RotateCcw :size="14" />
        <span>Сбросить фильтры</span>
      </button>
    </div>

    <!-- Чипсы статусов -->
    <div class="order-filters-bar">
      <button type="button" class="filter-pill-btn" :class="{ active: activeStockChip === 'all' }" @click="activeStockChip = 'all'">
        <span>Все</span><span class="filter-pill-count">{{ chipCounts.all }}</span>
      </button>
      <button type="button" class="filter-pill-btn" :class="{ active: activeStockChip === 'zero' }" @click="activeStockChip = 'zero'">
        <span>Нет в наличии (0)</span><span class="filter-pill-count">{{ chipCounts.zero }}</span>
      </button>
      <button type="button" class="filter-pill-btn" :class="{ active: activeStockChip === 'low' }" @click="activeStockChip = 'low'">
        <span>Мало (&lt; 5 шт.)</span><span class="filter-pill-count">{{ chipCounts.low }}</span>
      </button>
      <button type="button" class="filter-pill-btn" :class="{ active: activeStockChip === 'promo' }" @click="activeStockChip = 'promo'">
        <span>Со скидкой</span><span class="filter-pill-count">{{ chipCounts.promo }}</span>
      </button>
      <button type="button" class="filter-pill-btn" :class="{ active: activeStockChip === 'no_image' }" @click="activeStockChip = 'no_image'">
        <span>Без фото</span><span class="filter-pill-count">{{ chipCounts.no_image }}</span>
      </button>
      <button type="button" class="filter-pill-btn" :class="{ active: activeStockChip === 'hidden' }" @click="activeStockChip = 'hidden'">
        <span>Скрытые</span><span class="filter-pill-count">{{ chipCounts.hidden }}</span>
      </button>
    </div>

    <div v-if="activeGroupFilter" class="group-filter-banner">
      <div style="display: flex; align-items: center; gap: 8px;">
        <Palette :size="16" />
        <span>Показаны все расцветки группы: <strong>{{ activeGroupFilter }}</strong> ({{ filteredAndSortedProducts.length }} шт.)</span>
      </div>
      <button type="button" class="btn-clear-group" @click="activeGroupFilter = ''">
        <X :size="14" /><span>Показать весь каталог</span>
      </button>
    </div>

    <!-- Плашки массовых действий -->
    <div v-if="dirtyProducts.length > 0" class="bulk-save-bar">
      <div class="bulk-save-info">Несохранённые правки в строках: <strong>{{ dirtyProducts.length }}</strong></div>
      <div class="bulk-save-actions">
        <button type="button" class="btn-discard-bulk" :disabled="isBulkSaving" @click="discardQuickDrafts">Отменить правки</button>
        <button type="button" class="btn-save-bulk" :disabled="isBulkSaving" @click="saveAllDirtyProducts">
          <CheckCheck :size="16" /><span>{{ isBulkSaving ? 'Сохранение...' : `Сохранить все изменения (${dirtyProducts.length})` }}</span>
        </button>
      </div>
    </div>

    <div v-if="selectedDeleteIds.size > 0" class="bulk-delete-bar">
      <div class="bulk-save-info">Выбрано для удаления (скрытые, остаток 0): <strong>{{ selectedDeleteIds.size }}</strong></div>
      <div class="bulk-save-actions">
        <button type="button" class="btn-discard-bulk" :disabled="isBulkDeleting" @click="clearDeleteSelection">Снять выделение</button>
        <button type="button" class="btn-delete-bulk" :disabled="isBulkDeleting" @click="executeBulkDelete">
          <Trash2 :size="15" /><span>{{ isBulkDeleting ? 'Удаление...' : `Удалить выбранные (${selectedDeleteIds.size})` }}</span>
        </button>
      </div>
    </div>

    <!-- Основная таблица -->
    <div v-if="filteredAndSortedProducts.length === 0" class="empty-box">
      <p>По заданным фильтрам товары не найдены.</p>
      <button v-if="hasActiveFilters" type="button" class="btn-reset-orders" @click="resetAllFilters">Сбросить фильтры</button>
    </div>

    <template v-else>
      <div class="products-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th style="width: 38px; text-align: center;">
                <input
                  type="checkbox"
                  :checked="allDeletableOnPageSelected"
                  :disabled="deletableOnCurrentPage.length === 0"
                  title="Выбрать все скрытые товары с остатком 0 на этой странице"
                  @change="toggleSelectAllDeletableOnPage"
                />
              </th>
              <th>Артикул / Группа</th>
              <th>Товар</th>
              <th>Розница (BYN)</th>
              <th>Опт (BYN)</th>
              <th>Остаток (шт.)</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            <AdminProductRow
              v-for="p in paginatedProducts"
              :key="p.id"
              :product="p"
              :draft="quickDrafts[p.id]"
              :active-group-filter="activeGroupFilter"
              :is-selected-for-delete="isSelectedForDelete(p.id)"
              :can-be-bulk-deleted="canProductBeBulkDeleted(p)"
              :is-dirty="isRowDirty(p)"
              :is-toggling-visibility="Boolean(togglingVisibilityIds[p.id])"
              @save-row="saveQuickProductRow"
              @toggle-visibility="toggleProductVisibility"
              @edit="openEditProductModal"
              @duplicate="openDuplicateProductModal"
              @delete="deleteProductItem"
              @filter-group="filterByGroup"
              @toggle-select="toggleSelectForDelete"
            />
          </tbody>
        </table>
      </div>

      <div v-if="totalPages > 1" class="admin-pagination">
        <span class="pagination-info">
          Показано {{ (currentPage - 1) * PAGE_SIZE + 1 }}–{{ Math.min(currentPage * PAGE_SIZE, filteredAndSortedProducts.length) }} из {{ filteredAndSortedProducts.length }}
        </span>
        <div class="pagination-controls">
          <button type="button" class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
            <ChevronLeft :size="16" />
          </button>
          <template v-for="(page, idx) in visiblePageNumbers" :key="idx">
            <span v-if="page === '...'" class="page-dots">...</span>
            <button v-else type="button" class="page-btn" :class="{ active: currentPage === page }" @click="currentPage = page">
              {{ page }}
            </button>
          </template>
          <button type="button" class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
            <ChevronRight :size="16" />
          </button>
        </div>
      </div>
    </template>

    <AdminProductModal
      :is-open="isModalOpen"
      :mode="modalMode"
      :product="modalProduct"
      :categories="categories"
      :all-products="products"
      @close="isModalOpen = false"
      @saved="emit('updated')"
      @toast="emit('toast', $event)"
      @error="emit('error', $event)"
    />
  </div>
</template>

<style scoped>
/* Оставляем только стили панелей, таблицы и пагинации, которые не ушли в AdminProductRow */
.products-filter-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; align-items: center; }
.btn-reset-filters-inline { height: 38px; padding: 0 12px; border-radius: 9px; border: 1.5px solid #cbd5e1; background-color: #ffffff; color: #334155; font-size: 13px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
.btn-reset-filters-inline:hover { border-color: #0f172a; color: #0f172a; }
.group-filter-banner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 14px; margin-bottom: 14px; border-radius: 12px; background-color: #e0f2fe; border: 1.5px solid #38bdf8; color: #0369a1; font-size: 13px; }
.btn-clear-group { height: 30px; padding: 0 10px; border-radius: 8px; border: 1px solid #0284c7; background-color: #ffffff; color: #0369a1; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
.bulk-save-bar { position: sticky; top: 12px; z-index: 50; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 16px; margin-bottom: 14px; border-radius: 14px; background-color: #0f172a; color: #ffffff; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.25); }
.bulk-save-info { font-size: 13.5px; }
.bulk-save-info strong { color: #fbbf24; font-size: 15px; }
.bulk-save-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.btn-discard-bulk { height: 36px; padding: 0 12px; border-radius: 9px; border: 1px solid rgba(255, 255, 255, 0.25); background: transparent; color: #e2e8f0; font-size: 13px; font-weight: 700; cursor: pointer; }
.btn-save-bulk { height: 36px; padding: 0 16px; border-radius: 9px; border: none; background-color: #16a34a; color: #ffffff; font-size: 13px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
.products-table-wrap { background-color: #ffffff; border-radius: 16px; border: 1px solid #cbd5e1; overflow-x: auto; }
.admin-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.admin-table th, .admin-table td { padding: 12px 14px; border-bottom: 1px solid #e2e8f0; text-align: left; }
.admin-table th { background-color: #f8fafc; font-weight: 800; color: #475569; }
.admin-pagination { margin-top: 16px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 16px; background-color: #ffffff; border-radius: 14px; border: 1px solid #cbd5e1; }
.pagination-info { font-size: 13px; font-weight: 600; color: #475569; }
.pagination-controls { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.page-btn { min-width: 34px; height: 34px; padding: 0 8px; border-radius: 8px; border: 1.5px solid #cbd5e1; background-color: #ffffff; color: #0f172a; font-size: 13px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.page-btn:hover:not(:disabled) { border-color: #0f172a; }
.page-btn.active { background-color: #0f172a; border-color: #0f172a; color: #A3D2F9; }
.page-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.page-dots { color: #64748b; font-weight: 700; padding: 0 4px; }
.bulk-delete-bar { position: sticky; top: 12px; z-index: 49; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 16px; margin-bottom: 14px; border-radius: 14px; background-color: #7f1d1d; color: #ffffff; box-shadow: 0 10px 25px rgba(127, 29, 29, 0.25); }
.btn-delete-bulk { height: 36px; padding: 0 16px; border-radius: 9px; border: none; background-color: #ef4444; color: #ffffff; font-size: 13px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
.btn-delete-bulk:hover:not(:disabled) { background-color: #dc2626; }
</style>