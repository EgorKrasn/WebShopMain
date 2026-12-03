<script setup>
import { computed } from 'vue'
import {
  LayoutGrid,
  Clock,
  Package,
  Truck,
  Store,
  Building2,
  ShoppingBag,
  X,
  ChevronsDownUp,
  ChevronsUpDown,
} from 'lucide-vue-next'
import { useAdminOrdersFilter } from '../../composables/useAdminOrdersFilter.js'
import AdminOrderCard from './AdminOrderCard.vue'
import './admin.css'

const props = defineProps({
  orders: { type: Array, default: () => [] },
  orderDrafts: { type: Object, default: () => ({}) },
  hasMore: { type: Boolean, default: false },
  isLoadingMore: { type: Boolean, default: false },
})

const emit = defineEmits(['save-order', 'delete-order', 'load-more'])

const {
  selectedOrderStatus,
  selectedOrderRole,
  orderSearchQuery,
  isOrderCollapsed,
  toggleOrderCollapse,
  orderCountsByStatus,
  filteredAdminOrders,
  allFilteredCollapsed,
  collapseAllOrders,
  expandAllOrders,
  resetOrderFilters,
} = useAdminOrdersFilter(computed(() => props.orders))

const orderStatusFilters = [
  { value: 'all', label: 'Все активные', icon: LayoutGrid },
  { value: 'processing', label: 'В обработке', icon: Clock },
  { value: 'europost_pending', label: 'Уточняется Европочта', icon: Package },
  { value: 'shipped', label: 'Отправлено', icon: Truck },
  { value: 'ready_pickup', label: 'Готово к самовывозу', icon: Store },
]

// Проброс событий из карточки
const handleSaveOrder = (orderId) => {
  emit('save-order', orderId)
}

const handleDeleteOrder = (order) => {
  emit('delete-order', { order, fromArchive: false })
}
</script>

<template>
  <div class="tab-content">
    <div v-if="orders.length === 0" class="empty-box">
      Оформленных заказов пока нет.
    </div>

    <template v-else>
      <div class="order-top-filters">
        <div class="order-search-wrap">
          <input
            v-model="orderSearchQuery"
            type="text"
            class="admin-search-input"
            placeholder="Поиск по № заказа (СТ-0001), фамилии, телефону, компании или УНП..."
          />
          <button
            v-if="orderSearchQuery"
            type="button"
            class="btn-clear-order-search"
            title="Очистить поиск"
            @click="orderSearchQuery = ''"
          >
            <X :size="14" />
          </button>
        </div>

        <div class="role-segment-group">
          <button
            type="button"
            class="role-seg-btn"
            :class="{ active: selectedOrderRole === 'all' }"
            @click="selectedOrderRole = 'all'"
          >
            Все клиенты
          </button>
          <button
            type="button"
            class="role-seg-btn"
            :class="{ active: selectedOrderRole === 'wholesale' }"
            @click="selectedOrderRole = 'wholesale'"
          >
            <Building2 :size="14" /> Опт (Юрлица)
          </button>
          <button
            type="button"
            class="role-seg-btn"
            :class="{ active: selectedOrderRole === 'retail' }"
            @click="selectedOrderRole = 'retail'"
          >
            <ShoppingBag :size="14" /> Розница
          </button>
        </div>
      </div>

      <div class="order-filters-bar" style="justify-content: space-between">
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
          <button
            v-for="filter in orderStatusFilters"
            :key="filter.value"
            type="button"
            class="filter-pill-btn"
            :class="{ active: selectedOrderStatus === filter.value }"
            @click="selectedOrderStatus = filter.value"
          >
            <component :is="filter.icon" :size="14" />
            <span>{{ filter.label }}</span>
            <span class="filter-pill-count">{{
              orderCountsByStatus[filter.value] || 0
            }}</span>
          </button>
        </div>

        <div v-if="filteredAdminOrders.length > 0" style="display: flex; gap: 6px">
          <button
            v-if="!allFilteredCollapsed"
            type="button"
            class="filter-pill-btn"
            @click="collapseAllOrders"
            title="Свернуть все карточки заказов"
          >
            <ChevronsDownUp :size="14" />
            <span>Свернуть все</span>
          </button>
          <button
            v-else
            type="button"
            class="filter-pill-btn"
            @click="expandAllOrders"
            title="Развернуть все карточки заказов"
          >
            <ChevronsUpDown :size="14" />
            <span>Развернуть все</span>
          </button>
        </div>
      </div>

      <div v-if="filteredAdminOrders.length === 0" class="empty-box">
        <p>По выбранным параметрам заказов не найдено.</p>
        <button type="button" class="btn-reset-orders" @click="resetOrderFilters">
          Сбросить фильтры
        </button>
      </div>

      <div v-else class="orders-admin-list">
        <AdminOrderCard
          v-for="order in filteredAdminOrders"
          :key="order.id"
          :order="order"
          :draft="orderDrafts[order.id]"
          :is-collapsed="isOrderCollapsed(order.id)"
          @toggle="toggleOrderCollapse(order.id)"
          @save="handleSaveOrder(order.id)"
          @delete="handleDeleteOrder(order)"
        />
      </div>

      <div v-if="hasMore" style="text-align: center; margin-top: 16px">
        <button
          type="button"
          class="btn-save-order"
          :disabled="isLoadingMore"
          @click="emit('load-more')"
        >
          {{ isLoadingMore ? 'Загрузка...' : 'Загрузить ещё заказы' }}
        </button>
      </div>
    </template>
  </div>
</template>