<script setup>
import { Palette, X, Save, EyeOff, Eye, Pencil, Copy, Trash2 } from 'lucide-vue-next'
import { resolveImageUrl } from '../../services/api.js'

const props = defineProps({
  product: { type: Object, required: true },
  draft: { type: Object, default: null },
  activeGroupFilter: { type: String, default: '' },
  isSelectedForDelete: { type: Boolean, default: false },
  canBeBulkDeleted: { type: Boolean, default: false },
  isDirty: { type: Boolean, default: false },
  isTogglingVisibility: { type: Boolean, default: false },
})

const emit = defineEmits([
  'save-row',
  'toggle-visibility',
  'edit',
  'duplicate',
  'delete',
  'filter-group',
  'toggle-select',
])
</script>

<template>
  <tr :class="{ 'row-dirty': isDirty, 'row-hidden': product.isHidden }">
    <td style="text-align: center">
      <input
        type="checkbox"
        :checked="isSelectedForDelete"
        :disabled="!canBeBulkDeleted"
        :title="
          canBeBulkDeleted
            ? 'Выбрать для удаления'
            : 'Удаление доступно только если остаток = 0 и карточка скрыта'
        "
        @change="emit('toggle-select', product)"
      />
    </td>

    <td>
      <strong>{{ product.sku }}</strong>
      <div v-if="product.groupId" class="group-cell-box">
        <span class="sub-text">Группа: {{ product.groupId }}</span>
        <button
          v-if="activeGroupFilter !== product.groupId"
          type="button"
          class="btn-group-filter"
          title="Показать все расцветки этой модели"
          @click="emit('filter-group', product.groupId)"
        >
          Все цвета группы
        </button>
      </div>
    </td>

    <td>
      <div class="prod-cell">
        <img
          v-if="product.image"
          :src="resolveImageUrl(product.image)"
          loading="lazy"
          class="mini-thumb"
          alt=""
        />
        <div>
          <strong>{{ product.name }}</strong>
          <span v-if="product.isHidden" class="admin-hidden-tag">
            Скрыт с витрины
          </span>
          <span v-if="product.colorName" class="admin-color-tag">
            {{ product.colorName }}
          </span>
          <span v-if="product.discountPercent > 0 || product.promoLabel" class="admin-promo-tag">
            {{ product.promoLabel || `-${product.discountPercent}%` }}
          </span>
          <div class="sub-text">
            {{ product.category }}<template v-if="product.subcategory"> • {{ product.subcategory }}</template>
          </div>
        </div>
      </div>
    </td>

    <td>
      <input
        v-if="draft"
        v-model.number="draft.retailPrice"
        type="number"
        step="0.01"
        class="num-input"
      />
    </td>
    <td>
      <input
        v-if="draft"
        v-model.number="draft.wholesalePrice"
        type="number"
        step="0.01"
        class="num-input"
      />
    </td>
    <td>
      <input
        v-if="draft"
        v-model.number="draft.stock"
        type="number"
        min="0"
        class="num-input"
        :class="{ 'zero-stock': draft.stock <= 0 }"
      />
    </td>
    <td>
      <div class="row-actions">
        <button
          type="button"
          class="btn-icon save"
          title="Сохранить цену и остаток"
          @click="emit('save-row', product.id)"
        >
          <Save :size="15" />
        </button>
        <button
          type="button"
          class="btn-icon visibility"
          :class="{ 'is-hidden': product.isHidden }"
          :disabled="isTogglingVisibility"
          :title="product.isHidden ? 'Показать товар в каталоге' : 'Скрыть товар из каталога'"
          @click="emit('toggle-visibility', product)"
        >
          <EyeOff v-if="product.isHidden" :size="15" />
          <Eye v-else :size="15" />
        </button>
        <button
          type="button"
          class="btn-icon edit"
          title="Редактировать карточку и характеристики"
          @click="emit('edit', product)"
        >
          <Pencil :size="15" />
        </button>
        <button
          type="button"
          class="btn-icon copy"
          title="Дублировать карточку товара"
          @click="emit('duplicate', product)"
        >
          <Copy :size="15" />
        </button>
        <button
          type="button"
          class="btn-icon del"
          title="Удалить товар"
          @click="emit('delete', product)"
        >
          <Trash2 :size="15" />
        </button>
      </div>
    </td>
  </tr>
</template>

<style scoped>
/* Стили вынесены из AdminProductsTab.vue */
.row-dirty { background-color: #fffbeb; }
.row-hidden { background-color: #f8fafc; }
.row-hidden .prod-cell { opacity: 0.68; }
.admin-hidden-tag {
  display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 6px;
  background-color: #e2e8f0; border: 1px solid #cbd5e1; color: #334155; font-size: 11px; font-weight: 800;
}
.btn-icon.visibility { background-color: #f1f5f9; border-color: #cbd5e1; color: #334155; }
.btn-icon.visibility:hover { background-color: #0f172a; border-color: #0f172a; color: #ffffff; }
.btn-icon.visibility.is-hidden { background-color: #fef3c7; border-color: #f59e0b; color: #b45309; }
.btn-icon.visibility.is-hidden:hover { background-color: #d97706; border-color: #d97706; color: #ffffff; }
.group-cell-box { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; margin-top: 2px; }
.btn-group-filter {
  padding: 2px 7px; border-radius: 6px; border: 1px solid #bae6fd;
  background-color: #f0f9ff; color: #0284c7; font-size: 11px; font-weight: 700; cursor: pointer; transition: all 0.15s ease;
}
.btn-group-filter:hover { background-color: #0284c7; border-color: #0284c7; color: #ffffff; }
.prod-cell { display: flex; align-items: center; gap: 10px; }
.mini-thumb { width: 38px; height: 38px; object-fit: contain; border-radius: 8px; border: 1px solid #e2e8f0; flex-shrink: 0; }
.admin-color-tag { display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 6px; background-color: #e0f2fe; color: #0369a1; font-size: 11px; font-weight: 700; }
.admin-promo-tag { display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 6px; background-color: #fee2e2; color: #b91c1c; font-size: 11px; font-weight: 800; }
.num-input { width: 82px; height: 34px; padding: 0 8px; border-radius: 8px; border: 1.5px solid #cbd5e1; font-weight: 700; }
.num-input.zero-stock { border-color: #ef4444; background-color: #fef2f2; color: #b91c1c; }
</style>