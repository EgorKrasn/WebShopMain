<script setup>
import { Copy, ClipboardPaste, GripVertical } from 'lucide-vue-next'
import { useProductAttributes } from '../../../composables/useProductAttributes.js'
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: Array, required: true }
})
const emit = defineEmits(['update:modelValue', 'toast', 'error'])

// Создаем локальный ref, который синхронизируется с v-model
const attributesRef = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const {
  copiedAttributes, draggedAttrIndex, dragOverAttrIndex,
  addAttributeRow, removeAttributeRow,
  onAttrDragStart, onAttrDragOver, onAttrDrop, onAttrDragEnd,
  copyProductAttributes, pasteProductAttributes
} = useProductAttributes(attributesRef, emit)
</script>

<template>
  <div class="attrs-editor">
    <div class="attrs-head">
      <label>Характеристики в карточке:</label>
      <div class="attrs-head-actions">
        <button type="button" class="btn-attr-tool copy" @click="copyProductAttributes">
          <Copy :size="13" /><span>Копировать</span>
        </button>
        <button type="button" class="btn-attr-tool paste" :disabled="copiedAttributes.length === 0" @click="pasteProductAttributes">
          <ClipboardPaste :size="13" /><span>Вставить{{ copiedAttributes.length > 0 ? ` (${copiedAttributes.length})` : '' }}</span>
        </button>
        <button type="button" class="btn-add-attr" @click="addAttributeRow">+ Добавить поле</button>
      </div>
    </div>

    <div
      v-for="(attr, idx) in modelValue"
      :key="idx"
      class="attr-row attr-row-draggable"
      :class="{ 'is-dragging': draggedAttrIndex === idx, 'is-drag-over': dragOverAttrIndex === idx }"
      draggable="true"
      @dragstart="onAttrDragStart(idx, $event)"
      @dragover="onAttrDragOver(idx, $event)"
      @drop="onAttrDrop(idx, $event)"
      @dragend="onAttrDragEnd"
    >
      <span class="attr-drag-handle" title="Потяните, чтобы изменить порядок"><GripVertical :size="15" /></span>
      <input v-model="attr.label" type="text" placeholder="Название (напр. Водозащита)" />
      <input v-model="attr.value" type="text" placeholder="Значение (напр. 5 ATM)" />
      <button type="button" class="btn-del-attr" @click="removeAttributeRow(idx)">✕</button>
    </div>
  </div>
</template>

<style scoped>
/* Стили для attrs-editor, attr-row, drag-handle */
.attrs-editor { background-color: #f8fafc; padding: 12px; border-radius: 12px; border: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 8px; }
.attrs-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; }
.attrs-head-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.btn-attr-tool { height: 26px; padding: 0 9px; border-radius: 7px; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; transition: all 0.15s ease; }
.btn-attr-tool.copy { border: 1px solid #cbd5e1; background-color: #ffffff; color: #334155; }
.btn-attr-tool.copy:hover { border-color: #0f172a; background-color: #f1f5f9; }
.btn-attr-tool.paste { border: 1px solid #c4b5fd; background-color: #f5f3ff; color: #6d28d9; }
.btn-attr-tool.paste:hover:not(:disabled) { background-color: #7c3aed; border-color: #7c3aed; color: #ffffff; }
.btn-attr-tool:disabled { opacity: 0.45; cursor: not-allowed; }
.btn-add-attr { padding: 4px 10px; border-radius: 7px; border: 1px solid #0284c7; background-color: #e0f2fe; color: #0369a1; font-size: 11px; font-weight: 700; cursor: pointer; }
.attr-row { display: grid; grid-template-columns: 24px 1fr 1fr 32px !important; gap: 8px; align-items: center; border-radius: 8px; padding: 2px; transition: background-color 0.15s ease; }
.attr-row input { height: 34px; padding: 0 8px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 13px; width: 100%; }
.attr-row-draggable.is-dragging { opacity: 0.45; }
.attr-row-draggable.is-drag-over { background-color: #e0f2fe; outline: 1.5px dashed #0284c7; }
.attr-drag-handle { display: inline-flex; align-items: center; justify-content: center; color: #94a3b8; cursor: grab; }
.attr-drag-handle:active { cursor: grabbing; }
.btn-del-attr { border: none; background-color: #fee2e2; color: #b91c1c; border-radius: 8px; cursor: pointer; height: 32px; display: flex; align-items: center; justify-content: center; }
</style>