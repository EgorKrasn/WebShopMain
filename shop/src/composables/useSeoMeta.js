import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { resolveImageUrl } from '../services/api.js'

const SITE_ORIGIN = 'https://sandrintime.by'

const TITLES_BY_ROUTE = {
	catalog: 'Каталог часов и будильников — СандринТайм',
	about: 'О компании ООО «Сандринтайм» — СандринТайм',
	cooperation:
		'Условия сотрудничества для оптовых и розничных клиентов — СандринТайм',
	privacy: 'Политика в отношении обработки персональных данных — СандринТайм',
}

const DEFAULT_TITLE = 'СандринТайм — часы и будильники (Розница и Опт)'

const DEFAULT_DESC =
	'Официальный поставщик часов в Республике Беларусь. Наручные, настенные, настольные часы и будильники с доставкой по РБ.'

/**
 * Устанавливает (или создаёт) мета-тег в <head>.
 * Sets (or creates) a meta tag in <head>.
 *
 * @param {string} attrName  — 'name' | 'property' | ...
 * @param {string} attrValue — 'description' | 'og:title' | ...
 * @param {string} content
 */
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

/**
 * Обновляет канонический URL страницы (<link rel="canonical">) без UTM-параметров.
 * Updates canonical page URL (<link rel="canonical">) without UTM query noise.
 *
 * @param {string} canonicalUrl
 */
function setCanonicalLink(canonicalUrl) {
	let link = document.querySelector('link[rel="canonical"]')
	if (!link) {
		link = document.createElement('link')
		link.setAttribute('rel', 'canonical')
		document.head.appendChild(link)
	}
	link.setAttribute('href', canonicalUrl)
}

/**
 * Управляет динамической микроразметкой Schema.org Product (JSON-LD) для карточки товара.
 * Manages dynamic Schema.org Product (JSON-LD) structured data for product modal.
 *
 * @param {object|null} prod
 * @param {string} pageUrl
 * @param {string} desc
 * @param {string} imgUrl
 */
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
			availability: inStock ? 'https://schema.org' : 'https://schema.org',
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
 * Динамические SEO, Open Graph и Schema.org метатеги по текущему товару / маршруту.
 * Dynamic SEO, Open Graph and Schema.org meta tags based on current product / route.
 *
 * @param {import('vue').Ref<object|null>} selectedProduct — ref с открытой карточкой товара
 */
export function useSeoMeta(selectedProduct) {
	const route = useRoute()

	watch(
		[selectedProduct, () => route.fullPath],
		([prod]) => {
			// Формируем чистый канонический путь без лишних query-меток / Clean canonical path
			const cleanPath =
				route.path === '/' ? '/' : route.path.replace(/\/+$/, '')
			const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`

			// 1. Карточка товара / Product card
			if (prod) {
				const priceText = `${Number(prod.retailPrice || 0)
					.toFixed(2)
					.replace('.', ',')} BYN`
				const title = `${prod.name} (Арт. ${prod.sku}) — ${priceText} | СандринТайм`
				const desc =
					prod.description ||
					`${prod.name}. ${prod.specs || ''}. Официальная гарантия, доставка по всей Республике Беларусь.`
				const imgUrl = prod.image
					? new URL(resolveImageUrl(prod.image), SITE_ORIGIN).href
					: `${SITE_ORIGIN}/favicon.png`

				document.title = title
				setCanonicalLink(canonicalUrl)
				setMetaTag('name', 'description', desc)
				setMetaTag('property', 'og:type', 'product')
				setMetaTag('property', 'og:title', title)
				setMetaTag('property', 'og:description', desc)
				setMetaTag('property', 'og:url', canonicalUrl)
				setMetaTag('property', 'og:image', imgUrl)
				setMetaTag('name', 'twitter:title', title)
				setMetaTag('name', 'twitter:description', desc)
				setMetaTag('name', 'twitter:image', imgUrl)

				setProductJsonLd(prod, canonicalUrl, desc, imgUrl)
				return
			}

			// 2. Обычная страница / Regular page
			const defaultTitle = TITLES_BY_ROUTE[route.name] || DEFAULT_TITLE
			const defaultImg = `${SITE_ORIGIN}/favicon.png`

			document.title = defaultTitle
			setCanonicalLink(canonicalUrl)
			setMetaTag('name', 'description', DEFAULT_DESC)
			setMetaTag('property', 'og:type', 'website')
			setMetaTag('property', 'og:title', defaultTitle)
			setMetaTag('property', 'og:description', DEFAULT_DESC)
			setMetaTag('property', 'og:url', canonicalUrl)
			setMetaTag('property', 'og:image', defaultImg)
			setMetaTag('name', 'twitter:title', defaultTitle)
			setMetaTag('name', 'twitter:description', DEFAULT_DESC)
			setMetaTag('name', 'twitter:image', defaultImg)

			setProductJsonLd(null, canonicalUrl, DEFAULT_DESC, defaultImg)
		},
		{ immediate: true },
	)
}
