/**
 * Форматирует число как цену в белорусском формате (запятая, 2 знака).
 * Formats a number as BYN price (comma, 2 decimals).
 *
 * @param {number|string} value
 * @returns {string}
 */
export function formatPrice(value) {
	return Number(value || 0)
		.toFixed(2)
		.replace('.', ',')
}
