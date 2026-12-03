<script setup>
import {
  ChevronDown,
  ChevronUp,
  Building2,
  ShoppingBag,
  Trash2,
  FileSpreadsheet,
} from 'lucide-vue-next'
import { exportAdminOrderToExcel } from '../../utils/excelExport.js'

const props = defineProps({
  order: { type: Object, required: true },
  draft: { type: Object, default: null }, // orderDrafts[order.id]
  isCollapsed: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle', 'save', 'delete', 'export'])

const formatPrice = (value) => {
  return Number(value || 0).toFixed(2).replace('.', ',')
}

const handleExport = () => {
  exportAdminOrderToExcel(props.order)
  emit('export')
}
</script>

<template>
  <article class="order-admin-card">
    <!-- Шапка карточки -->
    <div
      class="order-admin-head"
      style="cursor: pointer; user-select: none"
      @click="emit('toggle')"
    >
      <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap">
        <strong class="order-num">Заказ №{{ order.number }}</strong>
        <span class="order-date">от {{ order.createdAt }}</span>
        <span class="role-badge" :class="order.role">
          {{
            order.role === 'wholesale'
              ? `🏢 Опт (${order.companyName || 'УНП ' + order.unp})`
              : '🛍️ Розница'
          }}
        </span>
        <span v-if="isCollapsed" class="order-date">
          • {{ order.recipient.full_name }} ({{ order.items.length }} поз.)
        </span>
      </div>

      <div style="display: flex; align-items: center; gap: 10px" @click.stop>
        <button
          type="button"
          class="filter-pill-btn"
          style="padding: 4px 10px; font-size: 12px"
          title="Скачать заявку в Excel (.xlsx)"
          @click="handleExport"
        >
          <FileSpreadsheet :size="14" />
          <span>Excel</span>
        </button>
        <div class="order-sum">{{ formatPrice(order.products_total_byn) }} BYN</div>
        <button
          type="button"
          class="btn-icon"
          :title="isCollapsed ? 'Развернуть' : 'Свернуть'"
          @click="emit('toggle')"
        >
          <ChevronDown v-if="isCollapsed" :size="16" />
          <ChevronUp v-else :size="16" />
        </button>
      </div>
    </div>

    <!-- Развернутое содержимое -->
    <template v-if="!isCollapsed">
      <div class="order-client-info">
        <div>
          <strong>Получатель:</strong> {{ order.recipient.full_name }} •
          {{ order.recipient.phone }}
        </div>
        <div>
          <strong>Доставка:</strong>
          <template v-if="order.delivery.method === 'europost'">
            Европочта (г. {{ order.delivery.city }}, {{ order.delivery.office }})
          </template>
          <template v-else-if="order.delivery.method === 'manager'">
            Опт (обсуждается с менеджером)
          </template>
          <template v-else> Самовывоз (ЭКСПОБЕЛ, пав. 218/219) </template>
        </div>
        <div v-if="order.comment"><strong>Комментарий:</strong> {{ order.comment }}</div>
      </div>

      <ul class="order-items-mini">
        <li v-for="item in order.items" :key="item.product_id">
          [{{ item.sku }}] {{ item.name }} —
          <strong>{{ item.quantity }} шт.</strong> × {{ formatPrice(item.unit_price) }} BYN
        </li>
      </ul>

      <div v-if="draft" class="order-controls">
        <div class="control-group">
          <label>Статус заказа:</label>
          <select v-model="draft.status" class="admin-select">
            <option value="processing">В обработке</option>
            <option value="europost_pending">Уточняется доставка Европочтой</option>
            <option value="shipped">Отправлено Европочтой</option>
            <option value="ready_pickup">Готово к самовывозу (ЭКСПОБЕЛ)</option>
            <option value="completed">Выполнено (в архив)</option>
            <option value="cancelled">Отменён (возврат на склад)</option>
          </select>
        </div>

        <div class="control-group">
          <label>Трек-код Европочты:</label>
          <input
            v-model="draft.trackCode"
            type="text"
            class="admin-input"
            placeholder="Например: BY123456789"
          />
        </div>

        <button type="button" class="btn-save-order" @click="emit('save')">
          Сохранить
        </button>
        <button
          type="button"
          class="btn-icon del"
          title="Удалить заказ"
          @click="emit('delete')"
        >
          <Trash2 :size="15" />
        </button>
      </div>
    </template>
  </article>
</template>

<style scoped>
/* Стили, относящиеся строго к карточке заказа */
.order-admin-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.03);
}

.order-admin-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 10px;
}

.order-num {
  font-size: 15px;
  font-weight: 800;
  color: #0f172a;
}

.order-date {
  font-size: 12px;
  color: #64748b;
}

.role-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 6px;
}

.role-badge.wholesale {
  background-color: #e0f2fe;
  color: #0284c7;
}

.role-badge.retail {
  background-color: #f1f5f9;
  color: #475569;
}

.order-sum {
  font-size: 16px;
  font-weight: 800;
  color: #0f172a;
}

.order-client-info {
  font-size: 13px;
  color: #334155;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.order-items-mini {
  list-style: none;
  padding: 10px 12px;
  background-color: #f8fafc;
  border-radius: 10px;
  font-size: 13px;
  color: #475569;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.order-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px dashed #e2e8f0;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 200px;
}

.control-group label {
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
}

@media (max-width: 600px) {
  .order-admin-head {
    flex-direction: column;
    align-items: flex-start;
  }
  .order-controls {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>