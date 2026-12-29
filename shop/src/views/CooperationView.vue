<script setup>
import {
  Building2,
  User,
  Truck,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  PackageCheck,
  ShieldAlert,
  Sparkles
} from 'lucide-vue-next'

const props = defineProps({
  currentUser: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['open-auth', 'open-account', 'go-catalog'])
</script>


<template>
  <div class="info-page">
    <div class="info-container">
      <!-- 1. Hero-секция -->
      <section class="page-hero">
        <div class="hero-badge">
          <Building2 :size="15" />
          <span>Опт и розница • Часы оптом в Беларуси • ООО «Сандринтайм»</span>
        </div>
        <h1 class="page-title">
          Часы оптом в Беларуси — условия сотрудничества для юрлиц, ИП и розницы
        </h1>
        <p class="page-lead">
          ООО «Сандринтайм» — поставщик наручных, настенных, настольных часов и будильников оптом и в розницу
          в Республике Беларусь. Оптовые цены в BYN, работа с юридическими лицами и ИП по УНП, прайс-лист
          в Excel, доставка по всей РБ.
        </p>
        <div class="hero-btns">
          <button
            v-if="!currentUser"
            type="button"
            class="btn-primary"
            @click="emit('open-auth', 'register')"
          >
            <Building2 :size="18" />
            <span>Регистрация юрлица / ИП по УНП</span>
          </button>
          <button
            v-else
            type="button"
            class="btn-primary"
            @click="emit('open-account')"
          >
            <User :size="18" />
            <span>Перейти в личный кабинет</span>
          </button>

          <a href="/catalog" class="btn-secondary" @click.prevent="emit('go-catalog')">
            <span>Открыть каталог часов</span>
            <ArrowRight :size="18" />
          </a>
        </div>
      </section>

      <!-- 2. Что мы предлагаем партнёрам -->
      <section class="section-white">
        <div class="section-head">
          <span class="eyebrow">Преимущества для бизнеса</span>
          <h2>Что мы предлагаем оптовым покупателям часов</h2>
        </div>

        <div class="offers-grid">
          <div class="offer-card">
            <div class="offer-icon blue"><Sparkles :size="20" color="#0284c7" /></div>
            <h3>Широкий ассортимент</h3>
            <p>Постоянное наличие популярных моделей наручных, настенных и настольных часов, а также будильников на складе в Беларуси.</p>
          </div>

          <div class="offer-card">
            <div class="offer-icon gold"><Building2 :size="20" color="#d97706" /></div>
            <h3>Гибкие условия и резерв</h3>
            <p>Специальные оптовые цены в личном кабинете, выгрузка актуального прайса в Excel (.xlsx) и возможность резервирования товара на складе.</p>
          </div>

          <div class="offer-card">
            <div class="offer-icon blue"><Truck :size="20" color="#0284c7" /></div>
            <h3>Логистика по Беларуси</h3>
            <p>Способ, сроки и условия доставки оптовых партий в любой регион Беларуси согласовываются с менеджером. Доставка через Европочту и транспортные компании.</p>
          </div>

          <div class="offer-card">
            <div class="offer-icon gold"><CreditCard :size="20" color="#d97706" /></div>
            <h3>Надёжность и документы</h3>
            <p>Работаем по договору с юрлицами и ИП по УНП, предоставляем требуемые законодательством РБ документы. Оплата наличным или безналичным путём по 100% предоплате.</p>
          </div>
        </div>
      </section>

      <!-- 3. Как начать сотрудничество (4 шага) -->
      <section class="section-white">
        <div class="section-head">
          <span class="eyebrow">Пошаговый старт</span>
          <h2>Как купить часы оптом в Беларуси</h2>
        </div>

        <div class="steps-grid">
          <div class="step-card">
            <span class="step-num">01</span>
            <h3>Заявка или регистрация</h3>
            <p>Зарегистрируйтесь на сайте с указанием УНП или свяжитесь с нашими менеджерами по телефону.</p>
          </div>

          <div class="step-card">
            <span class="step-num">02</span>
            <h3>Подтверждение статуса</h3>
            <p>Менеджер проверит реквизиты, обсудит с вами условия работы и откроет доступ к оптовому прайсу.</p>
          </div>

          <div class="step-card">
            <span class="step-num">03</span>
            <h3>Формирование заказа</h3>
            <p>Соберите заказ через корзину на сайте с учётом минимальных оптовых партий или передайте заявку менеджеру.</p>
          </div>

          <div class="step-card">
            <span class="step-num">04</span>
            <h3>Оплата и отгрузка</h3>
            <p>После 100% предоплаты (наличный или безналичный расчёт) комплектуем партию и передаём в доставку.</p>
          </div>
        </div>
      </section>

      <!-- 4. Доставка и оплата -->
      <section class="conditions-grid">
        <article class="cond-card">
          <div class="cond-head">
            <div class="cond-icon blue">
              <Truck :size="22" color="#0284c7" />
            </div>
            <h3>Условия доставки по Беларуси</h3>
          </div>
          <ul class="cond-list">
            <li>
              <CheckCircle2 :size="16" class="chk" />
              <span><strong>Оптовым клиентам по РБ:</strong> способ, стоимость и сроки доставки оптовых заказов в регионы согласовываются с менеджером при подтверждении заявки.</span>
            </li>
            <li>
              <CheckCircle2 :size="16" class="chk" />
              <span><strong>Почтовая отправка (Европочта / Белпочта):</strong> отправка наложенным платежом по РБ при сумме заказа от <strong>30 руб.</strong></span>
            </li>
            <li>
              <CheckCircle2 :size="16" class="chk" />
              <span><strong>Транспортные компании:</strong> отправка по тарифам выбранного перевозчика.</span>
            </li>
            <li>
              <CheckCircle2 :size="16" class="chk" />
              <span><strong>Получение партии:</strong> способ и адрес отгрузки согласовываются с менеджером при подтверждении заказа.</span>
            </li>
          </ul>
        </article>

        <article class="cond-card">
          <div class="cond-head">
            <div class="cond-icon gold">
              <CreditCard :size="22" color="#d97706" />
            </div>
            <h3>Оплата и оформление</h3>
          </div>
          <ul class="cond-list">
            <li>
              <CheckCircle2 :size="16" class="chk" />
              <span><strong>Порядок оплаты:</strong> оплата производится наличным или безналичным путём по <strong>100% предоплате</strong>.</span>
            </li>
            <li>
              <CheckCircle2 :size="16" class="chk" />
              <span><strong>Документы для бизнеса:</strong> работаем по договору и предоставляем полный пакет сопроводительных документов (ТН / ТТН, сертификаты/декларации при необходимости).</span>
            </li>
            <li>
              <CheckCircle2 :size="16" class="chk" />
              <span><strong>Удобный контроль сметы:</strong> корзину или оформленный заказ можно в один клик выгрузить в таблицу Excel (.xlsx).</span>
            </li>
          </ul>
        </article>
      </section>

      <!-- 5. Регламент проверки товара -->
      <section class="qc-section">
        <div class="qc-header">
          <div class="qc-badge">
            <PackageCheck :size="18" />
            <span>Регламент качества и приёмки</span>
          </div>
          <h2>Проверка товара для оптовых покупателей</h2>
          <p>
            Мы заботимся о качестве каждой партии, поэтому весь товар проходит обязательную проверку на наличие брака перед отправкой. Вы получаете продукцию, соответствующую заявленному ассортименту и надлежащего качества.
          </p>
        </div>

        <div class="qc-alert-title">
          <ShieldAlert :size="18" color="#f59e0b" />
          <span>Важно: порядок приёмки и ответственность</span>
        </div>

        <div class="qc-rules-grid">
          <div class="qc-rule-card">
            <span class="qc-rule-num">1</span>
            <h3>Срок проверки — 3 календарных дня</h3>
            <p>
              После получения заказа у вас есть <strong>3 (три) календарных дня</strong>, чтобы проверить количество, целостность упаковки и внешний вид товара, а также убедиться в отсутствии брака.
            </p>
          </div>

          <div class="qc-rule-card">
            <span class="qc-rule-num">2</span>
            <h3>Переход ответственности</h3>
            <p>
              По истечении этого срока (или после продажи товара конечному потребителю) дальнейшие обязательства по качеству, комплектности и претензиям переходят к вам как к оптовому покупателю.
            </p>
          </div>

          <div class="qc-rule-card">
            <span class="qc-rule-num">3</span>
            <h3>Ограниченный тираж партий</h3>
            <p>
              Количество товара в партиях ограничено, поэтому мы рекомендуем проводить проверку своевременно, чтобы иметь возможность оперативно заменить выявленный брак из имеющегося резерва.
            </p>
          </div>
        </div>
      </section>

      <!-- 6. FAQ (совпадает с FAQPage JSON-LD в useSeoMeta.js) -->
      <section class="section-white faq-section">
        <div class="section-head">
          <span class="eyebrow">Частые вопросы об опте</span>
          <h2>Часы оптом в Беларуси: частые вопросы</h2>
        </div>

        <div class="faq-list">
          <details class="faq-item">
            <summary>Как купить часы оптом в Беларуси?</summary>
            <p>
              Зарегистрируйтесь на сайте с указанием УНП или свяжитесь с менеджером по телефону, подтвердите оптовый статус и получите доступ к оптовым ценам в личном кабинете. После этого сформируйте заказ и согласуйте отгрузку.
            </p>
          </details>

          <details class="faq-item">
            <summary>Какая минимальная оптовая партия часов?</summary>
            <p>
              Минимальная оптовая партия указана в карточке каждой модели (параметр «Мин. оптовая партия»). Для оптовых покупателей действуют отдельные оптовые цены в BYN.
            </p>
          </details>

          <details class="faq-item">
            <summary>Работаете ли вы с юрлицами и ИП по договору?</summary>
            <p>
              Да, ООО «Сандринтайм» работает с юридическими лицами и индивидуальными предпринимателями по УНП. Предоставляем договор и сопроводительные документы (ТН/ТТН), оплата по 100% предоплате наличным или безналичным путём.
            </p>
          </details>

          <details class="faq-item">
            <summary>Как получить оптовый прайс-лист на часы?</summary>
            <p>
              В личном кабинете оптового покупателя доступны оптовые цены и выгрузка актуального прайс-листа в Excel (.xlsx). Также прайс можно запросить у менеджера по телефону или email.
            </p>
          </details>
        </div>
      </section>

      <!-- 7. Нижний блок связи -->
      <section class="b2b-cta">
        <div class="b2b-cta-info">
          <h2>Готовы обсудить оптовую закупку часов или сформировать первый заказ?</h2>
          <p>
            Свяжитесь с нашими менеджерами по телефону или оставьте заявку на сайте — поможем подобрать ассортимент и оформить отгрузку по Беларуси.
          </p>
        </div>
        <div class="b2b-phones">
          <a href="tel:+375299891024" class="phone-pill">
            <PhoneCall :size="16" />
            <span>+375 (29) 989-10-24 (Александра)</span>
          </a>
          <a href="tel:+375292560961" class="phone-pill">
            <PhoneCall :size="16" />
            <span>+375 (29) 256-09-61 (Светлана)</span>
          </a>
        </div>
      </section>
    </div>
  </div>
</template>


<style scoped>
.info-page {
  width: 100%;
  padding: 8px 32px 24px;
}

.info-container {
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-hero {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #f8fafc;
  border-radius: 24px;
  padding: 40px 44px;
  border: 1px solid rgba(163, 210, 249, 0.3);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.22);
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background-color: rgba(245, 158, 11, 0.16);
  border: 1px solid rgba(245, 158, 11, 0.4);
  color: #fbbf24;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 16px;
}

.page-title {
  font-size: 32px;
  font-weight: 800;
  line-height: 1.22;
  color: #ffffff;
  max-width: 860px;
  margin-bottom: 14px;
}

.page-lead {
  font-size: 15.5px;
  line-height: 1.65;
  color: #cbd5e1;
  max-width: 820px;
  margin-bottom: 26px;
}

.hero-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-primary {
  height: 48px;
  padding: 0 24px;
  border-radius: 12px;
  border: none;
  background-color: #A3D2F9;
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.btn-primary:hover {
  background-color: #7cc0f8;
  transform: translateY(-1px);
}

.btn-secondary {
  height: 48px;
  padding: 0 22px;
  border-radius: 12px;
  border: 1.5px solid rgba(163, 210, 249, 0.45);
  background-color: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background-color: rgba(163, 210, 249, 0.16);
  border-color: #A3D2F9;
}

.section-white {
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 22px;
  padding: 28px 30px;
  border: 1px solid #ffffff;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.07);
}

.section-head {
  margin-bottom: 20px;
}

.eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #0284c7;
  margin-bottom: 4px;
}

.section-head h2 {
  font-size: 24px;
  font-weight: 800;
  color: #0f172a;
}

.offers-grid,
.steps-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.offer-card,
.step-card {
  background-color: #ffffff;
  border: 1.5px solid #e2e8f0;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.offer-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.offer-icon.blue {
  background-color: #e0f2fe;
}

.offer-icon.gold {
  background-color: #fef3c7;
}

.step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: #0f172a;
  color: #A3D2F9;
  font-size: 14px;
  font-weight: 900;
}

.offer-card h3,
.step-card h3 {
  font-size: 16px;
  font-weight: 800;
  color: #0f172a;
  margin-top: 2px;
}

.offer-card p,
.step-card p {
  font-size: 13.5px;
  color: #475569;
  line-height: 1.52;
}

.conditions-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.cond-card {
  background-color: rgba(255, 255, 255, 0.92);
  border-radius: 22px;
  padding: 26px 28px;
  border: 1px solid #ffffff;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.07);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cond-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cond-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cond-icon.blue {
  background-color: #e0f2fe;
}

.cond-icon.gold {
  background-color: #fef3c7;
}

.cond-head h3 {
  font-size: 19px;
  font-weight: 800;
  color: #0f172a;
}

.cond-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cond-list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  color: #334155;
  line-height: 1.52;
}

.chk {
  color: #0284c7;
  flex-shrink: 0;
  margin-top: 3px;
}

.qc-section {
  background-color: #0f172a;
  color: #f8fafc;
  border-radius: 22px;
  padding: 32px 34px;
  border: 1px solid rgba(245, 158, 11, 0.35);
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.22);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.qc-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: rgba(163, 210, 249, 0.14);
  color: #A3D2F9;
  font-size: 12px;
  font-weight: 800;
  width: fit-content;
  margin-bottom: 8px;
}

.qc-header h2 {
  font-size: 24px;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 8px;
}

.qc-header p {
  font-size: 14.5px;
  color: #cbd5e1;
  line-height: 1.6;
  max-width: 860px;
}

.qc-alert-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 800;
  color: #fbbf24;
  padding-top: 4px;
}

.qc-rules-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.qc-rule-card {
  background-color: rgba(30, 41, 59, 0.85);
  border: 1px solid rgba(163, 210, 249, 0.22);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.qc-rule-num {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background-color: #f59e0b;
  color: #0f172a;
  font-size: 14px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.qc-rule-card h3 {
  font-size: 15.5px;
  font-weight: 800;
  color: #ffffff;
}

.qc-rule-card p {
  font-size: 13.5px;
  color: #cbd5e1;
  line-height: 1.55;
}

.qc-rule-card strong {
  color: #A3D2F9;
}

.b2b-cta {
  background: linear-gradient(90deg, #0f172a 0%, #1e293b 100%);
  border-radius: 20px;
  padding: 28px 34px;
  border: 1px solid rgba(163, 210, 249, 0.3);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.b2b-cta h2 {
  font-size: 20px;
  font-weight: 800;
  margin-bottom: 6px;
}

.b2b-cta p {
  font-size: 14px;
  color: #cbd5e1;
  max-width: 660px;
}

.b2b-phones {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
}

.phone-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 12px;
  background-color: rgba(163, 210, 249, 0.14);
  border: 1px solid rgba(163, 210, 249, 0.35);
  color: #A3D2F9;
  font-size: 13.5px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.18s ease;
}

.phone-pill:hover {
  background-color: #A3D2F9;
  color: #0f172a;
}

@media (max-width: 1024px) {
  .offers-grid,
  .steps-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .qc-rules-grid {
    grid-template-columns: 1fr;
  }

  .b2b-cta {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 680px) {
  .info-page {
    padding: 0 10px 16px;
  }

  .page-hero {
    padding: 24px 18px;
    border-radius: 18px;
  }

  .page-title {
    font-size: 24px;
  }

  .offers-grid,
  .steps-grid,
  .conditions-grid {
    grid-template-columns: 1fr;
  }

  .btn-primary,
  .btn-secondary,
  .b2b-phones,
  .phone-pill {
    width: 100%;
    justify-content: center;
  }

  .qc-section,
  .section-white {
    padding: 22px 18px;
  }
}

.btn-secondary {
  text-decoration: none;
}

.faq-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.faq-item {
  background-color: #ffffff;
  border: 1.5px solid #e2e8f0;
  border-radius: 14px;
  padding: 14px 18px;
}

.faq-item summary {
  font-size: 15px;
  font-weight: 800;
  color: #0f172a;
  cursor: pointer;
  list-style: none;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item summary::before {
  content: '+ ';
  color: #0284c7;
  font-weight: 900;
}

.faq-item[open] summary::before {
  content: '− ';
}

.faq-item p {
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.6;
  color: #475569;
}
</style>
