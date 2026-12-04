<script setup>
import { ref } from 'vue'
import { 
  Download, 
  Upload, 
  Mail, 
  Send, 
  Database, 
  Image as ImageIcon,
  AlertCircle
} from 'lucide-vue-next'
import { api } from '../../services/api.js'
import './admin.css'

const props = defineProps({
  categoriesCount: { type: Number, default: 0 },
  productsCount: { type: Number, default: 0 }
})

const emit = defineEmits(['restored', 'toast', 'error'])

const isExporting = ref(false)
const isImporting = ref(false)
const importFileInput = ref(null)

const isTestingEmail = ref(false)
const isTestingTelegram = ref(false)
const testFeedback = ref({ type: '', text: '' })

// --- Экспорт бэкапа ---
const handleExportBackup = async () => {
  isExporting.value = true
  emit('error', '')
  try {
    await api.adminExportBackup()
    emit('toast', 'Резервная копия успешно скачана')
  } catch (err) {
    emit('error', err.message || 'Не удалось сформировать резервную копию')
  } finally {
    isExporting.value = false
  }
}

// --- Импорт бэкапа ---
const handleImportBackup = async (event) => {
  const file = event.target.files?.[0]
  event.target.value = '' // Сбрасываем input
  if (!file) return

  if (!confirm('Вы уверены? Текущие категории, товары и фотографии будут полностью заменены данными из архива.')) {
    return
  }

  isImporting.value = true
  emit('error', '')
  try {
    const res = await api.adminImportBackup(file)
    emit('toast', `Успешно восстановлено: ${res.categoriesCount} категорий, ${res.productsCount} товаров, ${res.filesCount} фото`)
    emit('restored')
  } catch (err) {
    emit('error', err.message || 'Ошибка восстановления из резервной копии')
  } finally {
    isImporting.value = false
  }
}

// --- Тесты ---
const handleTestEmail = async () => {
  isTestingEmail.value = true
  testFeedback.value = { type: '', text: '' }
  try {
    await api.adminTestEmail()
    testFeedback.value = { type: 'success', text: 'Тестовое письмо отправлено! Проверьте вашу почту (возможно, в папке «Спам»).' }
  } catch (err) {
    testFeedback.value = { type: 'error', text: err.message || 'Ошибка отправки Email' }
  } finally {
    isTestingEmail.value = false
  }
}

const handleTestTelegram = async () => {
  isTestingTelegram.value = true
  testFeedback.value = { type: '', text: '' }
  try {
    const res = await api.adminTestTelegram()
    testFeedback.value = { type: 'success', text: res.message || 'Уведомление в Telegram отправлено!' }
  } catch (err) {
    testFeedback.value = { type: 'error', text: err.message || 'Ошибка Telegram API' }
  } finally {
    isTestingTelegram.value = false
  }
}
</script>

<template>
  <div class="tab-content backup-layout">
    
    <div class="backup-grid">
      <!-- Блок экспорта -->
      <article class="backup-card">
        <div class="backup-icon-wrap export">
          <Download :size="24" color="#0284c7" />
        </div>
        <h3 class="backup-title">Создать резервную копию</h3>
        <p class="backup-desc">
          Скачайте единый <strong>.zip-архив</strong>, который содержит базу данных товаров, категорий и все загруженные фотографии.
        </p>
        <div class="backup-stats">
          <span><Database :size="14" /> Товаров: {{ productsCount }}</span>
          <span><Database :size="14" /> Категорий: {{ categoriesCount }}</span>
          <span><ImageIcon :size="14" /> Все фото из /uploads</span>
        </div>
        <button type="button" class="btn-backup-action primary" :disabled="isExporting" @click="handleExportBackup">
          <Download :size="16" />
          <span>{{ isExporting ? 'Формирование архива...' : 'Скачать .zip архив' }}</span>
        </button>
      </article>

      <!-- Блок импорта -->
      <article class="backup-card">
        <div class="backup-icon-wrap import">
          <Upload :size="24" color="#dc2626" />
        </div>
        <h3 class="backup-title">Восстановить из архива</h3>
        <p class="backup-desc">
          Загрузите ранее сохранённый <strong>.zip-файл</strong>. 
          <span class="text-danger">Внимание: это полностью заменит текущий каталог и фотографии!</span>
        </p>
        <div class="backup-alert">
          <AlertCircle :size="16" />
          <span>Рекомендуется сначала сделать резервную копию текущего состояния.</span>
        </div>
        <input ref="importFileInput" type="file" accept=".zip" hidden @change="handleImportBackup" />
        <button type="button" class="btn-backup-action danger" :disabled="isImporting" @click="importFileInput?.click()">
          <Upload :size="16" />
          <span>{{ isImporting ? 'Восстановление...' : 'Загрузить и восстановить' }}</span>
        </button>
      </article>
    </div>

    <!-- Блок тестов -->
    <article class="backup-card tests-card">
      <div class="tests-header">
        <h3 class="backup-title">Тестирование уведомлений</h3>
        <p class="backup-desc">Проверьте работоспособность сервисов SMTP и Telegram-бота.</p>
      </div>

      <div v-if="testFeedback.text" class="test-feedback" :class="testFeedback.type">
        {{ testFeedback.text }}
      </div>

      <div class="tests-actions">
        <button type="button" class="btn-backup-action outline" :disabled="isTestingEmail" @click="handleTestEmail">
          <Mail :size="16" />
          <span>{{ isTestingEmail ? 'Проверка...' : 'Проверить Email (SMTP)' }}</span>
        </button>
        <button type="button" class="btn-backup-action outline" :disabled="isTestingTelegram" @click="handleTestTelegram">
          <Send :size="16" />
          <span>{{ isTestingTelegram ? 'Проверка...' : 'Проверить Telegram' }}</span>
        </button>
      </div>
    </article>

  </div>
</template>

<style scoped>
.backup-layout {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.backup-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.backup-card {
  background-color: #ffffff;
  border: 1.5px solid #e2e8f0;
  border-radius: 18px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.backup-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.backup-icon-wrap.export { background-color: #e0f2fe; }
.backup-icon-wrap.import { background-color: #fee2e2; }

.backup-title {
  font-size: 18px;
  font-weight: 800;
  color: #0f172a;
}

.backup-desc {
  font-size: 13.5px;
  color: #475569;
  line-height: 1.5;
}

.text-danger { color: #dc2626; font-weight: 600; }

.backup-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
  background-color: #f8fafc;
  padding: 10px 14px;
  border-radius: 10px;
}

.backup-stats span {
  display: flex;
  align-items: center;
  gap: 5px;
}

.backup-alert {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  background-color: #fffbeb;
  border: 1px solid #fde68a;
  border-radius: 10px;
  font-size: 12px;
  color: #92400e;
  line-height: 1.4;
}

.btn-backup-action {
  margin-top: auto;
  height: 44px;
  padding: 0 18px;
  border-radius: 11px;
  font-size: 13.5px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.15s ease;
}

.btn-backup-action:disabled { opacity: 0.6; cursor: not-allowed; }

.btn-backup-action.primary {
  background-color: #0f172a;
  color: #A3D2F9;
  border: none;
}
.btn-backup-action.primary:hover:not(:disabled) { background-color: #1e293b; }

.btn-backup-action.danger {
  background-color: #dc2626;
  color: #ffffff;
  border: none;
}
.btn-backup-action.danger:hover:not(:disabled) { background-color: #b91c1c; }

.btn-backup-action.outline {
  background-color: #ffffff;
  color: #0f172a;
  border: 1.5px solid #cbd5e1;
}
.btn-backup-action.outline:hover:not(:disabled) { border-color: #0f172a; background-color: #f8fafc; }

/* Блок тестов */
.tests-card {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}

.tests-header {
  flex: 1;
  min-width: 260px;
}

.tests-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.tests-actions .btn-backup-action {
  margin-top: 0;
  height: 40px;
}

.test-feedback {
  width: 100%;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
}

.test-feedback.success { background-color: #dcfce7; color: #166534; }
.test-feedback.error { background-color: #fee2e2; color: #b91c1c; }

@media (max-width: 768px) {
  .backup-grid { grid-template-columns: 1fr; }
  .tests-card { flex-direction: column; align-items: stretch; }
}
</style>