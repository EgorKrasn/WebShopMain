<script setup>
import { ref, computed, watch } from 'vue'
import {
  Clock,
  CheckCircle2,
  XCircle,
  Building2,
  Mail,
  Send,
  Search,
  X,
  FileSpreadsheet,
  Paperclip
} from 'lucide-vue-next'

import { api } from '../../services/api.js'
import { buildWholesalePriceBlob } from '../../utils/excelExport.js'
import './admin.css'

const props = defineProps({
  requests: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['decision'])

// Подвкладка: 'pending' (заявки на проверку / отклонённые) или 'approved' (база одобренных юрлиц + рассылка)
const activeSubtab = ref('pending')
const approvedSearch = ref('')

const pendingAndRejectedUsers = computed(() =>
  props.requests.filter((u) => u.wholesaleStatus !== 'approved')
)

const pendingCount = computed(() =>
  props.requests.filter((u) => u.wholesaleStatus === 'pending').length
)

const approvedUsers = computed(() =>
  props.requests.filter((u) => u.wholesaleStatus === 'approved')
)

const filteredApprovedUsers = computed(() => {
  const q = approvedSearch.value.trim().toLowerCase()
  if (!q) return approvedUsers.value
  return approvedUsers.value.filter(
    (u) =>
      (u.companyName || '').toLowerCase().includes(q) ||
      (u.unp || '').toLowerCase().includes(q) ||
      (u.fullName || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q) ||
      (u.phone || '').toLowerCase().includes(q)
  )
})

// Если новых заявок на проверку нет, а одобренные есть — сразу открываем базу юрлиц
watch(
  () => props.requests,
  (list) => {
    const hasPending = list.some((u) => u.wholesaleStatus === 'pending')
    if (!hasPending && list.some((u) => u.wholesaleStatus === 'approved')) {
      activeSubtab.value = 'approved'
    }
  },
  { immediate: true }
)

// --- Чекбоксы выбора получателей для рассылки ---
const selectedUserIds = ref(new Set())

const isUserSelected = (id) => selectedUserIds.value.has(id)

const toggleUserSelect = (id) => {
  const next = new Set(selectedUserIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  selectedUserIds.value = next
}

const allVisibleSelected = computed(() => {
  if (filteredApprovedUsers.value.length === 0) return false
  return filteredApprovedUsers.value.every((u) => selectedUserIds.value.has(u.id))
})

const toggleSelectAllVisible = () => {
  const next = new Set(selectedUserIds.value)
  if (allVisibleSelected.value) {
    filteredApprovedUsers.value.forEach((u) => next.delete(u.id))
  } else {
    filteredApprovedUsers.value.forEach((u) => next.add(u.id))
  }
  selectedUserIds.value = next
}

// --- Форма Email-рассылки ---
const isNewsletterOpen = ref(false)
const mailSubject = ref('Новое поступление и актуальный прайс-лист — ООО «Сандринтайм»')
const mailMessage = ref('')
const isSendingMail = ref(false)
const mailFeedback = ref({ type: '', text: '' })

// Режим вложения: 'auto' (авто-прайс), 'custom' (свой файл), 'none' (без файла)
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
  if (customFileInputRef.value) {
    customFileInputRef.value.value = ''
  }
}

const handleSendNewsletter = async () => {
  mailFeedback.value = { type: '', text: '' }
  if (!mailSubject.value.trim()) {
    mailFeedback.value = { type: 'error', text: 'Укажите тему письма' }
    return
  }
  if (!mailMessage.value.trim()) {
    mailFeedback.value = { type: 'error', text: 'Введите текст рассылки' }
    return
  }
  if (attachmentMode.value === 'custom' && !customExcelFile.value) {
    mailFeedback.value = { type: 'error', text: 'Прикрепите свой файл Excel или выберите другой режим' }
    return
  }

  const targetIds =
    selectedUserIds.value.size > 0
      ? Array.from(selectedUserIds.value)
      : approvedUsers.value.map((u) => u.id)

  if (targetIds.length === 0) {
    mailFeedback.value = { type: 'error', text: 'Нет одобренных юрлиц для отправки' }
    return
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
  } catch (err) {
    mailFeedback.value = {
      type: 'error',
      text: err.message || 'Ошибка при отправке рассылки'
    }
  } finally {
    isSendingMail.value = false
  }
}

</script>


<template>
  <div class="tab-content">
    <div v-if="requests.length === 0" class="empty-box">
      Заявок на подключение оптового аккаунта пока нет.
    </div>

    <template v-else>
      <!-- Переключатель подвкладок -->
      <div class="order-top-filters" style="margin-bottom: 14px;">
        <div class="role-segment-group">
          <button
            type="button"
            class="role-seg-btn"
            :class="{ active: activeSubtab === 'pending' }"
            @click="activeSubtab = 'pending'"
          >
            <Clock :size="14" />
            <span>Заявки на проверку ({{ pendingAndRejectedUsers.length }})</span>
            <span v-if="pendingCount > 0" class="filter-pill-count" style="margin-left: 4px;">
              +{{ pendingCount }}
            </span>
          </button>

          <button
            type="button"
            class="role-seg-btn"
            :class="{ active: activeSubtab === 'approved' }"
            @click="activeSubtab = 'approved'"
          >
            <Building2 :size="14" />
            <span>Одобренные юрлица ({{ approvedUsers.length }})</span>
          </button>
        </div>

        <button
          v-if="activeSubtab === 'approved' && approvedUsers.length > 0"
          type="button"
          class="btn-save-order"
          style="display: inline-flex; align-items: center; gap: 6px;"
          @click="isNewsletterOpen = !isNewsletterOpen"
        >
          <Mail :size="15" />
          <span>{{ isNewsletterOpen ? 'Скрыть рассылку' : 'Email-рассылка партнёрам' }}</span>
        </button>
      </div>

      <!-- ПОДВКЛАДКА 1: Заявки на проверку и отклонённые -->
      <template v-if="activeSubtab === 'pending'">
        <div v-if="pendingAndRejectedUsers.length === 0" class="empty-box">
          Новых заявок на проверку сейчас нет. Все активные партнёры находятся во вкладке «Одобренные юрлица».
        </div>

        <div v-else class="cards-grid">
          <article
            v-for="user in pendingAndRejectedUsers"
            :key="user.id"
            class="admin-card"
            :class="{ 'is-pending': user.wholesaleStatus === 'pending' }"
          >
            <div class="card-header">
              <div>
                <strong class="company-title">{{ user.companyName || 'Без названия' }}</strong>
                <span class="unp-tag">УНП: {{ user.unp }}</span>
              </div>

              <span v-if="user.wholesaleStatus === 'pending'" class="status-pill pending">
                <Clock :size="13" /> Ожидает проверки
              </span>
              <span v-else class="status-pill rejected">
                <XCircle :size="13" /> Отклонено
              </span>
            </div>

            <div class="card-details">
              <div><strong>Контактное лицо:</strong> {{ user.fullName }}</div>
              <div><strong>Телефон:</strong> {{ user.phone }}</div>
              <div><strong>Email:</strong> {{ user.email }}</div>
              <div v-if="user.legalAddress"><strong>Юр. адрес:</strong> {{ user.legalAddress }}</div>
            </div>

            <div class="card-actions">
              <button
                type="button"
                class="btn-approve"
                @click="emit('decision', { userId: user.id, decision: 'approved' })"
              >
                <CheckCircle2 :size="15" /> Одобрить опт
              </button>
              <button
                v-if="user.wholesaleStatus !== 'rejected'"
                type="button"
                class="btn-reject"
                @click="emit('decision', { userId: user.id, decision: 'rejected' })"
              >
                <XCircle :size="15" /> Отклонить
              </button>
            </div>
          </article>
        </div>
      </template>

      <!-- ПОДВКЛАДКА 2: База одобренных юрлиц (в строчку) + Рассылка -->
      <template v-else>
        <!-- Панель Email-рассылки -->
        <div v-if="isNewsletterOpen" class="newsletter-panel">
          <div class="newsletter-head">
            <div>
              <strong>Массовая Email-рассылка оптовым клиентам</strong>
              <p class="newsletter-sub">
                Получатели:
                <strong>
                  {{
                    selectedUserIds.size > 0
                      ? `выбрано ${selectedUserIds.size} из ${approvedUsers.length}`
                      : `все одобренные (${approvedUsers.length} чел.)`
                  }}
                </strong>
              </p>
            </div>
            <button type="button" class="btn-icon" @click="isNewsletterOpen = false">
              <X :size="16" />
            </button>
          </div>

          <div class="newsletter-fields">
            <div class="control-group" style="width: 100%;">
              <label>Тема письма *</label>
              <input
                v-model="mailSubject"
                type="text"
                class="admin-input"
                style="width: 100%;"
                placeholder="Например: Новое поступление настенных часов — СандринТайм"
              />
            </div>

            <div class="control-group" style="width: 100%;">
              <label>Текст сообщения *</label>
              <textarea
                v-model="mailMessage"
                rows="4"
                class="admin-textarea"
                placeholder="Введите текст письма для партнёров (обращение «Здравствуйте, [Название компании]!» добавится автоматически)..."
              ></textarea>
            </div>

            <div class="attachment-selector">
              <span class="attachment-label">Вложение к письму:</span>

              <div class="attachment-modes">
                <label class="radio-pill" :class="{ active: attachmentMode === 'auto' }">
                  <input v-model="attachmentMode" type="radio" value="auto" />
                  <FileSpreadsheet :size="15" />
                  <span>Авто-прайс с сайта (.xlsx)</span>
                </label>

                <label class="radio-pill" :class="{ active: attachmentMode === 'custom' }">
                  <input v-model="attachmentMode" type="radio" value="custom" />
                  <Paperclip :size="15" />
                  <span>Свой файл Excel</span>
                </label>

                <label class="radio-pill" :class="{ active: attachmentMode === 'none' }">
                  <input v-model="attachmentMode" type="radio" value="none" />
                  <span>Без вложения</span>
                </label>
              </div>

              <div v-if="attachmentMode === 'custom'" class="custom-file-box">
                <input
                  ref="customFileInputRef"
                  type="file"
                  accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                  @change="onCustomFileChange"
                />
                <div v-if="customExcelFile" class="selected-file-chip">
                  <FileSpreadsheet :size="15" style="color: #16a34a;" />
                  <span>{{ customExcelFile.name }}</span>
                  <span class="file-size-hint">({{ (customExcelFile.size / 1024).toFixed(1) }} КБ)</span>
                  <button type="button" class="btn-remove-file" @click="clearCustomFile" title="Убрать файл">
                    <X :size="14" />
                  </button>
                </div>
              </div>
            </div>


            <div v-if="mailFeedback.text" class="mail-feedback" :class="mailFeedback.type">
              {{ mailFeedback.text }}
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 10px;">
              <button
                type="button"
                class="btn-save-order"
                :disabled="isSendingMail"
                style="display: inline-flex; align-items: center; gap: 6px;"
                @click="handleSendNewsletter"
              >
                <Send :size="14" />
                <span>
                  {{
                    isSendingMail
                      ? 'Отправка...'
                      : selectedUserIds.size > 0
                        ? `Отправить выбранным (${selectedUserIds.size})`
                        : `Отправить всем (${approvedUsers.length})`
                  }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Поиск по базе юрлиц -->
        <div class="order-top-filters" style="margin-bottom: 12px;">
          <div class="order-search-wrap">
            <input
              v-model="approvedSearch"
              type="text"
              class="admin-search-input"
              placeholder="Поиск по названию организации, УНП, ФИО, телефону или Email..."
            />
            <button
              v-if="approvedSearch"
              type="button"
              class="btn-clear-order-search"
              @click="approvedSearch = ''"
            >
              <X :size="14" />
            </button>
          </div>
          <span v-if="selectedUserIds.size > 0" class="order-date">
            Выбрано для рассылки: <strong>{{ selectedUserIds.size }}</strong>
            <button
              type="button"
              class="btn-link-clear"
              @click="selectedUserIds = new Set()"
            >
              Сбросить
            </button>
          </span>
        </div>

        <div v-if="filteredApprovedUsers.length === 0" class="empty-box">
          По вашему запросу одобренных юрлиц не найдено.
        </div>

        <!-- Таблица одобренных юрлиц в строчку -->
        <div v-else class="table-responsive">
          <table class="wholesale-table">
            <thead>
              <tr>
                <th style="width: 36px; text-align: center;">
                  <input
                    type="checkbox"
                    :checked="allVisibleSelected"
                    title="Выбрать всех в списке"
                    @change="toggleSelectAllVisible"
                  />
                </th>
                <th>Организация / ИП</th>
                <th>УНП</th>
                <th>Контактное лицо</th>
                <th>Телефон</th>
                <th>Email</th>
                <th>Юр. адрес</th>
                <th style="text-align: right;">Действия</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="user in filteredApprovedUsers"
                :key="user.id"
                :class="{ 'row-selected': isUserSelected(user.id) }"
              >
                <td style="text-align: center;">
                  <input
                    type="checkbox"
                    :checked="isUserSelected(user.id)"
                    @change="toggleUserSelect(user.id)"
                  />
                </td>
                <td>
                  <strong>{{ user.companyName || 'Без названия' }}</strong>
                </td>
                <td>
                  <code class="unp-code">{{ user.unp }}</code>
                </td>
                <td>{{ user.fullName }}</td>
                <td style="white-space: nowrap;">{{ user.phone || '—' }}</td>
                <td>
                  <a :href="`mailto:${user.email}`" class="email-link">{{ user.email }}</a>
                </td>
                <td class="addr-cell">{{ user.legalAddress || '—' }}</td>
                <td style="text-align: right; white-space: nowrap;">
                  <button
                    type="button"
                    class="btn-revoke-mini"
                    title="Отозвать оптовый статус"
                    @click="emit('decision', { userId: user.id, decision: 'rejected' })"
                  >
                    Отозвать опт
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </template>
  </div>
</template>

<style scoped>
.newsletter-panel {
  background-color: #f8fafc;
  border: 1.5px solid #0284c7;
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.newsletter-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.newsletter-sub {
  font-size: 12px;
  color: #475569;
  margin-top: 2px;
}

.newsletter-fields {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.admin-textarea {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1.5px solid #cbd5e1;
  font-family: inherit;
  font-size: 13px;
  color: #0f172a;
  resize: vertical;
  outline: none;
}

.admin-textarea:focus {
  border-color: #0284c7;
}

.checkbox-inline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
  cursor: pointer;
}

.mail-feedback {
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
}

.mail-feedback.success {
  background-color: #dcfce7;
  color: #166534;
}

.mail-feedback.error {
  background-color: #fee2e2;
  color: #b91c1c;
}

.table-responsive {
  width: 100%;
  overflow-x: auto;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background-color: #ffffff;
}

.wholesale-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}

.wholesale-table th {
  background-color: #f8fafc;
  color: #475569;
  font-weight: 700;
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
}

.wholesale-table td {
  padding: 10px 12px;
  border-bottom: 1px solid #f1f5f9;
  color: #0f172a;
  vertical-align: middle;
}

.wholesale-table tbody tr:hover {
  background-color: #f8fafc;
}

.wholesale-table tbody tr.row-selected {
  background-color: #f0f9ff;
}

.unp-code {
  font-family: monospace;
  font-size: 12px;
  font-weight: 700;
  background-color: #f1f5f9;
  padding: 2px 6px;
  border-radius: 5px;
}

.email-link {
  color: #0284c7;
  text-decoration: none;
  font-weight: 600;
}

.email-link:hover {
  text-decoration: underline;
}

.addr-cell {
  max-width: 220px;
  font-size: 12px;
  color: #475569;
}

.btn-revoke-mini {
  padding: 4px 10px;
  border-radius: 7px;
  border: 1px solid #fca5a5;
  background-color: #fff1f2;
  color: #b91c1c;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.btn-revoke-mini:hover {
  background-color: #fee2e2;
}

.btn-link-clear {
  margin-left: 6px;
  background: none;
  border: none;
  color: #0284c7;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
}


.attachment-selector {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.attachment-label {
  font-size: 12px;
  font-weight: 700;
  color: #475569;
}

.attachment-modes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.radio-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 9px;
  border: 1.5px solid #cbd5e1;
  background-color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
}

.radio-pill input[type='radio'] {
  accent-color: #0284c7;
}

.radio-pill.active {
  border-color: #0284c7;
  background-color: #e0f2fe;
  color: #0f172a;
}

.custom-file-box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1.5px dashed #94a3b8;
  background-color: #ffffff;
}

.selected-file-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 7px;
  background-color: #dcfce7;
  color: #166534;
  font-size: 12px;
  font-weight: 700;
}

.file-size-hint {
  font-weight: 500;
  opacity: 0.85;
}

.btn-remove-file {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: #b91c1c;
  cursor: pointer;
  padding: 2px;
}
 
</style>
