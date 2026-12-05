<script setup>
import { ref, computed } from 'vue'
import { X } from 'lucide-vue-next'
import AdminOrderCard from './AdminOrderCard.vue'
import './admin.css'

const props = defineProps({
  orders: { type: Array, default: () => [] },
  orderDrafts: { type: Object, default: () => ({}) },
  hasMore: { type: Boolean, default: false },
  isLoadingMore: { type: Boolean, default: false }
})

const emit = defineEmits(['save-order', 'delete-order', 'load-more'])

const archiveSearchQuery = ref('')
const archiveStatusFilter = ref('all')
const collapsedOrderIds = ref(new Set())

const isOrderCollapsed = (id) => collapsedOrderIds.value.has(id)
const toggleOrderCollapse = (id) => {
  const next = new Set(collapsedOrderIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  collapsedOrderIds.value = next
}

const filteredArchiveOrders = computed(() => {
  const q = archiveSearchQuery.value.trim().toLowerCase()
  return props.orders.filter((order) => {
    const matchesStatus =
      archiveStatusFilter.value === 'all' || order.status === archiveStatusFilter.value
    if (!matchesStatus) return false
    if (!q) return true

    return (
      (order.number || '').toLowerCase().includes(q) ||
      (order.recipient?.full_name || '').toLowerCase().includes(q) ||
      (order.recipient?.phone || '').toLowerCase().includes(q) ||
      (order.companyName || '').toLowerCase().includes(q) ||
      (order.unp || '').toLowerCase().includes(q)
    )
  })
})

const handleDeleteArchiveOrder = (order) => {
  emit('delete-order', { order, fromArchive: true })
}
</script>

<template>
  <div class="tab-content">
    <div class="order-top-filters">
      <div class="order-search-wrap">
        <input
          v-model="archiveSearchQuery"
          type="text"
          class="admin-search-input"
          placeholder="Поиск в архиве по № заказа, ФИО, телефону, компании или УНП..."
        />
        <button v-if="archiveSearchQuery" type="button" class="btn-clear-order-search" @click="archiveSearchQuery = ''">
          <X :size="14" />
        </button>
      </div>

      <div class="role-segment-group">
        <button type="button" class="role-seg-btn" :class="{ active: archiveStatusFilter === 'all' }" @click="archiveStatusFilter = 'all'">
          Весь архив ({{ orders.length }})
        </button>
        <button type="button" class="role-seg-btn" :class="{ active: archiveStatusFilter === 'completed' }" @click="archiveStatusFilter = 'completed'">
          Выполненные
        </button>
        <button type="button" class="role-seg-btn" :class="{ active: archiveStatusFilter === 'cancelled' }" @click="archiveStatusFilter = 'cancelled'">
          Отменённые
        </button>
      </div>
    </div>

    <div v-if="filteredArchiveOrders.length === 0" class="empty-box">
      В архиве пока нет заявок по выбранным условиям.
    </div>

    <div v-else class="orders-admin-list">
      <AdminOrderCard
        v-for="order in filteredArchiveOrders"
        :key="order.id"
        :order="order"
        :draft="orderDrafts[order.id]"
        :is-collapsed="isOrderCollapsed(order.id)"
        @toggle="toggleOrderCollapse(order.id)"
        @save="emit('save-order', order.id)"
        @delete="handleDeleteArchiveOrder(order)"
      />
    </div>

    <div v-if="hasMore" style="text-align: center; margin-top: 16px;">
      <button type="button" class="btn-save-order" :disabled="isLoadingMore" @click="emit('load-more')">
        {{ isLoadingMore ? 'Загрузка...' : 'Загрузить ещё из архива' }}
      </button>
    </div>
  </div>
</template>