<script setup>
import { computed, markRaw } from 'vue'
import {
  Building2,
  Package,
  Watch,
  FolderTree,
  Archive,
  FileArchive,
  FileSpreadsheet,
  Rocket,
  ShieldCheck
} from 'lucide-vue-next'

const props = defineProps({
  wholesaleRequests: { type: Array, default: () => [] },
  allOrders: { type: Array, default: () => [] },
  allProducts: { type: Array, default: () => [] },
  allCategories: { type: Array, default: () => [] },
  ordersTotalCount: { type: Number, default: 0 },
  archiveTotalCount: { type: Number, default: 0 }
})

const emit = defineEmits(['navigate'])

const pendingWholesaleCount = computed(() => {
  return props.wholesaleRequests.filter((u) => u.wholesaleStatus === 'pending').length
})

const outOfStockCount = computed(() => {
  return props.allProducts.filter((p) => (p.stock ?? 0) <= 0).length
})

const adminSections = computed(() => [
  {
    id: 'wholesale',
    group: 'Продажи и клиенты',
    icon: markRaw(Building2),
    accent: 'gold',
    title: 'Заявки юрлиц (УНП)',
    description: 'Проверка реквизитов компаний и ИП, одобрение и отключение оптового доступа.',
    badge: pendingWholesaleCount.value > 0 ? `${pendingWholesaleCount.value} новых` : '',
    badgeType: 'urgent',
    meta: `Всего заявок: ${props.wholesaleRequests.length}`
  },
  {
    id: 'orders',
    group: 'Продажи и клиенты',
    icon: markRaw(Package),
    accent: 'blue',
    title: 'Управление заказами',
    description: 'Обработка розничных и оптовых заказов, смена статусов, трек-коды Европочты и архив.',
    badge: props.allOrders.length > 0 ? `${props.allOrders.length} в работе` : '',
    badgeType: 'info',
    meta: `Всего в выборке: ${props.ordersTotalCount || props.allOrders.length}`
  },
  {
    id: 'products',
    group: 'Каталог и склад',
    icon: markRaw(Watch),
    accent: 'emerald',
    title: 'Товары и остатки',
    description: 'Добавление моделей, загрузка фото, быстрое редактирование розничных/оптовых цен и остатков.',
    badge: outOfStockCount.value > 0 ? `Нет на складе: ${outOfStockCount.value}` : '',
    badgeType: 'warn',
    meta: `Позиций в базе: ${props.allProducts.length}`
  },
  {
    id: 'categories',
    group: 'Каталог и склад',
    icon: markRaw(FolderTree),
    accent: 'purple',
    title: 'Категории и подкатегории',
    description: 'Настройка структуры меню каталога, иконок разделов, порядка сортировки и подразделов.',
    badge: '',
    badgeType: 'neutral',
    meta: `Разделов: ${props.allCategories.length}`
  },
  {
    id: 'archive',
    group: 'Продажи и клиенты',
    icon: markRaw(Archive),
    accent: 'slate',
    title: 'Архив выполненных заявок',
    description: 'История завершённых и отменённых заказов с возможностью просмотра и восстановления.',
    badge: '',
    badgeType: 'neutral',
    meta: `В архиве: ${props.archiveTotalCount}`
  },
  {
    id: 'backup',
    group: 'Система и данные',
    icon: markRaw(FileArchive),
    accent: 'indigo',
    title: 'Резервное копирование',
    description: 'Экспорт всего каталога, категорий и фотографий в единый .zip-архив и восстановление.',
    badge: '',
    badgeType: 'neutral',
    meta: 'Формат: .ZIP (БД + uploads)'
  },
  {
    id: 'bulk',
    group: 'Каталог и склад',
    icon: markRaw(FileSpreadsheet),
    accent: 'emerald',
    title: 'Массовые операции (Excel)',
    description: 'Пакетное обновление цен, пополнение или замена остатков и создание новых карточек по шаблону.',
    badge: 'Excel',
    badgeType: 'info',
    meta: 'Импорт / шаблон .XLSX'
  },
  {
  id: 'privacy',
  group: 'Система и данные',
  icon: markRaw(ShieldCheck),
  accent: 'blue',
  title: 'Политика конфиденциальности',
  description: 'Загрузка .docx документа и редактирование текста политики обработки персональных данных (Закон № 99-З).',
  badge: '.DOCX',
  badgeType: 'info',
  meta: 'Страница: /privacy'
  },
])
</script>

<template>
  <div class="admin-hub">
    <div class="hub-kpi-row">
      <div class="kpi-card" @click="emit('navigate', 'wholesale')">
        <span class="kpi-label">Ожидают проверки УНП</span>
        <strong class="kpi-val" :class="{ alert: pendingWholesaleCount > 0 }">
          {{ pendingWholesaleCount }}
        </strong>
      </div>

      <div class="kpi-card" @click="emit('navigate', 'orders')">
        <span class="kpi-label">Активных заказов</span>
        <strong class="kpi-val">{{ allOrders.length }}</strong>
      </div>

      <div class="kpi-card" @click="emit('navigate', 'products')">
        <span class="kpi-label">Товаров в каталоге</span>
        <strong class="kpi-val">{{ allProducts.length }}</strong>
      </div>

      <div class="kpi-card" @click="emit('navigate', 'products')">
        <span class="kpi-label">Закончились на складе</span>
        <strong class="kpi-val" :class="{ warn: outOfStockCount > 0 }">
          {{ outOfStockCount }}
        </strong>
      </div>
    </div>

    <div class="hub-sections-grid">
      <button
        v-for="sec in adminSections"
        :key="sec.id"
        type="button"
        class="hub-module-card"
        @click="emit('navigate', sec.id)"
      >
        <div class="hub-card-top">
          <div class="hub-icon-box" :class="sec.accent">
            <component :is="sec.icon" :size="24" :stroke-width="2.1" />
          </div>
          <span v-if="sec.badge" class="hub-badge" :class="sec.badgeType">
            {{ sec.badge }}
          </span>
        </div>

        <div class="hub-card-group">{{ sec.group }}</div>
        <h2 class="hub-card-title">{{ sec.title }}</h2>
        <p class="hub-card-desc">{{ sec.description }}</p>

        <div class="hub-card-foot">
          <span class="hub-meta">{{ sec.meta }}</span>
          <span class="hub-open-link">Открыть раздел →</span>
        </div>
      </button>

      <div class="hub-future-card">
        <div class="future-icon"><Rocket :size="28" color="#475569" /></div>
        <h3>Новые модули в разработке</h3>
        <p>
          Сюда легко подключатся аналитика продаж, промокоды, выгрузка отчётов,
          управление пользователями и интеграция со складом.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Все стили, относящиеся к .admin-hub, .hub-kpi-row, .kpi-card, .hub-sections-grid и т.д. 
   Переносим сюда из AdminPanel.vue */
.admin-hub {
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.hub-kpi-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
.kpi-card {
  background-color: rgba(255, 255, 255, 0.9);
  border: 1.5px solid #ffffff;
  border-radius: 16px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}
.kpi-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12);
}
.kpi-label {
  font-size: 12.5px;
  font-weight: 700;
  color: #64748b;
}
.kpi-val {
  font-size: 28px;
  font-weight: 900;
  color: #0f172a;
  line-height: 1.1;
}
.kpi-val.alert { color: #dc2626; }
.kpi-val.warn { color: #d97706; }
.hub-sections-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 18px;
}
.hub-module-card {
  text-align: left;
  background-color: #ffffff;
  border: 1.5px solid #e2e8f0;
  border-radius: 20px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.07);
  transition: all 0.2s ease;
}
.hub-module-card:hover {
  border-color: #0f172a;
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.14);
}
.hub-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}
.hub-icon-box {
  width: 50px;
  height: 50px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.hub-icon-box.gold { background-color: #fef3c7; color: #d97706; }
.hub-icon-box.blue { background-color: #e0f2fe; color: #0284c7; }
.hub-icon-box.emerald { background-color: #dcfce7; color: #16a34a; }
.hub-icon-box.purple { background-color: #f3e8ff; color: #7c3aed; }
.hub-icon-box.slate { background-color: #f1f5f9; color: #334155; }
.hub-icon-box.indigo { background-color: #e0e7ff; color: #4338ca; }
.hub-badge {
  font-size: 11.5px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 999px;
}
.hub-badge.urgent { background-color: #fee2e2; color: #b91c1c; }
.hub-badge.info { background-color: #e0f2fe; color: #0369a1; }
.hub-badge.warn { background-color: #fef3c7; color: #92400e; }
.hub-card-group {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #0284c7;
}
.hub-card-title {
  font-size: 19px;
  font-weight: 800;
  color: #0f172a;
}
.hub-card-desc {
  font-size: 13.5px;
  color: #475569;
  line-height: 1.5;
  margin-bottom: 8px;
}
.hub-card-foot {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid #f1f5f9;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.hub-meta {
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
}
.hub-open-link {
  font-size: 13px;
  font-weight: 800;
  color: #0f172a;
}
.hub-module-card:hover .hub-open-link { color: #0284c7; }
.hub-future-card {
  background-color: rgba(255, 255, 255, 0.55);
  border: 2px dashed #94a3b8;
  border-radius: 20px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  color: #475569;
}
.hub-future-card h3 {
  font-size: 16px;
  font-weight: 800;
  color: #334155;
}
.hub-future-card p {
  font-size: 13px;
  line-height: 1.5;
}
@media (max-width: 900px) {
  .hub-kpi-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 540px) {
  .hub-kpi-row { grid-template-columns: 1fr; }
}
</style>