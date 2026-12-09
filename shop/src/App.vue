<script setup>
import { watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ref, computed, onMounted, defineAsyncComponent } from 'vue'
import { api } from './services/api.js'
import { useAuth } from './composables/useAuth.js'
import { useCart } from './composables/useCart.js'
import { useSeoMeta } from './composables/useSeoMeta.js'

import Navbar from './components/Navbar.vue'
import ProductCatalog from './components/ProductCatalog.vue'
import ProductModal from './components/ProductModal.vue'
import AuthModal from './components/AuthModal.vue'
import CartDrawer from './components/CartDrawer.vue'
import AccountModal from './components/AccountModal.vue'
import Footer from './components/Footer.vue'
import HomeView from './views/HomeView.vue'
import CategorySidebar from './components/CategorySidebar.vue'
import { ArrowLeft, Settings } from 'lucide-vue-next'
import MobileBottomNav from './components/MobileBottomNav.vue'
import OrderSuccessModal from './components/OrderSuccessModal.vue'

import AboutView from './views/AboutView.vue'
import CooperationView from './views/CooperationView.vue'

import PrivacyPolicyView from './views/PrivacyPolicyView.vue'

const AdminPanel = defineAsyncComponent(() => import('./components/AdminPanel.vue'))

// === Auth Composable ===
const {
  currentUser,
  userOrders,
  userRole,
  isAdmin,
  loadUserOrders,
  setUser,
  handleLogout: authLogout,
  initAuth
} = useAuth()

const isAuthModalOpen = ref(false)
const authModalMode = ref('login')
const isCartOpen = ref(false)
const isAccountOpen = ref(false)
const selectedProduct = ref(null)
const orderSuccessInfo = ref(null)
const pendingCartAction = ref(null)

// === Cart Composable ===
// pendingCartAction — UI-состояние; useCart сообщает о необходимости авторизации через onUnauthorized
// pendingCartAction is UI state; useCart calls onUnauthorized to request auth
const {
  cartItems,
  totalCartCount,
  addProduct,
  addToCart: handleAddToCart,
  repeatOrder,
  updateQty: handleUpdateQty,
  setQty: handleSetQty,
  removeItem: handleRemoveItem,
  clearCart: handleClearCart,
  checkout,
} = useCart({
  currentUser,
  onUnauthorized: (product, quantity) => {
    pendingCartAction.value = { product, quantity }
    openAuth('login')
  },
})
const route = useRoute()
const router = useRouter()


const searchQuery = ref('')
const selectedCategory = ref('')
const selectedSubcategory = ref('')

const handleSelectCategory = (payload) => {
  if (typeof payload === 'string') {
    selectedCategory.value = payload
    selectedSubcategory.value = ''
  } else if (payload && typeof payload === 'object') {
    selectedCategory.value = payload.category || ''
    selectedSubcategory.value = payload.subcategory || ''
  }
  if (route.name !== 'catalog') {
    router.push({ name: 'catalog' })
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}


const openAuth = (mode = 'login') => {
  authModalMode.value = mode
  isAuthModalOpen.value = true
}

const handleAuthSuccess = async (result) => {
  const updatedUser = result?.user || result
  const token = result?.access_token || result?.token
  if (!updatedUser) return

  await setUser(updatedUser, token)

  if (pendingCartAction.value) {
    const { product, quantity } = pendingCartAction.value
    pendingCartAction.value = null
    addProduct(product, quantity)
  }
}

const handleLogout = () => {
  authLogout()
  // Очистка корзины: watch в useCart сохранит пустой массив в localStorage
  // Cart clear: useCart's watch persists the empty array to localStorage
  handleClearCart()
}

const openAccountModal = async () => {
  isAccountOpen.value = true
  await loadUserOrders()
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
  selectedSubcategory.value = ''
}

// Обёртка для шаблона: ProductModal шлёт объект { product, quantity }
// Template wrapper: ProductModal emits { product, quantity }
const handleAddFromModal = ({ product, quantity }) => {
  addProduct(product, quantity)
}

// Обёртка: повтор заказа + открытие корзины (UI-состояние)
// Wrapper: repeat an order + open the cart (UI state)
const handleRepeatOrder = (items) => {
  repeatOrder(items)
  isCartOpen.value = true
}

const handleCheckout = async (orderPayload) => {
  const isEuropost = orderPayload.delivery?.method === 'europost'

  try {
    const createdOrder = await checkout(orderPayload)

    if (currentUser.value) {
      await loadUserOrders()
    }

    orderSuccessInfo.value = {
      isEuropost,
      title: `Заявка №${createdOrder.number} оформлена!`,
      message: isEuropost
        ? 'Заявка отправлена в обработку для уточнения цены доставки.'
        : 'Заявка отправлена в обработку.',
      subtext: isEuropost
        ? 'Вы можете отслеживать статус заявки в личном кабинете. Менеджер свяжется с вами после расчёта стоимости доставки Европочтой.'
        : 'Вы можете отслеживать статус заявки в личном кабинете. Ожидайте звонка менеджера.',
    }

    isCartOpen.value = false
  } catch (err) {
    alert(`Не удалось отправить заявку на сервер: ${err.message}`)
  }
}

const allProducts = ref([])

const openProductModal = (product) => {
  if (!product) return
  selectedProduct.value = product
  if (route.params.sku !== product.sku) {
    router.push({ name: 'product', params: { sku: product.sku } })
  }
}

const closeProductModal = () => {
  selectedProduct.value = null
  if (route.name === 'product') {
    router.push({ name: 'catalog' })
  }
}

const handleSelectVariant = (variantId) => {
  const target = allProducts.value.find((item) => item.id === variantId)
  if (target) {
    openProductModal(target)
  }
}

watch(
  [() => route.params.sku, allProducts],
  ([sku, productsList]) => {
    if (!sku) {
      selectedProduct.value = null
      return
    }
    if (Array.isArray(productsList) && productsList.length > 0) {
      const found = productsList.find(
        (p) => p.sku.toLowerCase() === String(sku).toLowerCase()
      )
      selectedProduct.value = found || null
    }
  },
  { immediate: true }
)

// Динамические SEO/OG-метатеги (карточка товара + заголовки по маршрутам)
// Dynamic SEO/OG meta tags (product card + per-route titles)
useSeoMeta(selectedProduct)

const loadProducts = async () => {
  try {
    const serverProducts = await api.getProducts()
    if (Array.isArray(serverProducts)) {
      allProducts.value = serverProducts
    }
  } catch (err) {
    console.warn('Не удалось загрузить товары:', err.message)
  }
}

onMounted(async () => {
  // Загружаем категории и товары параллельно; корзина уже восстановлена в useCart
  // Load categories & products in parallel; cart is restored by useCart already
  await Promise.all([loadCategories(), loadProducts()])

  // Восстанавливаем пользователя и его заказы через useAuth
  // Restore user + orders via useAuth
  await initAuth()
})

const isAdminPage = computed(() => route.name === 'admin')

const openAdminPanel = () => {
  if (isAdmin.value) {
    router.push({ name: 'admin' })
  }
}

const closeAdminPanel = () => {
  router.push({ name: 'home' })
}

watch(
  [isAdminPage, currentUser],
  ([inAdmin]) => { 
    if (inAdmin && !isAdmin.value) {
      router.replace({ name: 'home' }) 
    }
  },
  { immediate: true }
)

const categories = ref([])

const loadCategories = async () => {
  try {
    const data = await api.getCategories()
    if (Array.isArray(data)) {
      categories.value = data
    }
  } catch (err) {
    console.warn('Не удалось загрузить категории:', err.message)
  }
}

const goToHome = () => {
  resetFilters()
  router.push({ name: 'home' })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToCatalog = () => {
  router.push({ name: 'catalog' })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToAbout = () => {
  router.push({ name: 'about' })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToCooperation = () => {
  router.push({ name: 'cooperation' })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const goToPrivacy = () => {
  router.push({ name: 'privacy' })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(searchQuery, (newVal) => {
  if (newVal.trim() && route.name === 'home') {
    router.push({ name: 'catalog' })
  }
})
</script>



<template>
  <div class="app-layout">

    <button
      v-if="isAdmin"
      type="button"
      class="btn-admin-nav"
      style="display: inline-flex; align-items: center; gap: 6px;"
      @click="isAdminPage ? closeAdminPanel() : openAdminPanel()"
    >
      <template v-if="isAdminPage">
        <ArrowLeft :size="15" />
        <span>Вернуться в магазин</span>
      </template>
      <template v-else>
        <Settings :size="15" />
        <span>Админ-панель</span>
      </template>
    </button>


    <Navbar 
      :key="'nav-' + (currentUser?.role || 'guest')"
      :cart-count="totalCartCount"
      :current-user="currentUser"
      :categories="categories"
      @open-auth="openAuth" 
      @open-account="openAccountModal"
      @logout="handleLogout"
      @open-cart="isCartOpen = true"
      @update-search="searchQuery = $event"
      @select-category="handleSelectCategory"
      @go-home="goToHome"
      @go-catalog="goToCatalog"
      @go-about="goToAbout"
      @go-cooperation="goToCooperation"
    />




    <AuthModal 
      :is-open="isAuthModalOpen" 
      :initial-mode="authModalMode"
      @close="isAuthModalOpen = false; pendingCartAction = null"
      @success="handleAuthSuccess"
    />
    
    <main class="main-content">
      <AdminPanel
        v-if="isAdminPage && isAdmin"
        @close="closeAdminPanel"
        @categories-updated="loadCategories"
        @products-updated="loadProducts"
        @catalog-restored="Promise.all([loadCategories(), loadProducts()])"
      />


    <div v-else class="shop-shell">
      <CategorySidebar
        v-if="route.name === 'catalog' || route.name === 'product'"
        :categories="categories"
        :selected-category="selectedCategory"
        :selected-subcategory="selectedSubcategory"
        @select-category="handleSelectCategory"
      />

      <div class="shop-content-area">
        <HomeView
          v-if="route.name === 'home'"
          :categories="categories"
          :products="allProducts"
          :current-user="currentUser"
          @go-catalog="goToCatalog"
          @go-about="goToAbout"
          @go-cooperation="goToCooperation"
          @select-category="handleSelectCategory"
          @open-auth="openAuth"
          @open-account="openAccountModal"
          @select-product="openProductModal"
        />

        <AboutView
          v-else-if="route.name === 'about'"
          @go-catalog="goToCatalog"
          @go-cooperation="goToCooperation"
          @open-auth="openAuth"
        />

        <CooperationView
          v-else-if="route.name === 'cooperation'"
          :current-user="currentUser"
          @open-auth="openAuth"
          @open-account="openAccountModal"
          @go-catalog="goToCatalog"
        />

        <PrivacyPolicyView
          v-else-if="route.name === 'privacy'"
          @go-catalog="goToCatalog"
          @go-home="goToHome"
        />

        <ProductCatalog 
          v-else
          :products="allProducts"
          :user-role="userRole"
          :current-user="currentUser"
          :cart-items="cartItems"
          :search-query="searchQuery"
          :selected-category="selectedCategory"
          :selected-subcategory="selectedSubcategory"
          @update-search="searchQuery = $event"
          @select-product="openProductModal"
          @add-to-cart="handleAddToCart"
          @update-qty="handleUpdateQty"
          @set-qty="handleSetQty"
          @reset-filters="resetFilters"
        />
      </div>
    </div>

    </main>



    <!-- Модальное окно подробного просмотра товара -->
    <ProductModal
      :product="selectedProduct"
      :user-role="userRole"
      :cart-items="cartItems"
      @select-variant="handleSelectVariant"
      @close="closeProductModal"
      @add-to-cart="handleAddFromModal"
    />

    <AccountModal
      :is-open="isAccountOpen"
      :current-user="currentUser"
      :orders="userOrders"
      @close="isAccountOpen = false"
      @logout="handleLogout"
      @repeat-order="handleRepeatOrder"
      @user-updated="handleAuthSuccess"
    />

    <CartDrawer 
      :is-open="isCartOpen"
      :items="cartItems"
      :user-role="userRole"
      :current-user="currentUser"
      @close="isCartOpen = false"
      @update-qty="handleUpdateQty"
      @set-qty="handleSetQty"
      @remove-item="handleRemoveItem"
      @clear-cart="handleClearCart"
      @checkout="handleCheckout"
    />

      <Footer 
        @select-category="handleSelectCategory"
        @open-auth="openAuth"
        @open-cart="isCartOpen = true"
        @go-about="goToAbout"
        @go-cooperation="goToCooperation"
        @go-privacy="goToPrivacy"
      />


    <MobileBottomNav
      v-if="!isAdminPage"
      :cart-count="totalCartCount"
      :current-user="currentUser"
      :is-cart-open="isCartOpen"
      :is-account-open="isAccountOpen"
      :is-auth-open="isAuthModalOpen"
      @go-home="goToHome"
      @go-catalog="goToCatalog"
      @open-cart="isCartOpen = true"
      @open-account="openAccountModal"
      @open-auth="openAuth"
    />


    <!-- Всплывающее окно об успешной отправке заявки -->
    <OrderSuccessModal
      :info="orderSuccessInfo"
      @close="orderSuccessInfo = null"
    />
  </div>
</template>




<style>
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body,
#app {
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  overflow-x: clip;
}


body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: linear-gradient(135deg, #A3D2F9 0%, #D4EAFC 50%, #89C2F5 100%);
  background-attachment: fixed;
  color: #0f172a;
  line-height: 1.5;
}

.app-layout {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  width: 100%;
   padding-top: 28px;
}


.main-content {
  flex: 1;
  width: 100%;
  padding-top: 28px;
  padding-bottom: 48px;
}

.btn-admin-nav {
  height: 38px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1.5px solid #f59e0b;
  background-color: #fef3c7;
  color: #92400e;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-admin-nav:hover {
  background-color: #f59e0b;
  color: #ffffff;
}

.shop-shell {
  max-width: 1520px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: flex-start;
  gap: 24px;
}

.shop-content-area {
  flex: 1;
  min-width: 0;
}

/* Убираем лишние боковые поля у внутренних страниц на ПК, т.к. их задаёт .shop-shell */
@media (min-width: 961px) {
  .shop-content-area .home-page,
  .shop-content-area .catalog-section {
    padding-left: 0;
    padding-right: 0;
    padding-top: 0;
  }
}

@media (max-width: 960px) {
  .shop-shell {
    padding: 0;
    display: block;
  }
}

@media (max-width: 960px) {
  .app-layout {
    padding-bottom: calc(64px + env(safe-area-inset-bottom, 0px));
  }
}

@media (min-width: 961px) {
  .shop-content-area .home-page,
  .shop-content-area .info-page,
  .shop-content-area .catalog-section {
    padding-left: 0;
    padding-right: 0;
    padding-top: 0;
  }
}

</style>
