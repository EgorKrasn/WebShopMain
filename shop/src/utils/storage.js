/**
 * Безопасный парсинг JSON из localStorage.
 * Safe JSON parsing from localStorage.
 *
 * @param {string|null} raw
 * @param {*} fallback
 * @returns {*}
 */
export function safeParseJSON(raw, fallback = null) {
	if (!raw) return fallback
	try {
		return JSON.parse(raw)
	} catch {
		return fallback
	}
}

/**
 * Проверка схемы пользователя, восстановленного из localStorage.
 * Validate the user schema restored from localStorage.
 *
 * Должны совпадать с бэкендом / Must match the backend:
 * - id: number
 * - role: 'retail' | 'wholesale' | 'admin'
 * - email: string
 *
 * @param {*} user
 * @returns {boolean}
 */
export function isValidUser(user) {
	if (!user || typeof user !== 'object') return false
	if (typeof user.id !== 'number' || user.id <= 0) return false
	if (typeof user.role !== 'string') return false
	if (!['retail', 'wholesale', 'admin'].includes(user.role)) return false
	if (typeof user.email !== 'string' || !user.email.includes('@')) return false
	return true
}

/**
 * Проверка токена: непустая строка, похожая на JWT (3 сегмента через точку).
 * Validate a token: non-empty string looking like a JWT (3 dot-separated segments).
 *
 * @param {*} token
 * @returns {boolean}
 */
export function isValidToken(token) {
	if (typeof token !== 'string') return false
	const parts = token.split('.')
	return parts.length === 3 && parts.every(p => p.length > 0)
}
