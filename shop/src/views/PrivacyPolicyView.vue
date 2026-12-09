<script setup>
import { ref, onMounted } from 'vue'
import { ShieldCheck, ArrowLeft, Calendar, FileText } from 'lucide-vue-next'

const emit = defineEmits(['go-catalog', 'go-home'])

const API_BASE = (import.meta.env.VITE_API_URL || 'http://127.0.0').replace(/\/api\/?$/, '')

const isLoading = ref(true)
const title = ref('Политика в отношении обработки персональных данных')
const contentHtml = ref('')
const updatedAt = ref(null)
const loadError = ref('')

const formatUpdatedDate = (isoStr) => {
  if (!isoStr) return ''
  const d = new Date(isoStr)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

const fetchPrivacyPolicy = async () => {
  isLoading.value = true
  loadError.value = ''
  try {
    const res = await fetch(`${API_BASE}/api/documents/privacy`)
    if (!res.ok) {
      throw new Error('Не удалось загрузить документ')
    }
    const data = await res.json()
    if (data?.title) title.value = data.title
    contentHtml.value = data?.contentHtml || ''
    updatedAt.value = data?.updatedAt || null
  } catch (err) {
    loadError.value = err.message || 'Ошибка при загрузке документа'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchPrivacyPolicy()
})
</script>

<template>
  <section class="info-page privacy-page">
    <div class="privacy-card">
      <div class="privacy-top-nav">
        <button type="button" class="btn-back" @click="emit('go-catalog')">
          <ArrowLeft :size="16" />
          <span>Вернуться в каталог</span>
        </button>

        <div v-if="updatedAt" class="updated-badge">
          <Calendar :size="14" />
          <span>Редакция от {{ formatUpdatedDate(updatedAt) }}</span>
        </div>
      </div>

      <header class="privacy-header">
        <div class="header-icon">
          <ShieldCheck :size="28" color="#0284c7" />
        </div>
        <div>
          <span class="legal-tag">Закон Республики Беларусь № 99-З</span>
          <h1 class="privacy-title">{{ title }}</h1>
        </div>
      </header>

      <div v-if="isLoading" class="privacy-state">
        Загрузка документа...
      </div>

      <div v-else-if="loadError" class="privacy-state error">
        {{ loadError }}
      </div>

      <div v-else-if="!contentHtml" class="privacy-state empty">
        <FileText :size="36" color="#94a3b8" />
        <p>Текст политики в отношении обработки персональных данных находится на этапе публикации.</p>
      </div>

      <!-- Безопасный HTML, прошедший санитизацию на сервере -->
      <article v-else class="privacy-content" v-html="contentHtml"></article>
    </div>
  </section>
</template>

<style scoped>
.privacy-page {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 16px 32px;
}

.privacy-card {
  background-color: #ffffff;
  border-radius: 22px;
  padding: 28px 34px 36px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.9);
}

.privacy-top-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.btn-back {
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1.5px solid #e2e8f0;
  background-color: #f8fafc;
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-back:hover {
  border-color: #0f172a;
  background-color: #0f172a;
  color: #ffffff;
}

.updated-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background-color: #f1f5f9;
  color: #475569;
  font-size: 12px;
  font-weight: 600;
}

.privacy-header {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding-bottom: 22px;
  border-bottom: 1.5px solid #f1f5f9;
  margin-bottom: 24px;
}

.header-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background-color: #e0f2fe;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.legal-tag {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #0284c7;
  margin-bottom: 4px;
}

.privacy-title {
  font-size: 24px;
  font-weight: 900;
  color: #0f172a;
  line-height: 1.25;
}

.privacy-state {
  padding: 40px 20px;
  text-align: center;
  color: #64748b;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.privacy-state.error {
  color: #dc2626;
}

/* Стилизация распарсенного содержимого документа */
.privacy-content {
  color: #1e293b;
  font-size: 14.5px;
  line-height: 1.68;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.privacy-content :deep(h2) {
  font-size: 19px;
  font-weight: 800;
  color: #0f172a;
  margin-top: 14px;
  margin-bottom: 4px;
}

.privacy-content :deep(h3) {
  font-size: 16.5px;
  font-weight: 800;
  color: #0f172a;
  margin-top: 14px;
  margin-bottom: 2px;
  padding-bottom: 4px;
  border-bottom: 1px solid #f1f5f9;
}

.privacy-content :deep(p) {
  margin: 0;
}

.privacy-content :deep(ul),
.privacy-content :deep(ol) {
  margin: 4px 0 6px 22px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.privacy-content :deep(li) {
  padding-left: 4px;
}

.privacy-content :deep(strong) {
  color: #0f172a;
  font-weight: 700;
}

@media (max-width: 640px) {
  .privacy-card {
    padding: 20px 18px 26px;
    border-radius: 16px;
  }

  .privacy-title {
    font-size: 20px;
  }
}
</style>