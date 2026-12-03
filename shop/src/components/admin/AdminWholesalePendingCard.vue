<script setup>
import { Clock, CheckCircle2, XCircle } from 'lucide-vue-next'

defineProps({
  user: { type: Object, required: true }
})

const emit = defineEmits(['decision'])
</script>

<template>
  <article class="admin-card" :class="{ 'is-pending': user.wholesaleStatus === 'pending' }">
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
      <button type="button" class="btn-approve" @click="emit('decision', { userId: user.id, decision: 'approved' })">
        <CheckCircle2 :size="15" /> Одобрить опт
      </button>
      <button v-if="user.wholesaleStatus !== 'rejected'" type="button" class="btn-reject" @click="emit('decision', { userId: user.id, decision: 'rejected' })">
        <XCircle :size="15" /> Отклонить
      </button>
    </div>
  </article>
</template>