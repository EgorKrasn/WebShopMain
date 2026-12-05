<script setup>
import { computed, watchEffect } from 'vue'
import {
  ChevronDown, ChevronUp, Trash2, FileSpreadsheet
} from 'lucide-vue-next'
import { exportAdminOrderToExcel } from '../../utils/excelExport.js'
import {
  ORDER_STATUS_LIST,
  getOrderStatusMeta,
  normalizeOrderStatus,
} from '../../utils/orderStatuses.js'

const props = defineProps({
  order: { type: Object, required: true },
  draft: { type: Object, default: null },
  isCollapsed: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle', 'save', 'delete', 'export'])

// Синхронизируем legacy-статус в draft, чтобы select всегда отображал актуальный пункт
watchEffect(() => {
  if (props.draft && props.draft.status === 'europost_pending') {
    props.draft.status = normalizeOrderStatus(props.draft.status)
  }
})

const formatPrice = (value) => {
  return Number(value || 0).toFixed(2).replace('.', ',')
}

const handleExport = () => {
  exportAdminOrderToExcel(props.order)
  emit('export')
}

const statusMeta = computed(() => getOrderStatusMeta(props.order.status))
</script>

<template>
  <article class="order-admin-card">
    <!-- Шапка -->
    <div class="order-admin-head" @click="emit('toggle')">
      <div class="head-left">
        <strong class="order-num">Заказ №{{ order.number }}</strong>
        <span class="order-date">от {{ order.createdAt }}</span>
        <span class="role-badge" :class="order.role">
          {{ order.role === 'wholesale' ? `🏢 Опт (${order.companyName || 'УНП ' + order.unp})` : '🛍️ Розница' }}
        </span>

        <!-- Бейдж текущего статуса (в активных и в архиве) -->
        <span
          class="status-badge"
          :style="{ backgroundColor: statusMeta.bg, color: statusMeta.color }"
        >
          <component :is="statusMeta.icon" :size="12" />
          <span>{{ statusMeta.label }}</span>
        </span>
      </div>

      <div class="head-right" @click.stop>
        <button type="button" class="btn-excel" title="Скачать в Excel" @click="handleExport">
          <FileSpreadsheet :size="14" /> <span>Excel</span>
        </button>
        <div class="order-sum">{{ formatPrice(order.products_total_byn) }} BYN</div>
        <button type="button" class="btn-toggle" @click="emit('toggle')">
          <ChevronDown v-if="isCollapsed" :size="16" />
          <ChevronUp v-else :size="16" />
        </button>
      </div>
    </div>

    <!-- Контент -->
    <template v-if="!isCollapsed">
      <div class="order-client-info">
        <div><strong>Получатель:</strong> {{ order.recipient.full_name }} • {{ order.recipient.phone }}</div>
        <div>
          <strong>Доставка:</strong>
          <template v-if="order.delivery.method === 'europost'">
            Европочта (г. {{ order.delivery.city }}, {{ order.delivery.office }})
          </template>
          <template v-else-if="order.delivery.method === 'manager'">
            Опт (обсуждается с менеджером)
          </template>
          <template v-else>Самовывоз (ЭКСПОБЕЛ, пав. 218/219)</template>
        </div>
        <div v-if="order.trackCode"><strong>Трек-код:</strong> {{ order.trackCode }}</div>
        <div v-if="order.comment"><strong>Комментарий:</strong> {{ order.comment }}</div>
      </div>

      <ul class="order-items-mini">
        <li v-for="item in order.items" :key="item.product_id">
          [{{ item.sku }}] {{ item.name }} — <strong>{{ item.quantity }} шт.</strong> × {{ formatPrice(item.unit_price) }} BYN
        </li>
      </ul>

      <!-- Панель управления -->
      <div v-if="draft" class="order-controls">
        <div class="control-group">
          <label>Изменить статус:</label>
          <select v-model="draft.status" class="admin-select">
            <option
              v-for="st in ORDER_STATUS_LIST"
              :key="st.value"
              :value="st.value"
            >
              {{ st.label }}{{ st.isArchive ? ' (в архив)' : '' }}
            </option>
          </select>
        </div>

        <div v-if="order.status !== 'cancelled'" class="control-group">
          <label>Трек-код доставки:</label>
          <input v-model="draft.trackCode" type="text" class="admin-input" placeholder="BY123456789" />
        </div>

        <button type="button" class="btn-save-order" @click="emit('save')">Сохранить</button>

        <button type="button" class="btn-del" title="Удалить заказ" @click="emit('delete')">
          <Trash2 :size="16" />
        </button>
      </div>
    </template>
  </article>
</template>


<style scoped>
.order-admin-card {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
}

.order-admin-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 12px;
  cursor: pointer;
}

.head-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.order-num { font-size: 16px; font-weight: 800; color: #0f172a; }
.order-date { font-size: 13px; color: #64748b; }

.role-badge {
  font-size: 12px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 8px;
}
.role-badge.wholesale { background-color: #e0f2fe; color: #0284c7; }
.role-badge.retail { background-color: #f1f5f9; color: #475569; }

.status-badge {
  font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px;
  display: inline-flex; align-items: center; gap: 5px;
}


.head-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-excel {
  display: inline-flex; align-items: center; gap: 6px;
  background-color: #f0fdf4; color: #16a34a; border: 1px solid #86efac;
  padding: 4px 10px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer;
}
.btn-excel:hover { background-color: #16a34a; color: #fff; }

.order-sum { font-size: 18px; font-weight: 800; color: #0f172a; }

.btn-toggle {
  background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 8px;
  width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.btn-toggle:hover { background: #e2e8f0; }

.order-client-info { font-size: 13.5px; color: #334155; display: flex; flex-direction: column; gap: 6px; }

.order-items-mini {
  list-style: none; padding: 12px 14px; background-color: #f8fafc;
  border-radius: 10px; font-size: 13px; display: flex; flex-direction: column; gap: 6px;
}

.order-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px dashed #e2e8f0;
}

.control-group { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 180px; }
.control-group label { font-size: 12px; font-weight: 700; color: #64748b; }

.admin-select, .admin-input {
  height: 38px; padding: 0 10px; border-radius: 9px;
  border: 1.5px solid #cbd5e1; font-size: 13px; width: 100%; box-sizing: border-box;
}

.btn-save-order {
  height: 38px; padding: 0 18px; border-radius: 9px; border: none;
  background-color: #0f172a; color: #A3D2F9; font-size: 13px; font-weight: 700; cursor: pointer;
}
.btn-save-order:hover { background-color: #1e293b; }

.btn-del {
  height: 38px; width: 38px; border-radius: 9px;
  border: 1.5px solid #fca5a5; background-color: #fef2f2; color: #dc2626;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.btn-del:hover { background-color: #dc2626; color: #fff; }

@media (max-width: 600px) {
  .order-admin-head { flex-direction: column; align-items: flex-start; }
  .head-right { width: 100%; justify-content: space-between; }
  .order-controls { flex-direction: column; align-items: stretch; }
}
</style>