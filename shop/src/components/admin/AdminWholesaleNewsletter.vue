<script setup>
import { ref } from 'vue'
import { Mail, Send, X, FileSpreadsheet, Paperclip } from 'lucide-vue-next'
import { api } from '../../services/api.js'
import { buildWholesalePriceBlob } from '../../utils/excelExport.js'

const props = defineProps({
  approvedUsers: { type: Array, default: () => [] },
  selectedUserIds: { type: Set, default: () => new Set() }
})

const emit = defineEmits(['close', 'sent'])

const mailSubject = ref('Новое поступление и актуальный прайс-лист — ООО «Сандринтайм»')
const mailMessage = ref('')
const isSendingMail = ref(false)
const mailFeedback = ref({ type: '', text: '' })

const attachmentMode = ref('auto')
const customExcelFile = ref(null)
const customFileInputRef = ref(null)

const onCustomFileChange = (event) => {
  const file = event.target.files?.[0] || null
  if (!file) return
  const lower = file.name.toLowerCase()
  if (!lower.endsWith('.xlsx') && !lower.endsWith('.xls')) {
    mailFeedback.value = { type: 'error', text: 'Выберите файл Excel в формате .xlsx или .xls' }
    event.target.value = ''
    return
  }
  if (file.size > 10 * 1024 * 1024) {
    mailFeedback.value = { type: 'error', text: 'Размер файла не должен превышать 10 МБ' }
    event.target.value = ''
    return
  }
  mailFeedback.value = { type: '', text: '' }
  customExcelFile.value = file
}

const clearCustomFile = () => {
  customExcelFile.value = null
  if (customFileInputRef.value) customFileInputRef.value.value = ''
}

const handleSendNewsletter = async () => {
  mailFeedback.value = { type: '', text: '' }
  if (!mailSubject.value.trim()) return (mailFeedback.value = { type: 'error', text: 'Укажите тему письма' })
  if (!mailMessage.value.trim()) return (mailFeedback.value = { type: 'error', text: 'Введите текст рассылки' })
  if (attachmentMode.value === 'custom' && !customExcelFile.value) {
    return (mailFeedback.value = { type: 'error', text: 'Прикрепите свой файл Excel или выберите другой режим' })
  }

  const targetIds = props.selectedUserIds.size > 0
    ? Array.from(props.selectedUserIds)
    : props.approvedUsers.map((u) => u.id)

  if (targetIds.length === 0) {
    return (mailFeedback.value = { type: 'error', text: 'Нет одобренных юрлиц для отправки' })
  }

  isSendingMail.value = true
  try {
    let priceBlob = null
    let priceFilename = ''

    if (attachmentMode.value === 'auto') {
      const products = await api.getProducts()
      const built = buildWholesalePriceBlob(products)
      priceBlob = built.blob
      priceFilename = built.filename
    } else if (attachmentMode.value === 'custom' && customExcelFile.value) {
      priceBlob = customExcelFile.value
      priceFilename = customExcelFile.value.name
    }

    const res = await api.adminSendWholesaleNewsletter({
      subject: mailSubject.value.trim(),
      message: mailMessage.value.trim(),
      userIds: targetIds,
      priceBlob,
      priceFilename
    })

    mailFeedback.value = {
      type: 'success',
      text: `Рассылка успешно запущена! Получателей: ${res.sentCount} чел.`
    }
    mailMessage.value = ''
    clearCustomFile()
    emit('sent')
  } catch (err) {
    mailFeedback.value = { type: 'error', text: err.message || 'Ошибка при отправке рассылки' }
  } finally {
    isSendingMail.value = false
  }
}
</script>

<template>
  <div class="newsletter-panel">
    <div class="newsletter-head">
      <div>
        <strong>Массовая Email-рассылка оптовым клиентам</strong>
        <p class="newsletter-sub">
          Получатели: <strong>{{ selectedUserIds.size > 0 ? `выбрано ${selectedUserIds.size} из ${approvedUsers.length}` : `все одобренные (${approvedUsers.length} чел.)` }}</strong>
        </p>
      </div>
      <button type="button" class="btn-icon" @click="emit('close')"><X :size="16" /></button>
    </div>

    <div class="newsletter-fields">
      <div class="control-group" style="width: 100%;">
        <label>Тема письма *</label>
        <input v-model="mailSubject" type="text" class="admin-input" style="width: 100%;" placeholder="Например: Новое поступление настенных часов..." />
      </div>

      <div class="control-group" style="width: 100%;">
        <label>Текст сообщения *</label>
        <textarea v-model="mailMessage" rows="4" class="admin-textarea" placeholder="Введите текст..."></textarea>
      </div>

      <div class="attachment-selector">
        <span class="attachment-label">Вложение к письму:</span>
        <div class="attachment-modes">
          <label class="radio-pill" :class="{ active: attachmentMode === 'auto' }">
            <input v-model="attachmentMode" type="radio" value="auto" />
            <FileSpreadsheet :size="15" /><span>Авто-прайс с сайта (.xlsx)</span>
          </label>
          <label class="radio-pill" :class="{ active: attachmentMode === 'custom' }">
            <input v-model="attachmentMode" type="radio" value="custom" />
            <Paperclip :size="15" /><span>Свой файл Excel</span>
          </label>
          <label class="radio-pill" :class="{ active: attachmentMode === 'none' }">
            <input v-model="attachmentMode" type="radio" value="none" />
            <span>Без вложения</span>
          </label>
        </div>

        <div v-if="attachmentMode === 'custom'" class="custom-file-box">
          <input ref="customFileInputRef" type="file" accept=".xlsx,.xls" @change="onCustomFileChange" />
          <div v-if="customExcelFile" class="selected-file-chip">
            <FileSpreadsheet :size="15" style="color: #16a34a;" />
            <span>{{ customExcelFile.name }}</span>
            <button type="button" class="btn-remove-file" @click="clearCustomFile"><X :size="14" /></button>
          </div>
        </div>
      </div>

      <div v-if="mailFeedback.text" class="mail-feedback" :class="mailFeedback.type">{{ mailFeedback.text }}</div>

      <div style="display: flex; justify-content: flex-end; gap: 10px;">
        <button type="button" class="btn-save-order" :disabled="isSendingMail" @click="handleSendNewsletter">
          <Send :size="14" />
          <span>{{ isSendingMail ? 'Отправка...' : selectedUserIds.size > 0 ? `Отправить выбранным (${selectedUserIds.size})` : `Отправить всем (${approvedUsers.length})` }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Сюда копируем стили .newsletter-*, .attachment-*, .mail-feedback из старого файла */
.newsletter-panel { background-color: #f8fafc; border: 1.5px solid #0284c7; border-radius: 14px; padding: 16px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 12px; }
.newsletter-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
.newsletter-sub { font-size: 12px; color: #475569; margin-top: 2px; }
.newsletter-fields { display: flex; flex-direction: column; gap: 10px; }
.admin-textarea { width: 100%; padding: 10px 12px; border-radius: 10px; border: 1.5px solid #cbd5e1; font-family: inherit; font-size: 13px; resize: vertical; outline: none; }
.admin-textarea:focus { border-color: #0284c7; }
.mail-feedback { padding: 8px 12px; border-radius: 8px; font-size: 13px; font-weight: 600; }
.mail-feedback.success { background-color: #dcfce7; color: #166534; }
.mail-feedback.error { background-color: #fee2e2; color: #b91c1c; }
.attachment-selector { display: flex; flex-direction: column; gap: 8px; }
.attachment-label { font-size: 12px; font-weight: 700; color: #475569; }
.attachment-modes { display: flex; flex-wrap: wrap; gap: 8px; }
.radio-pill { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 9px; border: 1.5px solid #cbd5e1; background-color: #ffffff; font-size: 13px; font-weight: 600; color: #334155; cursor: pointer; }
.radio-pill.active { border-color: #0284c7; background-color: #e0f2fe; }
.custom-file-box { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; border: 1.5px dashed #94a3b8; background-color: #ffffff; }
.selected-file-chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 7px; background-color: #dcfce7; color: #166534; font-size: 12px; font-weight: 700; }
.btn-remove-file { display: inline-flex; background: none; border: none; color: #b91c1c; cursor: pointer; padding: 2px; }
</style>