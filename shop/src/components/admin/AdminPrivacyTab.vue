<script setup>
import { ref, onMounted } from 'vue'
import {
  FileUp,
  Save,
  Eye,
  Code2,
  ShieldCheck,
  ExternalLink,
  Loader2,
  FileText
} from 'lucide-vue-next'

const emit = defineEmits(['toast', 'error'])

const API_BASE = (import.meta.env.VITE_API_URL || 'http://127.0.0').replace(/\/api\/?$/, '')

const isLoading = ref(true)
const isUploading = ref(false)
const isSaving = ref(false)
const isDragging = ref(false)

const title = ref('Политика в отношении обработки персональных данных')
const contentHtml = ref('')
const updatedAt = ref(null)
const viewMode = ref('preview') // 'preview' | 'html'
const fileInputRef = ref(null)

const getAuthHeaders = () => {
  const token = localStorage.getItem('sandrintime_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const loadDocument = async () => {
  isLoading.value = true
  try {
    const res = await fetch(`${API_BASE}/api/documents/privacy`)
    if (!res.ok) throw new Error('Не удалось загрузить текущий текст политики')
    const data = await res.json()
    title.value = data?.title || 'Политика в отношении обработки персональных данных'
    contentHtml.value = data?.contentHtml || ''
    updatedAt.value = data?.updatedAt || null
  } catch (err) {
    emit('error', err.message || 'Ошибка загрузки документа')
  } finally {
    isLoading.value = false
  }
}

const uploadDocxFile = async (file) => {
  if (!file) return
  if (!file.name.toLowerCase().endsWith('.docx')) {
    emit('error', 'Пожалуйста, выберите файл Word в формате .docx')
    return
  }

  isUploading.value = true
  emit('error', '')

  try {
    const formData = new FormData()
    formData.append('file', file)

    const res = await fetch(`${API_BASE}/api/admin/documents/privacy/upload-docx`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData,
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      throw new Error(data.detail || 'Ошибка при обработке .docx файла')
    }

    title.value = data.title
    contentHtml.value = data.contentHtml
    updatedAt.value = data.updatedAt
    viewMode.value = 'preview'
    emit('toast', `Файл «${file.name}» успешно распознан и опубликован на сайте!`)
  } catch (err) {
    emit('error', err.message || 'Не удалось загрузить файл')
  } finally {
    isUploading.value = false
    if (fileInputRef.value) fileInputRef.value.value = ''
  }
}

const handleFileSelect = (event) => {
  const file = event.target.files?.[0]
  uploadDocxFile(file)
}

const handleDrop = (event) => {
  isDragging.value = false
  const file = event.dataTransfer?.files?.[0]
  uploadDocxFile(file)
}

const handleSaveManual = async () => {
  if (!title.value.trim() || title.value.trim().length < 3) {
    emit('error', 'Укажите заголовок документа (минимум 3 символа)')
    return
  }
  if (!contentHtml.value.trim() || contentHtml.value.trim().length < 10) {
    emit('error', 'Текст документа слишком короткий для сохранения')
    return
  }

  isSaving.value = true
  emit('error', '')

  try {
    const res = await fetch(`${API_BASE}/api/admin/documents/privacy`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify({
        title: title.value.trim(),
        contentHtml: contentHtml.value,
      }),
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      throw new Error(data.detail || 'Ошибка при сохранении документа')
    }

    title.value = data.title
    contentHtml.value = data.contentHtml
    updatedAt.value = data.updatedAt
    emit('toast', 'Изменения в Политике конфиденциальности сохранены!')
  } catch (err) {
    emit('error', err.message || 'Не удалось сохранить изменения')
  } finally {
    isSaving.value = false
  }
}

onMounted(() => {
  loadDocument()
})
</script>

<template>
  <div class="privacy-admin-panel">
    <!-- Блок импорта из .docx -->
    <div
      class="docx-dropzone"
      :class="{ dragging: isDragging, uploading: isUploading }"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="handleDrop"
    >
      <input
        ref="fileInputRef"
        type="file"
        accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        class="hidden-file-input"
        @change="handleFileSelect"
      />

      <div class="dropzone-icon">
        <Loader2 v-if="isUploading" :size="28" class="spin-icon" color="#0284c7" />
        <FileUp v-else :size="28" color="#0284c7" />
      </div>

      <div class="dropzone-text">
        <h3>Импорт из документа Word (.docx)</h3>
        <p>
          Перетащите сюда файл <strong>.docx</strong> с текстом Политики или нажмите кнопку выбора.
          Парсер автоматически выделит заголовки, списки и абзацы и сразу обновит страницу на сайте.
        </p>
      </div>

      <div class="dropzone-actions">
        <button
          type="button"
          class="btn-upload-docx"
          :disabled="isUploading"
          @click="fileInputRef?.click()"
        >
          <FileUp :size="16" />
          <span>{{ isUploading ? 'Обработка файла...' : 'Выбрать .docx файл' }}</span>
        </button>

        <a href="/privacy" target="_blank" rel="noopener" class="btn-open-public">
          <span>Открыть на сайте</span>
          <ExternalLink :size="14" />
        </a>
      </div>
    </div>

    <!-- Редактор и предпросмотр -->
    <div v-if="isLoading" class="editor-loading">Загрузка текущего документа...</div>

    <div v-else class="editor-card">
      <div class="editor-top">
        <div class="title-field">
          <label>Заголовок страницы</label>
          <input
            v-model="title"
            type="text"
            placeholder="Политика в отношении обработки персональных данных"
          />
        </div>

        <div class="mode-switcher">
          <button
            type="button"
            class="mode-btn"
            :class="{ active: viewMode === 'preview' }"
            @click="viewMode = 'preview'"
          >
            <Eye :size="15" />
            <span>Предпросмотр</span>
          </button>
          <button
            type="button"
            class="mode-btn"
            :class="{ active: viewMode === 'html' }"
            @click="viewMode = 'html'"
          >
            <Code2 :size="15" />
            <span>HTML-редактор</span>
          </button>
        </div>
      </div>

      <div v-if="viewMode === 'preview'" class="preview-box">
        <div class="preview-badge">
          <ShieldCheck :size="15" />
          <span>Так документ отображается для покупателей на странице <code>/privacy</code></span>
        </div>

        <div v-if="!contentHtml" class="preview-empty">
          <FileText :size="32" color="#94a3b8" />
          <p>Документ пока пуст. Загрузите файл <strong>.docx</strong> выше или перейдите во вкладку «HTML-редактор».</p>
        </div>

        <div v-else class="preview-rendered" v-html="contentHtml"></div>
      </div>

      <div v-else class="html-editor-box">
        <label class="editor-hint">
          Поддерживаемые теги: <code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code>, <code>&lt;p&gt;</code>,
          <code>&lt;ul&gt;</code>, <code>&lt;li&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>.
        </label>
        <textarea
          v-model="contentHtml"
          rows="18"
          placeholder="<h3>1. Общие положения</h3>&#10;<p>Текст политики...</p>"
        ></textarea>
      </div>

      <div class="editor-footer">
        <span class="updated-meta">
          {{
            updatedAt
              ? `Последнее обновление: ${new Date(updatedAt).toLocaleString('ru-RU')}`
              : 'Документ ещё не сохранён в базе данных'
          }}
        </span>

        <button
          type="button"
          class="btn-save-doc"
          :disabled="isSaving"
          @click="handleSaveManual"
        >
          <Save :size="16" />
          <span>{{ isSaving ? 'Сохранение...' : 'Сохранить изменения' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.privacy-admin-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.docx-dropzone {
  background-color: #ffffff;
  border: 2px dashed #93c5fd;
  border-radius: 18px;
  padding: 22px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  transition: all 0.18s ease;
}

.docx-dropzone.dragging {
  border-color: #0284c7;
  background-color: #f0f9ff;
}

.hidden-file-input {
  display: none;
}

.dropzone-icon {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background-color: #e0f2fe;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.dropzone-text {
  flex: 1;
  min-width: 240px;
}

.dropzone-text h3 {
  font-size: 16px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 4px;
}

.dropzone-text p {
  font-size: 13px;
  color: #475569;
  line-height: 1.45;
}

.dropzone-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-upload-docx {
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 11px;
  background-color: #0f172a;
  color: #A3D2F9;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.btn-upload-docx:hover:not(:disabled) {
  background-color: #1e293b;
}

.btn-upload-docx:disabled {
  opacity: 0.65;
  cursor: wait;
}

.btn-open-public {
  height: 40px;
  padding: 0 14px;
  border-radius: 11px;
  border: 1.5px solid #cbd5e1;
  background-color: #f8fafc;
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-open-public:hover {
  border-color: #0f172a;
}

.editor-loading {
  padding: 36px;
  text-align: center;
  background-color: #ffffff;
  border-radius: 16px;
  color: #64748b;
}
.editor-card {
background-color: #ffffff;
border-radius: 18px;
padding: 22px 24px;
border: 1px solid #e2e8f0;
display: flex;
flex-direction: column;
gap: 16px;
}
.editor-top {
display: flex;
flex-wrap: wrap;
align-items: flex-end;
justify-content: space-between;
gap: 14px;
}
.title-field {
flex: 1;
min-width: 260px;
display: flex;
flex-direction: column;
gap: 6px;
}
.title-field label {
font-size: 12px;
font-weight: 700;
color: #475569;
}
.title-field input {
height: 40px;
padding: 0 12px;
border-radius: 10px;
border: 1.5px solid #cbd5e1;
font-size: 14px;
font-weight: 600;
color: #0f172a;
outline: none;
}
.title-field input:focus {
border-color: #0284c7;
}
.mode-switcher {
display: inline-flex;
background-color: #f1f5f9;
padding: 4px;
border-radius: 11px;
gap: 4px;
}
.mode-btn {
height: 34px;
padding: 0 13px;
border: none;
border-radius: 8px;
background: transparent;
color: #475569;
font-size: 13px;
font-weight: 700;
display: inline-flex;
align-items: center;
gap: 6px;
cursor: pointer;
}
.mode-btn.active {
background-color: #ffffff;
color: #0f172a;
box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
}
.preview-box {
border: 1.5px solid #e2e8f0;
border-radius: 14px;
padding: 18px 20px;
background-color: #f8fafc;
max-height: 520px;
overflow-y: auto;
}
.preview-badge {
display: inline-flex;
align-items: center;
gap: 6px;
padding: 5px 10px;
border-radius: 8px;
background-color: #e0f2fe;
color: #0369a1;
font-size: 12px;
font-weight: 700;
margin-bottom: 14px;
}
.preview-empty {
padding: 32px 16px;
text-align: center;
color: #64748b;
font-size: 13.5px;
display: flex;
flex-direction: column;
align-items: center;
gap: 8px;
}
.preview-rendered {
background-color: #ffffff;
padding: 20px 24px;
border-radius: 12px;
border: 1px solid #e2e8f0;
font-size: 14px;
line-height: 1.65;
color: #1e293b;
display: flex;
flex-direction: column;
gap: 10px;
}
.preview-rendered :deep(h2) {
font-size: 18px;
font-weight: 800;
color: #0f172a;
margin-top: 8px;
}
.preview-rendered :deep(h3) {
font-size: 15.5px;
font-weight: 800;
color: #0f172a;
margin-top: 10px;
}
.preview-rendered :deep(ul),
.preview-rendered :deep(ol) {
margin-left: 20px;
display: flex;
flex-direction: column;
gap: 4px;
}
.html-editor-box {
display: flex;
flex-direction: column;
gap: 8px;
}
.editor-hint {
font-size: 12px;
color: #64748b;
}
.html-editor-box textarea {
width: 100%;
padding: 12px 14px;
border-radius: 12px;
border: 1.5px solid #cbd5e1;
font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
font-size: 13px;
line-height: 1.5;
color: #0f172a;
resize: vertical;
outline: none;
}
.html-editor-box textarea:focus {
border-color: #0284c7;
}
.editor-footer {
display: flex;
flex-wrap: wrap;
align-items: center;
justify-content: space-between;
gap: 12px;
padding-top: 12px;
border-top: 1px solid #f1f5f9;
}
.updated-meta {
font-size: 12px;
color: #64748b;
}
.btn-save-doc {
height: 40px;
padding: 0 18px;
border: none;
border-radius: 11px;
background-color: #A3D2F9;
color: #0f172a;
font-size: 13.5px;
font-weight: 800;
display: inline-flex;
align-items: center;
gap: 7px;
cursor: pointer;
transition: background-color 0.15s ease;
}
.btn-save-doc:hover:not(:disabled) {
background-color: #7cc0f8;
}
.btn-save-doc:disabled {
opacity: 0.65;
cursor: wait;
}
.spin-icon {
animation: spin 1s linear infinite;
}
@keyframes spin {
to {
transform: rotate(360deg);
}
}
</style>