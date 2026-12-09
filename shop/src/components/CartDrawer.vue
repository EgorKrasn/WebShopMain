<script setup>
import { ref, reactive, computed, watch } from 'vue'
import {
  ArrowLeft,
  X,
  Building2,
  Package,
  Watch,
  AlertTriangle,
  FileSpreadsheet,
  ArrowRight,
  Handshake,
  Store,
  Mail,
  Check,
  Loader2
} from 'lucide-vue-next'
import ConsentCheckbox from './ConsentCheckbox.vue'
import CartItemRow from './cart/CartItemRow.vue'
import EuropostWarningModal from './cart/EuropostWarningModal.vue'
import { useCartTotals } from '../composables/useCartTotals.js'
import { useWholesaleMin } from '../composables/useWholesaleMin.js'
import { useCartSmeta } from '../composables/useCartSmeta.js'
import { formatPrice } from '../utils/format.js'

// Временное отключение самовывоза (переключить на false для возврата)
// Temporary pickup disabling (set to false to re-enable)
const IS_PICKUP_DISABLED = true

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  items: {
    type: Array,
    default: () => []
  },
  userRole: {
    type: String,
    default: 'retail'
  },
  currentUser: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'update-qty', 'set-qty', 'remove-item', 'clear-cart', 'checkout'])


const step = ref('cart')
const personalDataConsent = ref(false)

// Состояние предупредительного окна об оплате через Европочту
const isWarningModalOpen = ref(false)
const pendingOrderPayload = ref(null)

const orderForm = reactive({
  deliveryMethod: 'europost', // 'europost' или 'pickup'
  fullName: '',
  phone: '',
  city: '',
  europostOffice: '',
  companyName: '',
  unp: '',
  comment: ''
})

const formError = ref('')

const isWholesale = computed(() => props.userRole === 'wholesale')
// Для юрлиц выбор Европочты отключаем — доставка обсуждается с менеджером
// For wholesale users Europost is disabled — delivery agreed with manager
const isEuropost = computed(
  () => !isWholesale.value && orderForm.deliveryMethod === 'europost',
)

// === Расчёты корзины / Cart totals ===
const itemsRef = computed(() => props.items)
const {
  getUnitPrice,
  totalCount,
  retailTotal,
  productsTotal,
  wholesaleSavings,
  grandTotal,
} = useCartTotals(itemsRef, isWholesale)

// === Минимальные партии / Min wholesale quantities ===
const {
  getMinWholesaleQty,
  getMissingWholesaleQty,
  hasUnmetWholesaleMin,
} = useWholesaleMin(itemsRef, isWholesale)


const syncUserData = () => {
  if (props.currentUser) {
    orderForm.fullName = props.currentUser.contactName || props.currentUser.name || ''
    if (props.currentUser.role === 'wholesale') {
      orderForm.companyName = props.currentUser.name || ''
      orderForm.unp = props.currentUser.unp || ''
    }
  }
}

watch(
  () => props.isOpen,
  (opened) => {
    if (opened) {
      step.value = 'cart'
      formError.value = ''
      isWarningModalOpen.value = false
      personalDataConsent.value = false
      if (IS_PICKUP_DISABLED) {
        orderForm.deliveryMethod = 'europost'
      }
      syncUserData()
    }
  }
)

const goToCheckout = () => {
  if (hasUnmetWholesaleMin.value) return
  formError.value = ''
  syncUserData()
  step.value = 'checkout'
}

const prepareOrder = () => {
  formError.value = ''

  // Защита от выбора отключённого самовывоза через DevTools
  // Guard against selecting disabled pickup via DevTools
  if (!isWholesale.value && IS_PICKUP_DISABLED && orderForm.deliveryMethod === 'pickup') {
    orderForm.deliveryMethod = 'europost'
    formError.value = 'Самовывоз временно недоступен. Выбрана доставка Европочтой.'
    return
  }

  // Для Европочты требуем полные ФИО (минимум 3 слова) и отделение
  if (isEuropost.value) {
    const nameParts = orderForm.fullName.trim().split(/\s+/)
    if (!(nameParts.length >= 3)) {
      formError.value = 'Для Европочты укажите Фамилию, Имя и Отчество полностью (как в паспорте)'
      return
    }
    if (!orderForm.city.trim() || !orderForm.europostOffice.trim()) {
      formError.value = 'Укажите город и номер/адрес отделения Европочты'
      return
    }
  }

  if (!orderForm.phone.trim()) {
    formError.value = 'Укажите актуальный номер телефона'
    return
  }

  if (!personalDataConsent.value) {
    formError.value = 'Подтвердите согласие на обработку персональных данных'
    return
  }


  const payload = {
    personal_data_consent: personalDataConsent.value,
    role: props.userRole,
    recipient: {
      full_name: orderForm.fullName.trim(),
      phone: orderForm.phone.trim()
    },
    ...(isWholesale.value && {
      legal_entity: {
        company_name: orderForm.companyName.trim(),
        unp: orderForm.unp.replace(/\D/g, '')
      }
    }),
    delivery: isWholesale.value
      ? {
          method: 'manager',
          address: 'Обсуждается с менеджером',
          cost_byn: 0
        }
      : isEuropost.value
        ? {
            method: 'europost',
            city: orderForm.city.trim(),
            office: orderForm.europostOffice.trim(),
            cost_byn: 0
          }
        : {
            method: 'pickup',
            address: ' - ',
            cost_byn: 0
          },
    payment_method: isWholesale.value ? 'manager' : isEuropost.value ? 'europost_cod' : 'pickup_cod',

    comment: orderForm.comment.trim() || null,
    products_total_byn: Number(productsTotal.value.toFixed(2)),
    total_byn: Number(grandTotal.value.toFixed(2)),
    items: props.items.map((item) => ({
      product_id: item.id,
      sku: item.sku,
      name: item.name,
      quantity: item.quantity,
      unit_price: getUnitPrice(item)
    }))
  }

  // Если выбрана Европочта — показываем предупредительное окно об оплате и паспорте
  if (isEuropost.value) {
    pendingOrderPayload.value = payload
    isWarningModalOpen.value = true
    return
  }

  // Если самовывоз — сразу отправляем заявку
  console.log('Отправка заявки (Самовывоз) на Python API (/api/orders):', payload)
  emit('checkout', payload)
}

const confirmFinalOrder = () => {
  if (!pendingOrderPayload.value) return
  console.log('Отправка заявки (Европочта) на Python API (/api/orders):', pendingOrderPayload.value)
  const submittedPayload = pendingOrderPayload.value
  isWarningModalOpen.value = false
  pendingOrderPayload.value = null
  emit('checkout', submittedPayload)
}


// Excel-смета для оптовиков (сборка, скачивание, отправка на email)
// Wholesale Excel estimate (build, download, email)
const currentUserRef = computed(() => props.currentUser)
const {
  emailState: smetaEmailState,
  emailMessage: smetaEmailMessage,
  exportToExcel: exportCartToExcel,
  emailToUser: emailCartSmetaToUser,
} = useCartSmeta({
  items: itemsRef,
  isWholesale,
  currentUser: currentUserRef,
  productsTotal,
  getUnitPrice,
})


</script>


<template>
  <Transition name="fade">
    <div v-if="isOpen" class="cart-backdrop" @click="emit('close')"></div>
  </Transition>

  <Transition name="slide-right">
    <aside v-if="isOpen" class="cart-drawer">
      <div class="cart-header">
        <div class="cart-header-left">
          <button v-if="step === 'checkout'" type="button" class="btn-back-step" @click="step = 'cart'">
            <ArrowLeft :size="16" />
          </button>

          <h2 class="cart-title">{{ step === 'cart' ? 'Корзина' : 'Оформление заявки' }}</h2>
          <span v-if="step === 'cart'" class="cart-count-pill">{{ totalCount }} шт.</span>
        </div>

        <div class="cart-header-actions">
          <button
            v-if="step === 'cart' && items.length > 0"
            type="button"
            class="btn-clear-cart"
            @click="emit('clear-cart')"
            title="Удалить все товары из корзины"
          >
            Очистить
          </button>
          <button type="button" class="cart-close" @click="emit('close')" aria-label="Закрыть">
            <X :size="18" />
          </button>

        </div>
      </div>


      <div class="price-mode-banner" :class="{ wholesale: isWholesale }">
        <span v-if="isWholesale" style="display: inline-flex; align-items: center; gap: 6px;">
          <Building2 :size="15" /> Активен <strong>оптовый прайс</strong> (УНП) • Оплата при получении
        </span>
        <span v-else style="display: inline-flex; align-items: center; gap: 6px;">
          <Package :size="15" /> Доставка <strong>Европочтой</strong> или <strong>Самовывоз</strong> • Оплата при получении
        </span>
      </div>


      <div v-if="items.length === 0" class="cart-empty">
        <div class="empty-icon"><Watch :size="48" :stroke-width="1.5" color="#94a3b8" /></div>

        <h3>В корзине пока пусто</h3>
        <p>Выберите наручные, настенные или умные часы в каталоге.</p>
        <button type="button" class="btn-back-catalog" @click="emit('close')">Перейти в каталог</button>
      </div>

      <div v-else-if="step === 'cart'" class="checkout-wrapper">
        <div class="cart-body">
          <ul class="cart-list">
            <CartItemRow
              v-for="item in items"
              :key="item.id"
              :item="item"
              :is-wholesale="isWholesale"
              :unit-price="getUnitPrice(item)"
              :line-total="getUnitPrice(item) * item.quantity"
              :retail-line-total="item.retailPrice * item.quantity"
              :missing-qty="getMissingWholesaleQty(item)"
              :min-qty="getMinWholesaleQty(item)"
              @remove="emit('remove-item', $event)"
              @update-qty="emit('update-qty', $event)"
              @set-qty="emit('set-qty', $event)"
            />
          </ul>
        </div>
        <div class="cart-footer">
          <div v-if="hasUnmetWholesaleMin" class="footer-min-warning" style="display: flex; align-items: center; gap: 6px;">
            <AlertTriangle :size="16" style="flex-shrink: 0;" />
            <span>Чтобы оформить оптовую заявку, наберите минимальную партию по всем позициям.</span>
          </div>

          <div class="summary-row total">
            <span>Сумма товаров:</span>
            <span class="total-amount">{{ formatPrice(productsTotal) }} BYN</span>
          </div>

          <div v-if="isWholesale" class="smeta-actions-row">
            <button
              type="button"
              class="btn-export-smeta"
              @click="exportCartToExcel"
            >
              <FileSpreadsheet :size="16" />
              <span>Скачать смету</span>
            </button>

            <button
              v-if="currentUser?.email"
              type="button"
              class="btn-email-smeta"
              :class="{ sent: smetaEmailState === 'sent', error: smetaEmailState === 'error' }"
              :disabled="smetaEmailState === 'sending'"
              @click="emailCartSmetaToUser"
              :title="`Отправить смету на ${currentUser.email}`"
            >
              <Loader2 v-if="smetaEmailState === 'sending'" :size="16" class="spin-icon" />
              <Check v-else-if="smetaEmailState === 'sent'" :size="16" />
              <Mail v-else :size="16" />
              <span>
                {{
                  smetaEmailState === 'sending'
                    ? 'Отправка...'
                    : smetaEmailMessage || 'На Email'
                }}
              </span>
            </button>
          </div>


          <button
            type="button"
            class="btn-checkout"
            style="display: inline-flex; align-items: center; justify-content: center; gap: 6px;"
            :disabled="hasUnmetWholesaleMin"
            @click="goToCheckout"
          >
            <span v-if="hasUnmetWholesaleMin">Не набрана мин. оптовая партия</span>
            <template v-else>
              <span>Перейти к оформлению</span>
              <ArrowRight :size="17" />
            </template>
          </button>
        </div>


      </div>

      <form v-else class="checkout-wrapper" @submit.prevent="prepareOrder">
        <div class="cart-body checkout-scroll">
          
          <!-- Для ЮРЛИЦ: предупредительная табличка вместо выбора доставки -->
          <div v-if="isWholesale" class="wholesale-delivery-notice">
            <div class="notice-icon"><Handshake :size="22" color="#0284c7" /></div>
            <div class="notice-content">
              <strong>Условия доставки и оплаты для юрлиц и ИП</strong>
              <p>Способы получения, сроки отгрузки и условия оплаты оптового заказа обсуждаются индивидуально с менеджером после получения заявки.</p>
            </div>
          </div>

          <!-- Для ФИЗЛИЦ: выбор способа получения (Европочта или Самовывоз) -->
          <div v-else class="form-section">
            <h3 class="section-heading">1. Способ получения заказа</h3>
              <label
                class="radio-card"
                :class="{
                  selected: orderForm.deliveryMethod === 'pickup' && !IS_PICKUP_DISABLED,
                  disabled: IS_PICKUP_DISABLED
                }"
              >
                <input
                  type="radio"
                  v-model="orderForm.deliveryMethod"
                  value="pickup"
                  class="hidden-radio"
                  :disabled="IS_PICKUP_DISABLED"
                />
                <div class="radio-info">
                  <span class="radio-title">
                    <Store :size="15" style="vertical-align: -2px; margin-right: 4px;" /> Самовывоз
                    <span v-if="IS_PICKUP_DISABLED" class="radio-badge-disabled">Временно недоступно</span>
                  </span>
                  <span class="radio-desc"> - </span>
                </div>
                <span class="radio-check">{{ orderForm.deliveryMethod === 'pickup' && !IS_PICKUP_DISABLED ? '●' : '○' }}</span>
              </label>
          </div>

          <!-- Предупреждение в форме только для физлиц при выборе Европочты -->
          <div v-if="isEuropost" class="europost-alert">
            <div class="alert-icon"><AlertTriangle :size="20" color="#d97706" /></div>
            <div class="alert-text">
              <strong>Оплата и выдача через Европочту:</strong>
              <p>Оплата производится при получении посылки в отделении Европочты. Выдача строго по паспорту.</p>
            </div>
          </div>

          <!-- Контактные данные (для юрлица это единственный блок полей) -->
          <div class="form-section">
            <h3 class="section-heading">
              {{ isWholesale ? 'Контактная информация представителя' : isEuropost ? '2. Данные получателя (как в паспорте)' : '2. Контактные данные' }}
            </h3>
            <div class="field-group">
              <label>
                {{ isEuropost ? 'Фамилия, Имя и Отчество полностью *' : 'Контактное лицо (Имя или ФИО) *' }}
              </label>
              <input 
                v-model="orderForm.fullName" 
                type="text" 
                :placeholder="isEuropost ? 'Иванов Иван Иванович' : 'Иван Иванов'" 
                required 
              />
              <span v-if="isEuropost" class="field-note">
                Указывайте строго как в паспорте — выдача в отделении по документу.
              </span>
            </div>

            <div class="field-group">
              <label>Актуальный номер телефона *</label>
              <input 
                v-model="orderForm.phone" 
                type="tel" 
                placeholder="+375 (29) 123-45-67" 
                required 
              />
              <span v-if="isEuropost" class="field-note">
                На этот номер придут SMS-уведомления о прибытии посылки.
              </span>
            </div>
          </div>

          <!-- Поля отделения Европочты (только для физлиц при выборе Европочты) -->
          <div v-if="isEuropost" class="form-section">
            <h3 class="section-heading">3. Отделение Европочты</h3>
            <div class="field-group">
              <label>Город / населённый пункт *</label>
              <input v-model="orderForm.city" type="text" placeholder="Например: Минск, Логойск, Брест..." required />
            </div>
            <div class="field-group">
              <label>Номер и адрес отделения Европочты *</label>
              <input v-model="orderForm.europostOffice" type="text" placeholder="Например: ОПС №124, ул. Притыцкого, 29" required />
            </div>
          </div>

          <div class="form-section">
            <div class="field-group">
              <label>Комментарий к заявке</label>
              <input v-model="orderForm.comment" type="text" placeholder="Удобное время звонка или пожелания..." />
            </div>
          </div>
          <ConsentCheckbox v-model="personalDataConsent" />

          <div v-if="formError" class="checkout-error">{{ formError }}</div>
        </div>

        <div class="cart-footer">
          <div class="summary-row small">
            <span>Товары ({{ totalCount }} шт.):</span>
            <span>{{ formatPrice(productsTotal) }} BYN</span>
          </div>
          <div class="summary-row small">
            <span>{{ isWholesale ? 'Способ получения:' : isEuropost ? 'Пересылка Европочтой:' : 'Самовывоз:' }}</span>
            <span>{{ isWholesale ? 'Обсуждается с менеджером' : isEuropost ? 'Уточняется менеджером' : 'Бесплатно' }}</span>
          </div>
          <div class="summary-row total">
            <span>{{ isWholesale || isEuropost ? 'Сумма товаров:' : 'Итого при получении:' }}</span>
            <span class="total-amount">{{ formatPrice(productsTotal) }} BYN</span>
          </div>
          <button type="submit" class="btn-checkout">Оформить заявку</button>
        </div>
      </form>


      <EuropostWarningModal
        v-if="isWarningModalOpen"
        :order-form="orderForm"
        :products-total="productsTotal"
        @cancel="isWarningModalOpen = false"
        @confirm="confirmFinalOrder"
      />
    </aside>
  </Transition>
</template>




<style scoped>
.cart-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(3px);
  z-index: 250;
}

.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 480px;
  max-width: 100vw;
  background-color: #ffffff;
  color: #0f172a;
  z-index: 300;
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 30px rgba(15, 23, 42, 0.25);
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background-color: #0f172a;
  color: #ffffff;
}

.cart-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-back-step {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid rgba(163, 210, 249, 0.4);
  background: rgba(163, 210, 249, 0.12);
  color: #A3D2F9;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex; 
  align-items: center; 
  justify-content: center;
}

.btn-back-step:hover {
  background: #A3D2F9;
  color: #0f172a;
}

.cart-title {
  font-size: 18px;
  font-weight: 800;
}

.cart-count-pill {
  background-color: #A3D2F9;
  color: #0f172a;
  font-size: 12px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
}

.cart-close {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent;
  color: #ffffff;
  font-size: 16px;
  cursor: pointer;
  display: inline-flex; 
  align-items: center; 
  justify-content: center;
}

.cart-close:hover {
  background-color: rgba(255, 255, 255, 0.12);
}

.price-mode-banner {
  padding: 9px 20px;
  background-color: #f1f5f9;
  border-bottom: 1px solid #e2e8f0;
  font-size: 12px;
  color: #334155;
}

.price-mode-banner.wholesale {
  background-color: rgba(163, 210, 249, 0.35);
  color: #0f172a;
}

.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px;
  gap: 10px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 6px;
}

.cart-empty h3 {
  font-size: 18px;
  font-weight: 700;
}

.cart-empty p {
  font-size: 14px;
  color: #64748b;
  max-width: 280px;
}

.btn-back-catalog {
  margin-top: 10px;
  padding: 11px 20px;
  border-radius: 12px;
  border: none;
  background-color: #A3D2F9;
  color: #0f172a;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
}

.cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
}

.cart-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}










.checkout-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.checkout-scroll {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wholesale-box {
  background-color: rgba(163, 210, 249, 0.22);
  border: 1px solid #A3D2F9;
  padding: 12px;
  border-radius: 12px;
}

.section-heading {
  font-size: 14px;
  font-weight: 800;
  color: #0f172a;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.field-group label {
  font-size: 12px;
  font-weight: 600;
  color: #475569;
}

.field-group input {
  height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1.5px solid #cbd5e1;
  background-color: #ffffff;
  font-size: 13px;
  color: #0f172a;
  outline: none;
}

.field-group input:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 3px rgba(163, 210, 249, 0.4);
}

.field-note {
  font-size: 11px;
  color: #64748b;
  line-height: 1.3;
}

.radio-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.radio-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1.5px solid #e2e8f0;
  background-color: #f8fafc;
  cursor: pointer;
  transition: all 0.15s ease;
}

.radio-card:hover {
  border-color: #A3D2F9;
}

.radio-card.selected {
  border-color: #0284c7;
  background-color: rgba(163, 210, 249, 0.25);
}

.hidden-radio {
  display: none;
}

.radio-info {
  display: flex;
  flex-direction: column;
}

.radio-title {
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
}

.radio-desc {
  font-size: 11px;
  color: #64748b;
}

.radio-check {
  font-size: 16px;
  font-weight: 700;
  color: #0284c7;
}

.europost-alert {
  display: flex;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  background-color: #fef3c7;
  border: 1px solid #f59e0b;
  color: #78350f;
}

.alert-icon {
  font-size: 20px;
  line-height: 1.2;
}

.alert-text strong {
  display: block;
  font-size: 13px;
  margin-bottom: 2px;
}

.alert-text p {
  font-size: 12px;
  line-height: 1.4;
}

.checkout-error {
  background-color: #fee2e2;
  color: #b91c1c;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
}

.cart-footer {
  padding: 16px 20px 20px;
  border-top: 1px solid #e2e8f0;
  background-color: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.summary-row.small {
  font-size: 13px;
  color: #475569;
}

.summary-row.savings {
  font-size: 13px;
  font-weight: 600;
  color: #0284c7;
}

.summary-row.total {
  font-size: 16px;
  font-weight: 700;
  margin-top: 2px;
}

.total-amount {
  font-size: 20px;
  font-weight: 800;
  color: #0f172a;
}

.btn-checkout {
  margin-top: 4px;
  height: 46px;
  width: 100%;
  border: none;
  border-radius: 12px;
  background-color: #A3D2F9;
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease;
}

.btn-checkout:hover {
  background-color: #7cc0f8;
}

.btn-checkout:active {
  transform: scale(0.99);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}

.wholesale-delivery-notice {
  display: flex;
  gap: 12px;
  padding: 14px;
  border-radius: 14px;
  background-color: rgba(163, 210, 249, 0.28);
  border: 1.5px solid #0284c7;
  color: #0f172a;
}

.notice-icon {
  font-size: 22px;
  line-height: 1.2;
}

.notice-content strong {
  display: block;
  font-size: 13px;
  font-weight: 800;
  margin-bottom: 3px;
  color: #0f172a;
}

.notice-content p {
  font-size: 12px;
  line-height: 1.45;
  color: #334155;
}

.wholesale-min-alert {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  background-color: #fef3c7;
  border: 1px solid #f59e0b;
  font-size: 12px;
  color: #78350f;
}


.footer-min-warning {
  padding: 8px 10px;
  border-radius: 10px;
  background-color: #fef3c7;
  border: 1px solid #f59e0b;
  color: #92400e;
  font-size: 12px;
  font-weight: 600;
}

.btn-checkout:disabled {
  background-color: #cbd5e1;
  color: #64748b;
  cursor: not-allowed;
}

.cart-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-clear-cart {
  height: 34px;
  padding: 0 10px;
  border-radius: 10px;
  border: 1px solid rgba(248, 113, 113, 0.45);
  background: rgba(239, 68, 68, 0.14);
  color: #fca5a5;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-clear-cart:hover {
  background: #ef4444;
  border-color: #ef4444;
  color: #ffffff;
}

.btn-export-smeta {
  height: 40px;
  width: 100%;
  border-radius: 12px;
  border: 1.5px solid #16a34a;
  background-color: #dcfce7;
  color: #15803d;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-export-smeta:hover {
  background-color: #16a34a;
  color: #ffffff;
}

.smeta-actions-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  width: 100%;
}

.smeta-actions-row .btn-export-smeta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.btn-email-smeta {
  height: 40px;
  width: 100%;
  padding: 0 10px;
  border-radius: 12px;
  border: 1.5px solid #0f172a;
  background-color: #0f172a;
  color: #A3D2F9;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.15s ease;
}

.btn-email-smeta:hover:not(:disabled) {
  background-color: #1e293b;
}

.btn-email-smeta:disabled {
  opacity: 0.7;
  cursor: wait;
}

.btn-email-smeta.sent {
  border-color: #16a34a;
  background-color: #dcfce7;
  color: #15803d;
}

.btn-email-smeta.error {
  border-color: #dc2626;
  background-color: #fee2e2;
  color: #b91c1c;
}

.spin-icon {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.radio-card.disabled {
  opacity: 0.55;
  background-color: #f1f5f9;
  border-color: #e2e8f0;
  cursor: not-allowed;
  pointer-events: none;
  user-select: none;
}

.radio-card.disabled .radio-check {
  color: #94a3b8;
}

.radio-badge-disabled {
  display: inline-block;
  margin-left: 6px;
  padding: 2px 7px;
  border-radius: 6px;
  background-color: #fef3c7;
  border: 1px solid #f59e0b;
  color: #92400e;
  font-size: 10px;
  font-weight: 700;
  vertical-align: 1px;
}

</style>