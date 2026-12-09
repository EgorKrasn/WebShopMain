<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  Settings,
  RefreshCw,
  ArrowUpRight,
  ArrowLeft
} from 'lucide-vue-next'

import AdminHub from './admin/AdminHub.vue'
import AdminWholesaleTab from './admin/AdminWholesaleTab.vue'
import AdminOrdersTab from './admin/AdminOrdersTab.vue'
import AdminArchiveTab from './admin/AdminArchiveTab.vue'
import AdminProductsTab from './admin/AdminProductsTab.vue'
import AdminCategoriesTab from './admin/AdminCategoriesTab.vue'
import AdminBackupTab from './admin/AdminBackupTab.vue'
import AdminBulkTab from './admin/AdminBulkTab.vue'
import AdminPrivacyTab from './admin/AdminPrivacyTab.vue'

import { useAdminData } from '../composables/useAdminData.js'

const emit = defineEmits(['close', 'categories-updated', 'products-updated', 'catalog-restored'])

const route = useRoute()
const router = useRouter()

const activeTab = computed({
  get() {
    return route.params.section ? String(route.params.section) : 'menu'
  },
  set(newSection) {
    if (!newSection || newSection === 'menu') {
      router.push({ name: 'admin' })
    } else {
      router.push({ name: 'admin', params: { section: newSection } })
    }
  }
})

// Все данные и действия теперь в composable
const {
  isLoading,
  actionMessage,
  errorMessage,
  wholesaleRequests,
  allOrders,
  archiveOrders,
  allProducts,
  allCategories,
  orderDrafts,
  productQuickDrafts,
  ordersTotalCount,
  hasMoreOrders,
  isLoadingMoreOrders,
  archiveTotalCount,
  hasMoreArchive,
  isLoadingMoreArchive,
  showToast,
  setError,
  loadAdminData,
  handleWholesaleDecision,
  fetchOrdersList,
  fetchArchiveList,
  saveOrderChanges,
  handleDeleteOrder,
  handleProductsUpdated,
  handleCategoriesUpdated,
  handleCatalogRestored,
} = useAdminData(emit)

// Поиск заголовка текущей секции
const activeSectionTitle = computed(() => {
  const titles = {
    wholesale: 'Заявки юрлиц (УНП)',
    orders: 'Управление заказами',
    products: 'Товары и остатки',
    categories: 'Категории и подкатегории',
    archive: 'Архив заявок',
    backup: 'Резервное копирование',
    bulk: 'Массовые операции',
    privacy: 'Политика конфиденциальности (Закон № 99-З)'
  }
  return titles[activeTab.value] || ''
})

onMounted(() => {
  loadAdminData()
})
</script>

<template>
  <section class="admin-container">
    <div class="admin-top-bar">
      <div>
        <div v-if="activeTab !== 'menu'" class="admin-breadcrumbs">
          <button type="button" class="crumb-link" @click="activeTab = 'menu'">
            Главное меню
          </button>
          <span class="crumb-sep">/</span>
          <span class="crumb-current">{{ activeSectionTitle }}</span>
        </div>
        <h1 class="admin-title" style="display: flex; align-items: center; gap: 10px;">
          <Settings v-if="activeTab === 'menu'" :size="24" color="#A3D2F9" />
          <span>{{ activeTab === 'menu' ? 'Центр управления «СандринТайм»' : activeSectionTitle }}</span>
        </h1>
        <p class="admin-subtitle">
          {{
            activeTab === 'menu'
              ? 'Выберите нужный раздел для работы с магазином, клиентами и складом'
              : 'Управление выбранным разделом панели администратора'
          }}
        </p>
      </div>

      <div class="admin-top-actions">
        <button
          v-if="activeTab !== 'menu'"
          type="button"
          class="btn-back-menu"
          @click="activeTab = 'menu'"
        >
          <ArrowLeft :size="15" />
          <span>В меню админки</span>
        </button>
        <button type="button" class="btn-refresh" :disabled="isLoading" @click="loadAdminData">
          <RefreshCw :size="15" />
          <span>Обновить</span>
        </button>
        <button type="button" class="btn-back-store" @click="emit('close')">
          <span>В магазин</span>
          <ArrowUpRight :size="15" />
        </button>
      </div>
    </div>

    <div v-if="actionMessage" class="admin-toast">{{ actionMessage }}</div>
    <div v-if="errorMessage" class="admin-error">{{ errorMessage }}</div>

    <div v-if="isLoading" class="admin-loading">Загрузка данных...</div>

    <AdminHub
      v-else-if="activeTab === 'menu'"
      :wholesale-requests="wholesaleRequests"
      :all-orders="allOrders"
      :all-products="allProducts"
      :all-categories="allCategories"
      :orders-total-count="ordersTotalCount"
      :archive-total-count="archiveTotalCount"
      @navigate="activeTab = $event"
    />

    <AdminWholesaleTab
      v-else-if="activeTab === 'wholesale'"
      :requests="wholesaleRequests"
      @decision="handleWholesaleDecision"
    />

    <AdminOrdersTab
      v-else-if="activeTab === 'orders'"
      :orders="allOrders"
      :order-drafts="orderDrafts"
      :has-more="hasMoreOrders"
      :is-loading-more="isLoadingMoreOrders"
      @save-order="saveOrderChanges"
      @delete-order="handleDeleteOrder"
      @load-more="fetchOrdersList(false)"
    />

    <AdminArchiveTab
      v-else-if="activeTab === 'archive'"
      :orders="archiveOrders"
      :order-drafts="orderDrafts"
      :has-more="hasMoreArchive"
      :is-loading-more="isLoadingMoreArchive"
      @save-order="saveOrderChanges"
      @delete-order="handleDeleteOrder"
      @load-more="fetchArchiveList(false)"
    />

    <AdminProductsTab
      v-else-if="activeTab === 'products'"
      :products="allProducts"
      :categories="allCategories"
      :quick-drafts="productQuickDrafts"
      @updated="handleProductsUpdated"
      @toast="showToast"
      @error="setError"
    />

    <AdminBulkTab
      v-else-if="activeTab === 'bulk'"
      :products="allProducts"
      :categories="allCategories"
      @updated="handleProductsUpdated"
      @toast="showToast"
      @error="setError"
    />

    <AdminCategoriesTab
      v-else-if="activeTab === 'categories'"
      :categories="allCategories"
      @updated="handleCategoriesUpdated"
      @toast="showToast"
      @error="setError"
    />

    <AdminBackupTab
      v-else-if="activeTab === 'backup'"
      :categories-count="allCategories.length"
      :products-count="allProducts.length"
      @restored="handleCatalogRestored"
      @toast="showToast"
      @error="setError"
    />

    <AdminPrivacyTab
      v-else-if="activeTab === 'privacy'"
      @toast="showToast"
      @error="setError"
    />
  </section>
</template>

<style scoped>
.admin-container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 24px 16px 48px;
  color: #0f172a;
}

.admin-top-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding: 18px 22px;
  background-color: #0f172a;
  color: #ffffff;
  border-radius: 18px;
}

.admin-title {
  font-size: 22px;
  font-weight: 800;
}

.admin-subtitle {
  font-size: 13px;
  color: #94a3b8;
  margin-top: 2px;
}

.admin-top-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-refresh,
.btn-back-store {
  height: 38px;
  padding: 0 14px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-refresh {
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.btn-back-store {
  border: none;
  background-color: #A3D2F9;
  color: #0f172a;
}

.admin-toast {
  padding: 12px 16px;
  border-radius: 12px;
  background-color: #dcfce7;
  border: 1px solid #22c55e;
  color: #166534;
  font-weight: 700;
  margin-bottom: 16px;
}

.admin-error {
  padding: 12px 16px;
  border-radius: 12px;
  background-color: #fee2e2;
  border: 1px solid #ef4444;
  color: #b91c1c;
  font-weight: 700;
  margin-bottom: 16px;
}

.admin-loading {
  padding: 40px;
  text-align: center;
  background-color: #ffffff;
  border-radius: 16px;
  border: 1px dashed #cbd5e1;
  color: #64748b;
  font-size: 15px;
}

.admin-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  margin-bottom: 6px;
}

.crumb-link {
  background: transparent;
  border: none;
  padding: 0;
  color: #A3D2F9;
  font-weight: 700;
  cursor: pointer;
}

.crumb-link:hover {
  text-decoration: underline;
}

.crumb-sep {
  color: #64748b;
}

.crumb-current {
  color: #cbd5e1;
}

.btn-back-menu {
  height: 38px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1.5px solid #A3D2F9;
  background-color: rgba(163, 210, 249, 0.15);
  color: #A3D2F9;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-back-menu:hover {
  background-color: #A3D2F9;
  color: #0f172a;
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

.kpi-val.alert {
  color: #dc2626;
}

.kpi-val.warn {
  color: #d97706;
}


.hub-module-card:hover {
  border-color: #0f172a;
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.14);
}

.hub-module-card:hover .hub-open-link {
  color: #0284c7;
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
  .hub-kpi-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 540px) {
  .hub-kpi-row {
    grid-template-columns: 1fr;
  }
}
</style>
