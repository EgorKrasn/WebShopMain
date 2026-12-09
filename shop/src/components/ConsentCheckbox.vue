<script setup>
import { ref, watch } from 'vue'
import { X, ShieldCheck, ExternalLink } from 'lucide-vue-next'
import { useBackdropClose } from '../composables/useBackdropClose.js'

defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const API_BASE = (import.meta.env.VITE_API_URL || 'http://127.0.0').replace(/\/api\/?$/, '')

const isPolicyOpen = ref(false)
const isLoading = ref(false)
const policyTitle = ref('Политика в отношении обработки персональных данных')
const policyHtml = ref('')

const { onBackdropMouseDown, onBackdropMouseUp } = useBackdropClose(() => {
  isPolicyOpen.value = false
})

watch(isPolicyOpen, async (opened) => {
  if (!opened || policyHtml.value) return
  isLoading.value = true
  try {
    const res = await fetch(`${API_BASE}/api/documents/privacy`)
    if (res.ok) {
      const data = await res.json()
      if (data?.title) policyTitle.value = data.title
      policyHtml.value = data?.contentHtml || ''
    }
  } catch {
    // Оставляем пустое состояние с кнопкой перехода на /privacy
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="consent-wrapper">
    <label class="consent-label">
      <input
        type="checkbox"
        :checked="modelValue"
        class="consent-input"
        @change="emit('update:modelValue', $event.target.checked)"
      />
      <span class="consent-text">
        Я даю согласие на
        <button type="button" class="policy-link-btn" @click.stop.prevent="isPolicyOpen = true">
          обработку персональных данных
        </button>
        в соответствии с Законом Республики Беларусь № 99-З.
      </span>
    </label>

    <!-- Модальное окно просмотра политики -->
    <Teleport to="body">
      <div
        v-if="isPolicyOpen"
        class="policy-backdrop"
        @mousedown.self="onBackdropMouseDown"
        @mouseup.self="onBackdropMouseUp"
      >
        <div class="policy-modal" role="dialog" aria-modal="true" :aria-label="policyTitle">
          <div class="policy-header">
            <div class="policy-title-wrap">
              <ShieldCheck :size="20" color="#A3D2F9" />
              <h3>{{ policyTitle }}</h3>
            </div>
            <button type="button" class="policy-close" @click="isPolicyOpen = false" aria-label="Закрыть">
              <X :size="18" />
            </button>
          </div>

          <div class="policy-body">
            <p v-if="isLoading" class="policy-status">Загрузка текста политики...</p>
            <div v-else-if="policyHtml" class="policy-dynamic-html" v-html="policyHtml"></div>
            <p v-else class="policy-status">
              Полный текст Политики в отношении обработки персональных данных ООО «Сандринтайм» (УНП 690876665) доступен на отдельной странице сайта.
            </p>
          </div>

          <div class="policy-footer">
            <a href="/privacy" target="_blank" rel="noopener" class="btn-full-page">
              <span>Открыть на отдельной странице</span>
              <ExternalLink :size="14" />
            </a>
            <button
              type="button"
              class="btn-accept-policy"
              @click="emit('update:modelValue', true); isPolicyOpen = false"
            >
              Принять и закрыть
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.consent-wrapper {
  margin-top: 2px;
}

.consent-label {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  cursor: pointer;
  user-select: none;
}

.consent-input {
  width: 17px;
  height: 17px;
  margin-top: 2px;
  accent-color: #0284c7;
  cursor: pointer;
  flex-shrink: 0;
}

.consent-text {
  font-size: 12px;
  line-height: 1.4;
  color: #475569;
}

.policy-link-btn {
  border: none;
  background: transparent;
  padding: 0;
  color: #0284c7;
  font-size: 12px;
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
}

.policy-link-btn:hover {
  color: #0f172a;
}

.policy-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 500;
}

.policy-modal {
  width: 100%;
  max-width: 640px;
  max-height: 85vh;
  background-color: #ffffff;
  border-radius: 18px;
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.4);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: #0f172a;
}

.policy-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 15px 20px;
  background-color: #0f172a;
  color: #ffffff;
}

.policy-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.policy-title-wrap h3 {
  font-size: 15.5px;
  font-weight: 800;
}

.policy-close {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

.policy-body {
  padding: 18px 22px;
  overflow-y: auto;
  font-size: 13px;
  line-height: 1.58;
  color: #334155;
}

.policy-status {
  color: #64748b;
  text-align: center;
  padding: 16px 0;
}

.policy-dynamic-html {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.policy-dynamic-html :deep(h2),
.policy-dynamic-html :deep(h3) {
  font-size: 14.5px;
  font-weight: 800;
  color: #0f172a;
  margin-top: 6px;
}

.policy-dynamic-html :deep(ul),
.policy-dynamic-html :deep(ol) {
  margin-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.policy-footer {
  padding: 12px 20px;
  border-top: 1px solid #e2e8f0;
  background-color: #f8fafc;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.btn-full-page {
  font-size: 12.5px;
  font-weight: 700;
  color: #0284c7;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.btn-full-page:hover {
  text-decoration: underline;
}

.btn-accept-policy {
  height: 38px;
  padding: 0 18px;
  border: none;
  border-radius: 10px;
  background-color: #A3D2F9;
  color: #0f172a;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
}

.btn-accept-policy:hover {
  background-color: #7cc0f8;
}
</style>