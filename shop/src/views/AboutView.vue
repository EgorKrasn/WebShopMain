<script setup>
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Handshake,
  Info
} from 'lucide-vue-next'

const emit = defineEmits(['go-catalog', 'go-cooperation', 'open-auth'])
</script>

<template>
  <div class="info-page">
    <div class="info-container">
      <!-- 1. Главный баннер и текст о компании -->
      <section class="page-hero">
        <div class="hero-badge">
          <Building2 :size="15" />
          <span>О компании ООО «Сандринтайм»</span>
        </div>
        <h1 class="page-title">
          Большой выбор часов, калькуляторов и фоторамок по доступным ценам
        </h1>
        <div class="hero-story">
          <p>
            Команда <strong>«СандринТайм» (ООО «Сандринтайм»)</strong> много лет занимается оптовыми и розничными продажами всех видов часов (наручных, настенных, настольных, электронных и будильников), а также калькуляторов, фоторамок и интерьерной электроники в Беларуси. За это время мы хорошо изучили рынок и пожелания покупателей, поэтому предлагаем только самые популярные и востребованные модели по доступным ценам.
          </p>
          <p>
            Часы — предмет многофункциональный и практичный: в ритме современной жизни настенные и настольные модели экономят пространство и украшают интерьер — от кухни и гостиной до офиса и торгового зала. Мы внимательно следим за качеством продукции, работаем только с проверенными поставщиками и прилагаем ко всему товару все требуемые законодательством Республики Беларусь документы.
          </p>
        </div>

        <div class="hero-btns">
          <button type="button" class="btn-primary" @click="emit('go-catalog')">
            <span>Перейти в каталог</span>
            <ArrowRight :size="18" />
          </button>
          <button type="button" class="btn-secondary" @click="emit('go-cooperation')">
            <Handshake :size="18" />
            <span>Условия сотрудничества</span>
          </button>
        </div>
      </section>

      <!-- 2. 7 ключевых преимуществ работы с компанией -->
      <section class="section-white">
        <div class="section-head">
          <span class="eyebrow">Почему выбирают нас</span>
          <h2>Преимущества работы с компанией «СандринТайм»</h2>
          <p class="section-sub">
            Мы одинаково внимательно работаем как с розничными покупателями, так и с юридическими лицами и индивидуальными предпринимателями:
          </p>
        </div>

        <div class="advantages-grid">
          <article class="adv-card">
            <span class="adv-num">01</span>
            <div>
              <h3>Собственная торговая точка</h3>
              <p>Есть стационарный торговый павильон в Минске (рынок «ЭКСПОБЕЛ»), где можно вживую ознакомиться с ассортиментом.</p>
            </div>
          </article>

          <article class="adv-card">
            <span class="adv-num">02</span>
            <div>
              <h3>Удобное оформление заказа</h3>
              <p>Оформить заказ на сайте можно в любое удобное время, а также сформировать заявку по телефону или непосредственно на торговой точке.</p>
            </div>
          </article>

          <article class="adv-card">
            <span class="adv-num">03</span>
            <div>
              <h3>Широкий ассортимент и резерв</h3>
              <p>Постоянное наличие популярных моделей на складе и возможность оперативного резервирования товара под ваш заказ.</p>
            </div>
          </article>

          <article class="adv-card">
            <span class="adv-num">04</span>
            <div>
              <h3>Доставка розничных заказов по РБ</h3>
              <p>Отправка почтой (наложенным платежом при заказе от 30 руб.), транспортной компанией по тарифам перевозчика или самовывоз в г. Минске.</p>
            </div>
          </article>

          <article class="adv-card">
            <span class="adv-num">05</span>
            <div>
              <h3>Индивидуальная логистика для опта</h3>
              <p>Условия, сроки и способ доставки оптовых заказов по регионам Республики Беларусь индивидуально оговариваются с менеджером; также доступен самовывоз в г. Минске.</p>
            </div>
          </article>

          <article class="adv-card">
            <span class="adv-num">06</span>
            <div>
              <h3>Прозрачная оплата</h3>
              <p>Оплата производится наличным или безналичным путём по 100% предоплате с оформлением всех отгрузочных документов.</p>
            </div>
          </article>

          <article class="adv-card adv-card-wide">
            <span class="adv-num">07</span>
            <div>
              <h3>Работа с юрлицами, ИП и индивидуальный подход</h3>
              <p>
                Помогаем сформировать оптимальную товарную матрицу под запросы ваших покупателей. Отличительная особенность нашей компании — внимательный подход к каждому клиенту, чтобы вы остались довольны приобретённым товаром и качеством обслуживания.
              </p>
            </div>
          </article>
        </div>
      </section>

      <!-- 3. Памятка для покупателей сайта -->
      <section class="tips-banner">
        <div class="tips-icon">
          <Info :size="24" color="#0284c7" />
        </div>
        <div class="tips-body">
          <h3>Полезная информация при выборе товаров на сайте</h3>
          <p>
            На сайте в открытом доступе указана актуальная розничная цена каждой модели. Для удобного подбора используйте переключатель наличия в каталоге («Все товары» или «В наличии»). Оптовые цены становятся доступны в каталоге автоматически после регистрации и подтверждения УНП или по запросу у менеджера. Стоимость доставки не включена в цену товара и рассчитывается отдельно в зависимости от выбранного способа получения.
          </p>
        </div>
      </section>

      <!-- 4. Пункт самовывоза, контакты и юридические реквизиты -->
      <section class="details-split">
        <div class="detail-box dark">
          <span class="eyebrow light">Контакты и шоурум</span>
          <h2>Торговая точка (самовывоз) и отдел продаж</h2>

          <div class="detail-list">
            <div class="detail-row">
              <MapPin :size="18" class="row-ico" />
              <div>
                <strong>Торговый павильон (самовывоз):</strong>
                <p>г. Минск, рынок «ЭКСПОБЕЛ», пав. 218/219, 1 этаж, 4 ряд</p>
              </div>
            </div>

            <div class="detail-row">
              <Phone :size="18" class="row-ico" />
              <div>
                <strong>Телефоны менеджеров:</strong>
                <p>
                  <a href="tel:+375299891024">+375 (29) 989-10-24</a> — Александра<br />
                  <a href="tel:+375292560961">+375 (29) 256-09-61</a> — Светлана
                </p>
              </div>
            </div>

            <div class="detail-row">
              <Mail :size="18" class="row-ico" />
              <div>
                <strong>Электронная почта:</strong>
                <p><a href="mailto:vatava67@mail.ru">vatava67@mail.ru</a></p>
              </div>
            </div>
          </div>
        </div>

        <div class="detail-box light">
          <span class="eyebrow">Реквизиты организации</span>
          <h2>Юридическая информация</h2>
          <ul class="requisites-list">
            <li>
              <span>Полное наименование:</span>
              <strong>Общество с ограниченной ответственностью «Сандринтайм»</strong>
            </li>
            <li>
              <span>Сокращённое наименование:</span>
              <strong>ООО «Сандринтайм»</strong>
            </li>
            <li>
              <span>УНП:</span>
              <strong>690876665</strong>
            </li>
            <li>
              <span>Дата и орган регистрации:</span>
              <strong>03.11.2025, ИМНС по Логойскому району</strong>
            </li>
            <li>
              <span>Юридический адрес:</span>
              <strong>223141, Республика Беларусь, Минская обл., Логойский р-н, г. Логойск, ул. Победы, д. 21, пом. 53</strong>
            </li>
          </ul>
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
  background-color: rgba(163, 210, 249, 0.14);
  border: 1px solid rgba(163, 210, 249, 0.35);
  color: #A3D2F9;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 16px;
}

.page-title {
  font-size: 32px;
  font-weight: 800;
  line-height: 1.22;
  color: #ffffff;
  max-width: 880px;
  margin-bottom: 16px;
}

.hero-story {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 900px;
  margin-bottom: 26px;
}

.hero-story p {
  font-size: 15.5px;
  line-height: 1.65;
  color: #cbd5e1;
}

.hero-story strong {
  color: #A3D2F9;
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
padding: 30px 32px;
border: 1px solid #ffffff;
box-shadow: 0 10px 28px rgba(15, 23, 42, 0.07);
}
.section-head {
margin-bottom: 22px;
}
.eyebrow {
display: inline-block;
font-size: 12px;
font-weight: 800;
text-transform: uppercase;
letter-spacing: 0.07em;
color: #0284c7;
margin-bottom: 4px;
}
.eyebrow.light {
color: #A3D2F9;
}
.section-head h2 {
font-size: 24px;
font-weight: 800;
color: #0f172a;
margin-bottom: 6px;
}
.section-sub {
font-size: 14.5px;
color: #475569;
}
.advantages-grid {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 16px;
}
.adv-card {
background-color: #ffffff;
border: 1.5px solid #e2e8f0;
border-radius: 16px;
padding: 20px;
display: flex;
align-items: flex-start;
gap: 14px;
}
.adv-card-wide {
grid-column: 1 / -1;
background-color: #f8fafc;
border-color: #cbd5e1;
}
.adv-num {
width: 36px;
height: 36px;
border-radius: 10px;
background-color: #0f172a;
color: #A3D2F9;
font-size: 13px;
font-weight: 900;
display: inline-flex;
align-items: center;
justify-content: center;
flex-shrink: 0;
}
.adv-card h3 {
font-size: 16px;
font-weight: 800;
color: #0f172a;
margin-bottom: 4px;
}
.adv-card p {
font-size: 13.5px;
color: #475569;
line-height: 1.55;
}
.tips-banner {
background-color: rgba(255, 255, 255, 0.94);
border-left: 4px solid #0284c7;
border-radius: 18px;
padding: 22px 26px;
display: flex;
align-items: flex-start;
gap: 16px;
box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06);
}
.tips-icon {
width: 44px;
height: 44px;
border-radius: 12px;
background-color: #e0f2fe;
display: flex;
align-items: center;
justify-content: center;
flex-shrink: 0;
}
.tips-body h3 {
font-size: 16px;
font-weight: 800;
color: #0f172a;
margin-bottom: 4px;
}
.tips-body p {
font-size: 14px;
color: #334155;
line-height: 1.55;
}
.details-split {
display: grid;
grid-template-columns: 1fr 1fr;
gap: 20px;
}
.detail-box {
border-radius: 22px;
padding: 28px 30px;
display: flex;
flex-direction: column;
gap: 14px;
}
.detail-box.dark {
background-color: #0f172a;
color: #f8fafc;
box-shadow: 0 14px 32px rgba(15, 23, 42, 0.18);
}
.detail-box.light {
background-color: rgba(255, 255, 255, 0.92);
color: #0f172a;
border: 1px solid #ffffff;
box-shadow: 0 8px 24px rgba(15, 23, 42, 0.07);
}
.detail-box h2 {
font-size: 22px;
font-weight: 800;
}
.detail-list {
display: flex;
flex-direction: column;
gap: 16px;
margin-top: 4px;
}
.detail-row {
display: flex;
align-items: flex-start;
gap: 12px;
}
.row-ico {
color: #f59e0b;
flex-shrink: 0;
margin-top: 2px;
}
.detail-row strong {
display: block;
font-size: 13px;
color: #94a3b8;
margin-bottom: 2px;
}
.detail-row p {
font-size: 14.5px;
color: #f8fafc;
line-height: 1.5;
}
.detail-row a {
color: #A3D2F9;
font-weight: 700;
text-decoration: none;
}
.detail-row a:hover {
text-decoration: underline;
}
.requisites-list {
list-style: none;
display: flex;
flex-direction: column;
gap: 12px;
}
.requisites-list li {
display: flex;
flex-direction: column;
gap: 2px;
padding-bottom: 10px;
border-bottom: 1px solid #e2e8f0;
font-size: 14px;
}
.requisites-list li:last-child {
border-bottom: none;
padding-bottom: 0;
}
.requisites-list span {
font-size: 12px;
color: #64748b;
}
.requisites-list strong {
color: #0f172a;
font-weight: 700;
}
@media (max-width: 960px) {
.advantages-grid,
.details-split {
grid-template-columns: 1fr;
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
.btn-primary,
.btn-secondary {
width: 100%;
justify-content: center;
}
.detail-box,
.section-white {
padding: 22px 18px;
}
}
</style>