<script setup>
import { computed } from 'vue'
import { Copy, ClipboardPaste, GripVertical } from 'lucide-vue-next'
import { useProductAttributes } from '../../../composables/useProductAttributes.js'

const props = defineProps({
  modelValue: { type: Array, required: true }
})
const emit = defineEmits(['update:modelValue', 'toast', 'error'])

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
      class="attr-row"
      :class="{ 'is-dragging': draggedAttrIndex === idx, 'is-drag-over': dragOverAttrIndex === idx }"
      draggable="true"
      @dragstart="onAttrDragStart(idx, $event)"
      @dragover="onAttrDragOver(idx, $event)"
      @drop="onAttrDrop(idx, $event)"
      @dragend="onAttrDragEnd"
    >
      <span class="attr-drag-handle"><GripVertical :size="15" /></span>
      <input v-model="attr.label" type="text" placeholder="Название (напр. Механизм)" />
      <input v-model="attr.value" type="text" placeholder="Значение (напр. Кварцевый)" />
      <button type="button" class="btn-del-attr" @click="removeAttributeRow(idx)">✕</button>
    </div>
  </div>
</template>

<style scoped>
.attrs-editor {
  width: 100%;
  box-sizing: border-box;
  background-color: #f8fafc;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.attrs-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.attrs-head label {
  font-size: 13px;
  font-weight: 700;
  color: #334155;
}

.attrs-head-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.btn-attr-tool {
  height: 28px;
  padding: 0 10px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: all 0.15s ease;
}

.btn-attr-tool.copy { border: 1px solid #cbd5e1; background-color: #ffffff; color: #334155; }
.btn-attr-tool.copy:hover { border-color: #0f172a; background-color: #f1f5f9; }
.btn-attr-tool.paste { border: 1px solid #c4b5fd; background-color: #f5f3ff; color: #6d28d9; }
.btn-attr-tool.paste:hover:not(:disabled) { background-color: #7c3aed; border-color: #7c3aed; color: #ffffff; }
.btn-attr-tool:disabled { opacity: 0.45; cursor: not-allowed; }

.btn-add-attr {
  height: 28px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid #0284c7;
  background-color: #e0f2fe;
  color: #0369a1;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

/* === ПЕРЕВЕЛИ НА FLEXBOX === */
.attr-row {
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  padding: 2px 0;
}

/* Жестко фиксируем ширину ручки */
.attr-drag-handle {
  width: 20px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  cursor: grab;
}
.attr-drag-handle:active { cursor: grabbing; }

/* Инпуты занимают всё свободное пространство поровну */
.attr-row input {
  flex: 1;
  min-width: 0; 
  height: 36px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 13px;
  box-sizing: border-box;
  outline: none;
  transition: border-color 0.15s ease;
}

.attr-row input:focus {
  border-color: #0284c7;
}

/* Кнопка не сжимается */
.btn-del-attr {
  flex-shrink: 0;
  border: none;
  background-color: #fee2e2;
  color: #b91c1c;
  border-radius: 8px;
  cursor: pointer;
  height: 36px;
  width: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  transition: background-color 0.15s ease;
}

.btn-del-attr:hover {
  background-color: #dc2626;
  color: #ffffff;
}

.attr-row.is-dragging { opacity: 0.45; }
.attr-row.is-drag-over { background-color: #e0f2fe; outline: 1.5px dashed #0284c7; }
</style>