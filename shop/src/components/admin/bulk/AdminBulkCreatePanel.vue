<script setup>
import { computed } from 'vue'
import { FileSpreadsheet, Upload, PlusCircle } from 'lucide-vue-next'
import { useAdminBulkCreate } from '../../../composables/useAdminBulkCreate.js'

const props = defineProps({
  products: { type: Array, default: () => [] },
  categories: { type: Array, default: () => [] },
})
const emit = defineEmits(['updated', 'toast', 'error'])

const {
  createFileInput, createFileName, parsedCreateRows, isApplyingCreate, createAsHidden,
  downloadCreateTemplate, handleCreateFileChange, validCreateRows, invalidCreateRows, executeBulkCreate
} = useAdminBulkCreate(computed(() => props.products), computed(() => props.categories), emit)
</script>

<template>
  <div class="bulk-panel">
    <div class="bulk-steps-grid">
      <article class="bulk-step-card">
        <div class="step-badge">Шаг 1</div>
        <h2 class="bulk-card-title">Скачайте шаблон для новых товаров</h2>
        <p class="bulk-card-desc">В файле есть пример заполнения и лист «Справочник категорий».</p>
        <button type="button" class="btn-bulk-secondary" @click="downloadCreateTemplate">
          <FileSpreadsheet :size="17" /><span>Скачать шаблон (.xlsx)</span>
        </button>
      </article>

      <article class="bulk-step-card">
        <div class="step-badge">Шаг 2</div>
        <h2 class="bulk-card-title">Загрузите заполненный файл</h2>
        <p class="bulk-card-desc">Система проверит уникальность артикулов и наличие категорий.</p>
        <input ref="createFileInput" type="file" accept=".xlsx,.xls" hidden @change="handleCreateFileChange" />
        <button type="button" class="btn-bulk-primary" @click="createFileInput?.click()">
          <Upload :size="17" /><span>{{ createFileName ? `Файл: ${createFileName}` : 'Загрузить Excel (.xlsx)' }}</span>
        </button>
      </article>
    </div>

    <div v-if="parsedCreateRows.length > 0" class="bulk-preview-box">
      <div class="preview-header">
        <div>
          <h3>Проверка новых карточек</h3>
          <p>Готово: <strong>{{ validCreateRows.length }}</strong> шт. <span v-if="invalidCreateRows.length" class="text-danger">• С ошибками: <strong>{{ invalidCreateRows.length }}</strong></span></p>
        </div>
        <div class="preview-actions">
          <button type="button" class="btn-clear-preview" @click="parsedCreateRows = []; createFileName = ''">Сбросить</button>
          <button type="button" class="btn-apply-bulk" :disabled="validCreateRows.length === 0 || isApplyingCreate" @click="executeBulkCreate">
            <PlusCircle :size="17" /><span>{{ isApplyingCreate ? 'Создание...' : `Добавить (${validCreateRows.length})` }}</span>
          </button>
        </div>
      </div>
      <div class="preview-table-wrap">
        <table class="preview-table">
          <thead>
            <tr><th>Статус</th><th>Артикул</th><th>Наименование</th><th>Розница / Опт</th></tr>
          </thead>
          <tbody>
            <tr v-for="(row, idx) in parsedCreateRows" :key="idx" :class="{ 'row-invalid': !row.isValid }">
              <td><span v-if="row.isValid" class="badge-ok">ОК</span><span v-else class="badge-err">{{ row.errorReason }}</span></td>
              <td><strong>{{ row.sku || '—' }}</strong></td>
              <td>{{ row.name || '—' }}</td>
              <td>{{ row.retailPrice.toFixed(2) }} / {{ row.wholesalePrice.toFixed(2) }} BYN</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Стили .bulk-steps-grid, .bulk-step-card, .bulk-preview-box и т.д. идентичны предыдущему файлу,
   их можно просто продублировать сюда или вынести в admin.css.
   Для скорости я оставлю их в admin.css (они общие). */
</style>