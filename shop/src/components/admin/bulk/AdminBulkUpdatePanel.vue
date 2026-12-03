<script setup>
import { computed } from 'vue'
import { Download, Upload, CheckCircle2 } from 'lucide-vue-next'
import { useAdminBulkUpdate } from '../../../composables/useAdminBulkUpdate.js'
import AdminBulkReplaceWarning from './AdminBulkReplaceWarning.vue'

const props = defineProps({
  products: { type: Array, default: () => [] },
})
const emit = defineEmits(['updated', 'toast', 'error'])

const {
  stockMode, updateFileInput, updateFileName, parsedUpdateRows, isApplyingUpdate,
  isReplaceConfirmOpen, previewSearchQuery, downloadUpdateTemplate, handleUpdateFileChange,
  validUpdateRows, missingUpdateRows, stockAffectedCount, zeroStockReplaceCount,
  filteredUpdatePreview, calcPreviewStock, triggerApplyUpdate, executeBulkUpdate
} = useAdminBulkUpdate(computed(() => props.products), emit)
</script>

<template>
  <div class="bulk-panel">
    <div class="bulk-steps-grid">
      <article class="bulk-step-card">
        <div class="step-badge">Шаг 1</div>
        <h2 class="bulk-card-title">Скачайте Excel-шаблон</h2>
        <p class="bulk-card-desc">В шаблон уже выгружены все ваши артикулы. Заполните только те ячейки, которые нужно изменить.</p>
        <button type="button" class="btn-bulk-secondary" @click="downloadUpdateTemplate">
          <Download :size="17" /><span>Скачать шаблон (.xlsx)</span>
        </button>
      </article>

      <article class="bulk-step-card">
        <div class="step-badge">Шаг 2</div>
        <h2 class="bulk-card-title">Выберите правило остатков и загрузите файл</h2>
        <div class="stock-mode-options">
          <label class="stock-radio-card" :class="{ selected: stockMode === 'add' }">
            <input v-model="stockMode" type="radio" value="add" />
            <div><strong>Прибавить к остаткам</strong><span>Например: было 10, в файле 5 → станет 15.</span></div>
          </label>
          <label class="stock-radio-card danger" :class="{ selected: stockMode === 'replace' }">
            <input v-model="stockMode" type="radio" value="replace" />
            <div><strong>Полностью заменить остатки</strong><span>Перезапишет текущее количество точным числом из таблицы.</span></div>
          </label>
        </div>
        <input ref="updateFileInput" type="file" accept=".xlsx,.xls" hidden @change="handleUpdateFileChange" />
        <button type="button" class="btn-bulk-primary" @click="updateFileInput?.click()">
          <Upload :size="17" /><span>{{ updateFileName ? `Файл: ${updateFileName}` : 'Загрузить Excel (.xlsx)' }}</span>
        </button>
      </article>
    </div>

    <div v-if="parsedUpdateRows.length > 0" class="bulk-preview-box">
      <div class="preview-header">
        <div>
          <h3>Предпросмотр изменений</h3>
          <p>Готово к обновлению: <strong>{{ validUpdateRows.length }}</strong> поз. <span v-if="missingUpdateRows.length" class="text-danger">• Не найдено: <strong>{{ missingUpdateRows.length }}</strong></span></p>
        </div>
        <div class="preview-actions">
          <button type="button" class="btn-clear-preview" @click="parsedUpdateRows = []; updateFileName = ''">Сбросить</button>
          <button type="button" class="btn-apply-bulk" :class="{ danger: stockMode === 'replace' && stockAffectedCount > 0 }" :disabled="validUpdateRows.length === 0 || isApplyingUpdate" @click="triggerApplyUpdate">
            <CheckCircle2 :size="17" /><span>{{ isApplyingUpdate ? 'Применение...' : `Применить (${validUpdateRows.length})` }}</span>
          </button>
        </div>
      </div>
      <div class="preview-table-wrap">
        <table class="preview-table">
          <thead>
            <tr><th>Артикул</th><th>Товар</th><th>Розница</th><th>Опт</th><th>Остаток</th></tr>
          </thead>
          <tbody>
            <tr v-for="(row, idx) in filteredUpdatePreview" :key="idx" :class="{ 'row-invalid': !row.found }">
              <td><strong>{{ row.sku }}</strong></td>
              <td>{{ row.name }}</td>
              <td><span v-if="row.retailPrice !== null" class="new-val">{{ row.retailPrice.toFixed(2) }}</span><span v-else class="muted-val">—</span></td>
              <td><span v-if="row.wholesalePrice !== null" class="new-val">{{ row.wholesalePrice.toFixed(2) }}</span><span v-else class="muted-val">—</span></td>
              <td><span v-if="row.stockValue !== null" class="new-val">{{ calcPreviewStock(row) }} шт.</span><span v-else class="muted-val">—</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <AdminBulkReplaceWarning
      v-if="isReplaceConfirmOpen"
      :stock-affected-count="stockAffectedCount"
      :zero-stock-replace-count="zeroStockReplaceCount"
      @close="isReplaceConfirmOpen = false"
      @confirm="executeBulkUpdate"
    />
  </div>
</template>

<style scoped>

.bulk-steps-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.bulk-step-card { background-color: #ffffff; border: 1.5px solid #e2e8f0; border-radius: 18px; padding: 22px; display: flex; flex-direction: column; gap: 12px; }
.step-badge { align-self: flex-start; background-color: #e0f2fe; color: #0369a1; font-size: 11.5px; font-weight: 800; padding: 3px 10px; border-radius: 999px; }
.bulk-card-title { font-size: 17px; font-weight: 800; color: #0f172a; }
.bulk-card-desc { font-size: 13.5px; color: #475569; line-height: 1.5; }
.stock-mode-options { display: flex; flex-direction: column; gap: 8px; }
.stock-radio-card { display: flex; align-items: flex-start; gap: 10px; padding: 11px 13px; border-radius: 12px; border: 1.5px solid #cbd5e1; background-color: #f8fafc; cursor: pointer; transition: all 0.15s ease; }
.stock-radio-card.selected { border-color: #0284c7; background-color: #f0f9ff; }
.stock-radio-card.danger.selected { border-color: #dc2626; background-color: #fef2f2; }
.btn-bulk-secondary, .btn-bulk-primary { margin-top: auto; height: 44px; padding: 0 18px; border-radius: 11px; font-size: 13.5px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
.btn-bulk-secondary { border: 1.5px solid #0284c7; background-color: #ffffff; color: #0284c7; }
.btn-bulk-primary { border: none; background-color: #0f172a; color: #A3D2F9; }
.bulk-preview-box { margin-top: 20px; background-color: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 18px; padding: 20px; }
.preview-header { display: flex; justify-content: space-between; margin-bottom: 14px; }
.preview-actions { display: flex; gap: 10px; }
.btn-apply-bulk { background-color: #16a34a; color: #fff; padding: 0 18px; border-radius: 10px; font-weight: 800; border: none; cursor: pointer; }
.btn-apply-bulk.danger { background-color: #dc2626; }
.preview-table-wrap { overflow-x: auto; max-height: 420px; border: 1px solid #e2e8f0; border-radius: 12px; }
.preview-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.preview-table th { position: sticky; top: 0; background-color: #f1f5f9; padding: 10px; text-align: left; }
.preview-table td { padding: 9px 12px; border-bottom: 1px solid #f1f5f9; }
.new-val { color: #15803d; font-weight: bold; }
.row-invalid { background-color: #fef2f2; }
</style>