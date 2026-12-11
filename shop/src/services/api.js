const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
const BACKEND_ORIGIN = API_URL.replace(/\/api\/?$/, '')

const TOKEN_KEY = 'sandrintime_token'

export function resolveImageUrl(url) {
	if (!url) return ''
	if (url.startsWith('/uploads/')) {
		return `${BACKEND_ORIGIN}${url}`
	}
	return url
}

function getToken() {
	return localStorage.getItem(TOKEN_KEY)
}

function handleApiError(response, data) {
	if (response.status === 401 && getToken()) {
		localStorage.removeItem(TOKEN_KEY)
	}

	if (response.status === 429) {
		throw new Error(
			'Слишком много запросов. Пожалуйста, подождите немного и попробуйте снова.',
		)
	}

	let errorMessage = 'Ошибка при обращении к серверу'
	if (typeof data?.detail === 'string') {
		errorMessage = data.detail
	} else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
		// Pydantic v2 возвращает массив ошибок валидации / Pydantic v2 returns an array of validation errors
		errorMessage = data.detail[0].msg.replace('Value error, ', '')
	}
	throw new Error(errorMessage)
}

async function request(endpoint, options = {}) {
	const token = getToken()

	const headers = {
		'Content-Type': 'application/json',
		...(token ? { Authorization: `Bearer ${token}` } : {}),
		...options.headers,
	}

	const response = await fetch(`${API_URL}${endpoint}`, {
		...options,
		headers,
	})

	const data = await response.json().catch(() => ({}))

	if (!response.ok) {
		handleApiError(response, data)
	}

	return data
}

async function requestFormData(endpoint, formData) {
	const token = getToken()
	const response = await fetch(`${API_URL}${endpoint}`, {
		method: 'POST',
		headers: token ? { Authorization: `Bearer ${token}` } : {},
		body: formData,
	})

	const data = await response.json().catch(() => ({}))
	if (!response.ok) {
		handleApiError(response, data)
	}
	return data
}

export const api = {
	getProducts() {
		return request('/products')
	},
	register(payload) {
		return request('/auth/register', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	login(payload) {
		return request('/auth/login', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	forgotPassword(payload) {
		return request('/auth/forgot-password', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	resetPassword(payload) {
		return request('/auth/reset-password', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	createOrder(payload) {
		return request('/orders', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	switchRole(payload) {
		return request('/auth/role', {
			method: 'PATCH',
			body: JSON.stringify(payload),
		})
	},
	getMe() {
		return request('/auth/me')
	},
	getOrders() {
		return request('/orders')
	},
	checkUnp(unp) {
		return request(`/unp/${unp}`)
	},
	getCategories() {
		return request('/categories')
	},
	async sendExcelToEmail(blob, filename, docType = 'pricelist') {
		const formData = new FormData()
		formData.append('file', blob, filename)

		const token = getToken()
		const params = new URLSearchParams({ doc_type: docType })
		const response = await fetch(
			`${API_URL}/email/send-excel?${params.toString()}`,
			{
				method: 'POST',
				headers: token ? { Authorization: `Bearer ${token}` } : {},
				body: formData,
			},
		)

		const data = await response.json().catch(() => ({}))
		if (!response.ok) {
			handleApiError(response, data)
		}
		return data
	},

	// --- АДМИН-ПАНЕЛЬ ---
	adminGetWholesaleRequests() {
		return request('/admin/wholesale-requests')
	},
	adminReviewWholesale(userId, decision) {
		return request(`/admin/users/${userId}/wholesale-status`, {
			method: 'PATCH',
			body: JSON.stringify({ decision }),
		})
	},
	async adminSendWholesaleNewsletter({
		subject,
		message,
		userIds = [],
		priceBlob = null,
		priceFilename = '',
	}) {
		const formData = new FormData()
		formData.append('subject', subject)
		formData.append('message', message)
		formData.append('user_ids_json', JSON.stringify(userIds))
		if (priceBlob && priceFilename) {
			formData.append('file', priceBlob, priceFilename)
		}

		return requestFormData('/admin/wholesale/newsletter', formData)
	},
	adminGetOrders(statusFilter = 'active', limit = 20, offset = 0) {
		const params = new URLSearchParams({
			status_filter: statusFilter,
			limit: String(limit),
			offset: String(offset),
		})
		return request(`/admin/orders?${params.toString()}`)
	},
	adminDeleteOrder(orderId) {
		return request(`/admin/orders/${orderId}`, {
			method: 'DELETE',
		})
	},
	adminUpdateOrder(orderId, payload) {
		return request(`/admin/orders/${orderId}`, {
			method: 'PATCH',
			body: JSON.stringify(payload),
		})
	},
	adminCreateProduct(payload) {
		return request('/admin/products', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	adminUpdateProduct(productId, payload) {
		return request(`/admin/products/${productId}`, {
			method: 'PUT',
			body: JSON.stringify(payload),
		})
	},
	adminToggleProductVisibility(productId, isHidden) {
		return request(`/admin/products/${productId}/visibility`, {
			method: 'PATCH',
			body: JSON.stringify({ isHidden }),
		})
	},
	adminDeleteProduct(productId) {
		return request(`/admin/products/${productId}`, {
			method: 'DELETE',
		})
	},
	adminBulkDeleteProducts(ids) {
		return request('/admin/products/bulk-delete', {
			method: 'POST',
			body: JSON.stringify({ ids }),
		})
	},
	adminBulkUpdateProducts(payload) {
		return request('/admin/products/bulk-update', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	adminBulkCreateProducts(payload) {
		return request('/admin/products/bulk-create', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	async adminUploadImage(file) {
		const formData = new FormData()
		formData.append('file', file)
		return requestFormData('/admin/upload-image', formData)
	},
	adminCreateCategory(payload) {
		return request('/admin/categories', {
			method: 'POST',
			body: JSON.stringify(payload),
		})
	},
	adminUpdateCategory(categoryId, payload) {
		return request(`/admin/categories/${categoryId}`, {
			method: 'PUT',
			body: JSON.stringify(payload),
		})
	},
	adminDeleteCategory(categoryId) {
		return request(`/admin/categories/${categoryId}`, {
			method: 'DELETE',
		})
	},
	async adminExportBackup() {
		const token = getToken()
		const response = await fetch(`${API_URL}/admin/backup/export`, {
			method: 'GET',
			headers: token ? { Authorization: `Bearer ${token}` } : {},
		})

		if (!response.ok) {
			const data = await response.json().catch(() => ({}))
			handleApiError(response, data)
		}

		const blob = await response.blob()
		const disposition = response.headers.get('Content-Disposition') || ''
		const match = disposition.match(/filename="?([^"]+)"?/i)
		const filename =
			match?.[1] ||
			`sandrintime-backup-${new Date().toISOString().slice(0, 10)}.zip`

		const url = window.URL.createObjectURL(blob)
		const link = document.createElement('a')
		link.href = url
		link.download = filename
		document.body.appendChild(link)
		link.click()
		link.remove()
		window.URL.revokeObjectURL(url)
	},
	async adminImportBackup(file) {
		const formData = new FormData()
		formData.append('file', file)
		return requestFormData('/admin/backup/import', formData)
	},
	adminTestTelegram() {
		return request('/admin/telegram/test', {
			method: 'POST',
		})
	},
	adminTestEmail() {
		return request('/admin/email/test', {
			method: 'POST',
		})
	},
	getDocument(slug) {
		return request(`/documents/${slug}`)
	},
	adminUpdateDocument(slug, payload) {
		return request(`/admin/documents/${slug}`, {
			method: 'PUT',
			body: JSON.stringify(payload),
		})
	},
	adminUploadDocumentDocx(slug, file) {
		const formData = new FormData()
		formData.append('file', file)
		return requestFormData(`/admin/documents/${slug}/upload-docx`, formData)
	},
}
