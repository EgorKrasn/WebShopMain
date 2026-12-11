import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { resolveImageUrl } from '../services/api.js'

const TITLES_BY_ROUTE = {
	catalog: 'Каталог часов и интерьерной электроники — СандринТайм',
	about: 'О компании ООО «Сандринтайм» — СандринТайм',
	cooperation:
		'Условия сотрудничества для оптовых и розничных клиентов — СандринТайм',
	privacy: 'Политика в отношении обработки персональных данных — СандринТайм',
}



const DEFAULT_TITLE =
	'СандринТайм — интернет-магазин часов и интерьерной электроники в Беларуси'

const DEFAULT_DESC =
	'Наручные, настенные и настольные часы, будильники, метеостанции и интерьерная электроника. Розница и оптовые поставки по всей Беларуси.'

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
 * Динамические SEO и Open Graph метатеги по текущему товару / маршруту.
 * Dynamic SEO and Open Graph meta tags based on current product / route.
 *
 * @param {import('vue').Ref<object|null>} selectedProduct — ref с открытой карточкой товара
 */
export function useSeoMeta(selectedProduct) {
	const route = useRoute()

	watch(
		[selectedProduct, () => route.name],
		([prod, currentRouteName]) => {
			const pageUrl = window.location.href

			// 1. Карточка товара / Product card
			if (prod) {
				const priceText = `${Number(prod.retailPrice || 0)
					.toFixed(2)
					.replace('.', ',')} BYN`
				const title = `${prod.name} (Арт. ${prod.sku}) — ${priceText} | СандринТайм`
				const desc =
					prod.description ||
					`${prod.name}. ${prod.specs || ''}. Официальная гарантия, доставка по Беларуси и самовывоз в Минске.`
				const imgUrl = prod.image
					? new URL(resolveImageUrl(prod.image), window.location.origin).href
					: ''

				document.title = title
				setMetaTag('name', 'description', desc)
				setMetaTag('property', 'og:type', 'product')
				setMetaTag('property', 'og:title', title)
				setMetaTag('property', 'og:description', desc)
				setMetaTag('property', 'og:url', pageUrl)
				if (imgUrl) {
					setMetaTag('property', 'og:image', imgUrl)
				}
				return
			}

			// 2. Обычная страница / Regular page
			const defaultTitle = TITLES_BY_ROUTE[currentRouteName] || DEFAULT_TITLE

			document.title = defaultTitle
			setMetaTag('name', 'description', DEFAULT_DESC)
			setMetaTag('property', 'og:type', 'website')
			setMetaTag('property', 'og:title', defaultTitle)
			setMetaTag('property', 'og:description', DEFAULT_DESC)
			setMetaTag('property', 'og:url', pageUrl)
		},
		{ immediate: true },
	)
}
