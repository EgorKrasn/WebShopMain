import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { resolveImageUrl } from '../services/api.js'

const SITE_ORIGIN = 'https://sandrintime.by'
// TODO: после загрузки /og-image.jpg (1200x630) заменить favicon.png на og-image.jpg
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/favicon.png`

const TITLES_BY_ROUTE = {
	home: 'Часы оптом в Беларуси — наручные, настенные, настольные часы и будильники | СандринТайм',
	catalog:
		'Каталог часов оптом и в розницу — наручные, настенные, настольные, будильники | СандринТайм',
	about:
		'О компании ООО «Сандринтайм» — поставщик часов оптом в Беларуси | СандринТайм',
	cooperation:
		'Часы оптом в Беларуси — оптовые цены и условия сотрудничества | СандринТайм',
	privacy: 'Политика в отношении обработки персональных данных — СандринТайм',
}

const DESCRIPTIONS_BY_ROUTE = {
	home: 'Часы оптом в Беларуси от ООО «Сандринтайм»: наручные, настенные, настольные часы и будильники. Оптовые цены в BYN, работа с юрлицами и ИП по УНП, доставка по РБ.',
	catalog:
		'Каталог часов и будильников оптом и в розницу: наручные, настенные, настольные часы, будильники. Цены в BYN, выгрузка прайса в Excel, доставка по Беларуси.',
	about:
		'ООО «Сандринтайм» (УНП 690876665) — поставщик наручных, настенных, настольных часов и будильников оптом и в розницу в Республике Беларусь.',
	cooperation:
		'Часы оптом в Беларуси от поставщика: оптовые цены в личном кабинете, прайс в Excel, работа с юрлицами и ИП по УНП, договор и документы, доставка по РБ.',
	privacy:
		'Политика обработки персональных данных ООО «Сандринтайм» в соответствии с законодательством Республики Беларусь (Закон № 99-З).',
}

const DEFAULT_TITLE =
	'Часы оптом в Беларуси — наручные, настенные, настольные часы и будильники | СандринТайм'
const DEFAULT_DESC =
	'Часы оптом в Беларуси от ООО «Сандринтайм»: наручные, настенные, настольные часы и будильники. Оптовые цены в BYN, работа с юрлицами и ИП по УНП, доставка по РБ.'

// FAQPage JSON-LD должен совпадать с видимым FAQ в CooperationView.vue
// FAQPage JSON-LD must match visible FAQ in CooperationView.vue
const COOPERATION_FAQ_SCHEMA = {
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: [
		{
			'@type': 'Question',
			name: 'Как купить часы оптом в Беларуси?',
			acceptedAnswer: {
				'@type': 'Answer',
				text: 'Зарегистрируйтесь на сайте с указанием УНП или свяжитесь с менеджером по телефону, подтвердите оптовый статус и получите доступ к оптовым ценам в личном кабинете. После этого сформируйте заказ и согласуйте отгрузку.',
			},
		},
		{
			'@type': 'Question',
			name: 'Какая минимальная оптовая партия часов?',
			acceptedAnswer: {
				'@type': 'Answer',
				text: 'Минимальная оптовая партия указана в карточке каждой модели (параметр «Мин. оптовая партия»). Для оптовых покупателей действуют отдельные оптовые цены в BYN.',
			},
		},
		{
			'@type': 'Question',
			name: 'Работаете ли вы с юрлицами и ИП по договору?',
			acceptedAnswer: {
				'@type': 'Answer',
				text: 'Да, ООО «Сандринтайм» работает с юридическими лицами и индивидуальными предпринимателями по УНП. Предоставляем договор и сопроводительные документы (ТН/ТТН), оплата по 100% предоплате наличным или безналичным путём.',
			},
		},
		{
			'@type': 'Question',
			name: 'Как получить оптовый прайс-лист на часы?',
			acceptedAnswer: {
				'@type': 'Answer',
				text: 'В личном кабинете оптового покупателя доступны оптовые цены и выгрузка актуального прайс-листа в Excel (.xlsx). Также прайс можно запросить у менеджера по телефону или email.',
			},
		},
	],
}

function setMetaTag(attrName, attrValue, content) {
	if (!content) return
	let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`)
	if (!tag) {
		tag = document.createElement('meta')
		tag.setAttribute(attrName, attrValue)
		document.head.appendChild(tag)
	}
	tag.setAttribute('content', content)
}

function setCanonicalLink(canonicalUrl) {
	let link = document.querySelector('link[rel="canonical"]')
	if (!link) {
		link = document.createElement('link')
		link.setAttribute('rel', 'canonical')
		document.head.appendChild(link)
	}
	link.setAttribute('href', canonicalUrl)
}

function setProductJsonLd(prod, pageUrl, desc, imgUrl) {
	const scriptId = 'dynamic-product-jsonld'
	let scriptTag = document.getElementById(scriptId)

	if (!prod) {
		if (scriptTag) scriptTag.remove()
		return
	}

	const priceNum = Number(prod.retailPrice || 0)
	const inStock = Number(prod.stock || 0) > 0

	const schema = {
		'@context': 'https://schema.org',
		'@type': 'Product',
		name: prod.name,
		sku: prod.sku,
		description: desc,
		url: pageUrl,
		brand: {
			'@type': 'Brand',
			name: 'СандринТайм',
		},
		offers: {
			'@type': 'Offer',
			url: pageUrl,
			priceCurrency: 'BYN',
			price: priceNum.toFixed(2),
			availability: inStock
				? 'https://schema.org/InStock'
				: 'https://schema.org/OutOfStock',
			seller: {
				'@type': 'Organization',
				name: 'ООО «Сандринтайм»',
			},
		},
	}

	if (imgUrl) {
		schema.image = [imgUrl]
	}

	if (!scriptTag) {
		scriptTag = document.createElement('script')
		scriptTag.id = scriptId
		scriptTag.type = 'application/ld+json'
		document.head.appendChild(scriptTag)
	}
	scriptTag.textContent = JSON.stringify(schema)
}

/**
 * Синхронизирует FAQPage JSON-LD только со страницей /cooperation,
 * чтобы разметка соответствовала видимому FAQ.
 * Keeps FAQPage JSON-LD only on /cooperation so it matches visible FAQ content.
 */
function setFaqJsonLd(enabled) {
	const scriptId = 'dynamic-faq-jsonld'
	let scriptTag = document.getElementById(scriptId)

	if (!enabled) {
		if (scriptTag) scriptTag.remove()
		return
	}

	if (!scriptTag) {
		scriptTag = document.createElement('script')
		scriptTag.id = scriptId
		scriptTag.type = 'application/ld+json'
		document.head.appendChild(scriptTag)
	}
	scriptTag.textContent = JSON.stringify(COOPERATION_FAQ_SCHEMA)
}

export function useSeoMeta(selectedProduct) {
	const route = useRoute()

	watch(
		[selectedProduct, () => route.fullPath],
		([prod]) => {
			const cleanPath =
				route.path === '/' ? '/' : route.path.replace(/\/+$/, '')
			const routeCanonicalUrl = `${SITE_ORIGIN}${cleanPath}`

			// 1. Карточка товара / Product card
			if (prod) {
				const encodedSku = encodeURIComponent(String(prod.sku || '').trim())
				const productCanonicalUrl = encodedSku
					? `${SITE_ORIGIN}/product/${encodedSku}`
					: routeCanonicalUrl

				const priceText = `${Number(prod.retailPrice || 0)
					.toFixed(2)
					.replace('.', ',')} BYN`
				const title = `${prod.name} (Арт. ${prod.sku}) — ${priceText} | СандринТайм`
				const desc =
					prod.description ||
					`${prod.name}. ${prod.specs || ''}. Официальная гарантия, доставка по всей Республике Беларусь.`
				const imgUrl = prod.image
					? new URL(resolveImageUrl(prod.image), SITE_ORIGIN).href
					: DEFAULT_OG_IMAGE

				document.title = title
				setCanonicalLink(productCanonicalUrl)
				setMetaTag('name', 'description', desc)
				setMetaTag('property', 'og:type', 'product')
				setMetaTag('property', 'og:title', title)
				setMetaTag('property', 'og:description', desc)
				setMetaTag('property', 'og:url', productCanonicalUrl)
				setMetaTag('property', 'og:image', imgUrl)
				setMetaTag('name', 'twitter:title', title)
				setMetaTag('name', 'twitter:description', desc)
				setMetaTag('name', 'twitter:image', imgUrl)

				setProductJsonLd(prod, productCanonicalUrl, desc, imgUrl)
				setFaqJsonLd(false)
				return
			}

			// 2. Обычная страница / Regular page
			const routeName = route.name || 'home'
			const defaultTitle =
				TITLES_BY_ROUTE[routeName] || TITLES_BY_ROUTE.home || DEFAULT_TITLE
			const defaultDesc = DESCRIPTIONS_BY_ROUTE[routeName] || DEFAULT_DESC
			const defaultImg = DEFAULT_OG_IMAGE

			document.title = defaultTitle
			setCanonicalLink(routeCanonicalUrl)
			setMetaTag('name', 'description', defaultDesc)
			setMetaTag('property', 'og:type', 'website')
			setMetaTag('property', 'og:title', defaultTitle)
			setMetaTag('property', 'og:description', defaultDesc)
			setMetaTag('property', 'og:url', routeCanonicalUrl)
			setMetaTag('property', 'og:image', defaultImg)
			setMetaTag('name', 'twitter:title', defaultTitle)
			setMetaTag('name', 'twitter:description', defaultDesc)
			setMetaTag('name', 'twitter:image', defaultImg)

			setProductJsonLd(null, routeCanonicalUrl, defaultDesc, defaultImg)
			setFaqJsonLd(routeName === 'cooperation')
		},
		{ immediate: true },
	)
}
