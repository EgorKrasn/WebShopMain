<script setup>
import { reactive, watch } from 'vue'
import CategoryIcon, { CATEGORY_ICON_OPTIONS } from '../CategoryIcon.vue'
import { useBackdropClose } from '../../composables/useBackdropClose.js'
import { api } from '../../services/api.js'

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  category: { type: Object, default: null }, 
  totalCategories: { type: Number, default: 0 }
})

const emit = defineEmits(['close', 'saved', 'toast', 'error'])
const backdrop = useBackdropClose(() => emit('close'))

const categoryForm = reactive({
  name: '', icon: 'watch', sortOrder: 0, subcategories: ['']
})

watch(
  () => props.isOpen,
  (opened) => {
    if (!opened) return
    if (props.category) {
      Object.assign(categoryForm, {
        name: props.category.name,
        icon: props.category.icon || 'watch',
        sortOrder: props.category.sortOrder || 0,
        subcategories: Array.isArray(props.category.subcategories) && props.category.subcategories.length > 0
          ? [...props.category.subcategories] : ['']
      })
    } else {
      Object.assign(categoryForm, {
        name: '', icon: 'watch', sortOrder: props.totalCategories + 1, subcategories: ['']
      })
    }
  },
  { immediate: true }
)

const addSubcategoryRow = () => categoryForm.subcategories.push('')
const removeSubcategoryRow = (idx) => categoryForm.subcategories.splice(idx, 1)

const submitForm = async () => {
  emit('error', '')
  const payload = {
    name: categoryForm.name.trim(),
    icon: categoryForm.icon,
    sortOrder: Number(categoryForm.sortOrder),
    subcategories: categoryForm.subcategories.filter((s) => s.trim())
  }
  
  try {
    if (props.category?.id) {
      await api.adminUpdateCategory(props.category.id, payload)
      emit('toast', 'Категория обновлена')
    } else {
      await api.adminCreateCategory(payload)
      emit('toast', 'Категория создана')
    }
    emit('saved')
    emit('close')
  } catch (err) {
    emit('error', err.message || 'Ошибка сохранения категории')
  }
}
</script>

<template>
  <div v-if="isOpen" class="modal-overlay" @mousedown.self="backdrop.onBackdropMouseDown" @mouseup.self="backdrop.onBackdropMouseUp">
    <form class="product-editor-modal" @submit.prevent="submitForm">
      <div class="editor-head">
        <h3>{{ category?.id ? 'Редактирование категории' : 'Новая категория' }}</h3>
        <button type="button" class="close-editor" @click="emit('close')">✕</button>
      </div>

      <div class="editor-body">
        <div class="form-grid-2">
          <div class="f-group">
            <label>Название раздела *</label>
            <input v-model="categoryForm.name" type="text" required placeholder="Например: Настенные часы" />
          </div>
          <div class="f-group">
            <label>Порядок в меню</label>
            <input v-model.number="categoryForm.sortOrder" type="number" />
          </div>
        </div>

        <div class="f-group">
          <label>Иконка раздела</label>
          <div class="icon-picker-grid">
            <button
              v-for="opt in CATEGORY_ICON_OPTIONS"
              :key="opt.key"
              type="button"
              class="icon-pick-btn"
              :class="{ active: categoryForm.icon === opt.key }"
              @click="categoryForm.icon = opt.key"
            >
              <CategoryIcon :icon="opt.key" :size="18" />
              <span>{{ opt.label }}</span>
            </button>
          </div>
        </div>

        <div class="attrs-editor">
          <div class="attrs-head">
            <label>Подкатегории:</label>
            <button type="button" class="btn-add-attr" @click="addSubcategoryRow">+ Добавить пункт</button>
          </div>
          <div v-for="(sub, idx) in categoryForm.subcategories" :key="idx" class="attr-row">
            <input v-model="categoryForm.subcategories[idx]" type="text" placeholder="Название подкатегории..." />
            <button type="button" class="btn-del-attr" @click="removeSubcategoryRow(idx)">✕</button>
          </div>
        </div>
      </div>

      <div class="editor-foot">
        <button type="button" class="btn-cancel" @click="emit('close')">Отмена</button>
        <button type="submit" class="btn-submit-prod">Сохранить</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.icon-picker-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.icon-pick-btn { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 5px; padding: 8px 4px; min-height: 58px; border-radius: 10px; border: 1.5px solid #cbd5e1; background-color: #ffffff; color: #334155; font-size: 11px; font-weight: 700; line-height: 1.15; cursor: pointer; transition: all 0.15s ease; }
.icon-pick-btn:hover { border-color: #0f172a; }
.icon-pick-btn.active { background-color: #0f172a; border-color: #0f172a; color: #A3D2F9; }

.attrs-editor {
  width: 100%;
  box-sizing: border-box;
  background-color: #f8fafc;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.attrs-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.attrs-head label { font-size: 13px; font-weight: 700; color: #334155; }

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

.attr-row {
  display: grid;
  grid-template-columns: 1fr 34px;
  gap: 8px;
  align-items: center;
}

.attr-row input {
  width: 100%;
  height: 36px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 13px;
  box-sizing: border-box;
}

.btn-del-attr {
  border: none;
  background-color: #fee2e2;
  color: #b91c1c;
  border-radius: 8px;
  cursor: pointer;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}
</style>