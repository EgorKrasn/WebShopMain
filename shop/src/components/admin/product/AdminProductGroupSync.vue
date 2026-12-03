<script setup>
import { Layers } from 'lucide-vue-next'

defineProps({
  siblingCount: { type: Number, required: true },
  applyToGroup: { type: Boolean, required: true },
  groupSyncOptions: { type: Object, required: true }
})

const emit = defineEmits(['update:applyToGroup'])
</script>

<template>
  <div v-if="siblingCount > 0" class="group-sync-box">
    <label class="group-sync-main-check">
      <input
        type="checkbox"
        :checked="applyToGroup"
        @change="emit('update:applyToGroup', $event.target.checked)"
      />
      <Layers :size="16" color="#0284c7" />
      <span>Применить общие параметры ко всем цветам группы <strong>(ещё {{ siblingCount }} шт.)</strong></span>
    </label>

    <div v-if="applyToGroup" class="group-sync-options">
      <label class="sync-sub-check">
        <input v-model="groupSyncOptions.category" type="checkbox" />
        <span>Категория и подкатегория</span>
      </label>
      <label class="sync-sub-check">
        <input v-model="groupSyncOptions.specsAndAttrs" type="checkbox" />
        <span>Характеристики и описание</span>
      </label>
      <label class="sync-sub-check">
        <input v-model="groupSyncOptions.pricesAndPromo" type="checkbox" />
        <span>Цены, скидка и мин. опт</span>
      </label>
      <p class="group-sync-note">Артикул (SKU), название, цвет, фото и остаток у других расцветок останутся без изменений.</p>
    </div>
  </div>
</template>

<style scoped>
.group-sync-box { background-color: #f0f9ff; border: 1.5px solid #bae6fd; border-radius: 12px; padding: 12px 14px; display: flex; flex-direction: column; gap: 10px; }
.group-sync-main-check { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #0f172a; cursor: pointer; }
.group-sync-main-check input[type="checkbox"], .sync-sub-check input[type="checkbox"] { width: 16px; height: 16px; accent-color: #0284c7; cursor: pointer; }
.group-sync-options { padding-left: 24px; display: flex; flex-direction: column; gap: 6px; }
.sync-sub-check { display: inline-flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 600; color: #334155; cursor: pointer; }
.group-sync-note { font-size: 11.5px; color: #64748b; margin-top: 2px; }
</style>