<script setup>
import { ref } from 'vue'
import { RefreshCw, PlusCircle } from 'lucide-vue-next'
import AdminBulkUpdatePanel from './bulk/AdminBulkUpdatePanel.vue'
import AdminBulkCreatePanel from './bulk/AdminBulkCreatePanel.vue'
import './admin.css'

const props = defineProps({
  products: { type: Array, default: () => [] },
  categories: { type: Array, default: () => [] }
})

const emit = defineEmits(['updated', 'toast', 'error'])

const mode = ref('update')
</script>

<template>
  <div class="tab-content">
    <div class="bulk-mode-switcher">
      <button type="button" class="bulk-mode-btn" :class="{ active: mode === 'update' }" @click="mode = 'update'">
        <RefreshCw :size="17" /><span>1. Обновление цен и остатков</span>
      </button>
      <button type="button" class="bulk-mode-btn" :class="{ active: mode === 'create' }" @click="mode = 'create'">
        <PlusCircle :size="17" /><span>2. Добавление новых карточек</span>
      </button>
    </div>

    <AdminBulkUpdatePanel
      v-if="mode === 'update'"
      :products="products"
      @updated="emit('updated')"
      @toast="emit('toast', $event)"
      @error="emit('error', $event)"
    />
    
    <AdminBulkCreatePanel
      v-else
      :products="products"
      :categories="categories"
      @updated="emit('updated')"
      @toast="emit('toast', $event)"
      @error="emit('error', $event)"
    />
  </div>
</template>

<style scoped>
.bulk-mode-switcher { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 18px; }
.bulk-mode-btn { height: 48px; padding: 0 16px; border-radius: 14px; border: 1.5px solid #cbd5e1; background-color: #ffffff; color: #334155; font-size: 14px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.16s ease; }
.bulk-mode-btn:hover { border-color: #0f172a; }
.bulk-mode-btn.active { background-color: #0f172a; border-color: #0f172a; color: #A3D2F9; }
@media (max-width: 820px) { .bulk-mode-switcher { grid-template-columns: 1fr; } }
</style>