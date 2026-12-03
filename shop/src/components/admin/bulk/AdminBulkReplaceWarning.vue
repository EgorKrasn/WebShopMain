<script setup>
import { AlertTriangle, X } from 'lucide-vue-next'

defineProps({
  stockAffectedCount: { type: Number, required: true },
  zeroStockReplaceCount: { type: Number, required: true }
})

const emit = defineEmits(['close', 'confirm'])
</script>

<template>
  <Teleport to="body">
    <div class="bulk-modal-backdrop" @click.self="emit('close')">
      <div class="bulk-warning-modal" role="dialog" aria-modal="true">
        <div class="warn-modal-head">
          <div class="warn-circle"><AlertTriangle :size="26" color="#dc2626" /></div>
          <button type="button" class="btn-close-warn" @click="emit('close')"><X :size="18" /></button>
        </div>
        <h3 class="warn-modal-title">Подтвердите полную замену остатков!</h3>
        <p class="warn-modal-text">
          Вы выбрали режим <strong>«Полностью заменить остатки»</strong>. Текущие значения остатков на складе
          будут безвозвратно перезаписаны числами из Excel-файла для <strong>{{ stockAffectedCount }} поз.</strong>
        </p>
        <div v-if="zeroStockReplaceCount > 0" class="warn-zero-alert">
          Внимание: для <strong>{{ zeroStockReplaceCount }} поз.</strong> остаток будет установлен в <strong>0 шт.</strong>
        </div>
        <div class="warn-modal-actions">
          <button type="button" class="btn-warn-cancel" @click="emit('close')">Отмена, проверить файл</button>
          <button type="button" class="btn-warn-confirm-danger" @click="emit('confirm')">Да, полностью заменить</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* Стили .bulk-modal-backdrop, .bulk-warning-modal, .warn-* из AdminBulkTab.vue копируем сюда */
.bulk-modal-backdrop { position: fixed; inset: 0; background-color: rgba(15, 23, 42, 0.72); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; padding: 16px; z-index: 500; }
.bulk-warning-modal { width: 100%; max-width: 460px; background-color: #ffffff; border-radius: 20px; padding: 24px; box-shadow: 0 24px 50px rgba(15, 23, 42, 0.35); display: flex; flex-direction: column; gap: 14px; }
.warn-modal-head { display: flex; align-items: center; justify-content: space-between; }
.warn-circle { width: 48px; height: 48px; border-radius: 14px; background-color: #fee2e2; display: flex; align-items: center; justify-content: center; }
.btn-close-warn { width: 34px; height: 34px; border-radius: 10px; border: 1px solid #e2e8f0; background: #f8fafc; color: #475569; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.warn-modal-title { font-size: 19px; font-weight: 800; color: #0f172a; }
.warn-modal-text { font-size: 14px; color: #334155; line-height: 1.5; }
.warn-zero-alert { padding: 10px 12px; border-radius: 10px; background-color: #fef3c7; border: 1px solid #f59e0b; color: #92400e; font-size: 13px; }
.warn-modal-actions { display: grid; grid-template-columns: 1fr 1.3fr; gap: 10px; margin-top: 6px; }
.btn-warn-cancel { height: 42px; border-radius: 11px; border: 1.5px solid #cbd5e1; background-color: #f8fafc; color: #334155; font-size: 13px; font-weight: 700; cursor: pointer; }
.btn-warn-confirm-danger { height: 42px; border-radius: 11px; border: none; background-color: #dc2626; color: #ffffff; font-size: 13px; font-weight: 800; cursor: pointer; }
</style>