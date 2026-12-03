<script setup>
import { ref } from 'vue'
import { Pencil, Trash2 } from 'lucide-vue-next'
import CategoryIcon from '../CategoryIcon.vue'
import AdminCategoryModal from './AdminCategoryModal.vue'
import { api } from '../../services/api.js'
import './admin.css'

const props = defineProps({
  categories: { type: Array, default: () => [] }
})
const emit = defineEmits(['updated', 'toast', 'error'])

const isModalOpen = ref(false)
const editingCategory = ref(null)

const openCreateModal = () => {
  editingCategory.value = null
  isModalOpen.value = true
}

const openEditModal = (cat) => {
  editingCategory.value = cat
  isModalOpen.value = true
}

const deleteCategoryItem = async (cat) => {
  if (!confirm(`Удалить категорию «${cat.name}»?`)) return
  emit('error', '')
  try {
    await api.adminDeleteCategory(cat.id)
    emit('updated')
    emit('toast', 'Категория удалена')
  } catch (err) {
    emit('error', err.message || 'Ошибка удаления категории')
  }
}
</script>

<template>
  <div class="tab-content">
    <div class="products-toolbar">
      <div style="font-size: 14px; color: #334155; font-weight: 600;">
        Управление разделами бокового меню каталога
      </div>
      <button type="button" class="btn-add-product" @click="openCreateModal">
        + Добавить категорию
      </button>
    </div>

    <div class="cards-grid">
      <article v-for="cat in categories" :key="cat.id" class="admin-card">
        <div class="card-header">
          <div>
            <strong class="company-title" style="display: inline-flex; align-items: center; gap: 8px;">
              <CategoryIcon :icon="cat.icon" :size="18" />
              <span>{{ cat.name }}</span>
            </strong>
            <span class="unp-tag">Порядок: {{ cat.sortOrder }}</span>
          </div>

          <div class="row-actions">
            <button type="button" class="btn-icon edit" title="Редактировать" @click="openEditModal(cat)">
              <Pencil :size="15" />
            </button>
            <button type="button" class="btn-icon del" title="Удалить" @click="deleteCategoryItem(cat)">
              <Trash2 :size="15" />
            </button>
          </div>
        </div>

        <div class="card-details">
          <strong>Подкатегории ({{ cat.subcategories?.length || 0 }}):</strong>
          <div v-if="cat.subcategories?.length" style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px;">
            <span v-for="sub in cat.subcategories" :key="sub" style="background: #f1f5f9; padding: 3px 8px; border-radius: 6px; font-size: 12px;">
              {{ sub }}
            </span>
          </div>
          <span v-else class="sub-text">Подкатегории не заданы</span>
        </div>
      </article>
    </div>

    <AdminCategoryModal
      :is-open="isModalOpen"
      :category="editingCategory"
      :total-categories="categories.length"
      @close="isModalOpen = false"
      @saved="emit('updated')"
      @toast="emit('toast', $event)"
      @error="emit('error', $event)"
    />
  </div>
</template>