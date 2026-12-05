import {
	Clock,
	Calculator,
	Receipt,
	BadgeCheck,
	ClipboardCheck,
	Boxes,
	Truck,
	Store,
	CheckCircle2,
	XCircle,
} from 'lucide-vue-next'

/**
 * Нормализация legacy-статусов из старых заказов в БД.
 * Normalize legacy statuses from older database records.
 */
export function normalizeOrderStatus(status) {
	if (status === 'europost_pending') return 'delivery_clarifying'
	return status || 'processing'
}

/**
 * Единый справочник статусов заказа.
 * Single source of truth for order statuses across admin, account, and Excel export.
 */
export const ORDER_STATUS_META = {
	processing: {
		value: 'processing',
		label: 'В обработке',
		shortLabel: 'В обработке',
		icon: Clock,
		bg: '#e0f2fe',
		color: '#0369a1',
		isArchive: false,
	},
	delivery_clarifying: {
		value: 'delivery_clarifying',
		label: 'Уточняется стоимость доставки',
		shortLabel: 'Уточн. доставка',
		icon: Calculator,
		bg: '#fef3c7',
		color: '#92400e',
		isArchive: false,
	},
	awaiting_payment: {
		value: 'awaiting_payment',
		label: 'Ожидает оплаты / Счёт выставлен',
		shortLabel: 'Ожидает оплаты',
		icon: Receipt,
		bg: '#ffedd5',
		color: '#9a3412',
		isArchive: false,
	},
	paid: {
		value: 'paid',
		label: 'Оплачен',
		shortLabel: 'Оплачен',
		icon: BadgeCheck,
		bg: '#ccfbf1',
		color: '#0f766e',
		isArchive: false,
	},
	accepted: {
		value: 'accepted',
		label: 'Принят в работу',
		shortLabel: 'Принят в работу',
		icon: ClipboardCheck,
		bg: '#dbeafe',
		color: '#1d4ed8',
		isArchive: false,
	},
	assembling: {
		value: 'assembling',
		label: 'На сборке',
		shortLabel: 'На сборке',
		icon: Boxes,
		bg: '#e0e7ff',
		color: '#4338ca',
		isArchive: false,
	},
	shipped: {
		value: 'shipped',
		label: 'Передан в доставку',
		shortLabel: 'В доставке',
		icon: Truck,
		bg: '#ede9fe',
		color: '#5b21b6',
		isArchive: false,
	},
	ready_pickup: {
		value: 'ready_pickup',
		label: 'Готов к отгрузке / Самовывозу',
		shortLabel: 'Готов к отгрузке',
		icon: Store,
		bg: '#dcfce7',
		color: '#166534',
		isArchive: false,
	},
	completed: {
		value: 'completed',
		label: 'Выполнен / Доставлен',
		shortLabel: 'Выполнен',
		icon: CheckCircle2,
		bg: '#f1f5f9',
		color: '#334155',
		isArchive: true,
	},
	cancelled: {
		value: 'cancelled',
		label: 'Отменён',
		shortLabel: 'Отменён',
		icon: XCircle,
		bg: '#fee2e2',
		color: '#b91c1c',
		isArchive: true,
	},
}

/** Список всех статусов в логическом порядке воронки (для <select> в админке) */
export const ORDER_STATUS_LIST = Object.values(ORDER_STATUS_META)

/** Список только активных статусов (для кнопок-фильтров в AdminOrdersTab) */
export const ACTIVE_ORDER_STATUS_LIST = ORDER_STATUS_LIST.filter(
	s => !s.isArchive,
)

/** Получить метаданные статуса (с автоматической нормализацией legacy-ключей) */
export function getOrderStatusMeta(status) {
	const normalized = normalizeOrderStatus(status)
	return ORDER_STATUS_META[normalized] || ORDER_STATUS_META.processing
}
