import { onMounted, onUnmounted, ref } from 'vue'

/**
 * Анимированные стрелочные часы с плавным ходом секундной стрелки (60 FPS).
 * Animated analog clock with a smooth 60 FPS second hand.
 *
 * Возвращает реактивные углы стрелок и цифровое время HH:MM.
 * Returns reactive hand angles and HH:MM digital time.
 */
export function useAnimatedClock() {
	const hourDeg = ref(0)
	const minuteDeg = ref(0)
	const secondDeg = ref(0)
	const digitalTime = ref('')
	let rafId = null

	const updateClock = () => {
		const now = new Date()
		const ms = now.getMilliseconds()
		const sec = now.getSeconds() + ms / 1000
		const min = now.getMinutes() + sec / 60
		const hr = (now.getHours() % 12) + min / 60

		secondDeg.value = sec * 6
		minuteDeg.value = min * 6
		hourDeg.value = hr * 30

		const hh = String(now.getHours()).padStart(2, '0')
		const mm = String(now.getMinutes()).padStart(2, '0')
		digitalTime.value = `${hh}:${mm}`

		rafId = requestAnimationFrame(updateClock)
	}

	onMounted(() => {
		updateClock()
	})

	onUnmounted(() => {
		if (rafId !== null) {
			cancelAnimationFrame(rafId)
			rafId = null
		}
	})

	return { hourDeg, minuteDeg, secondDeg, digitalTime }
}

/**
 * 60 рисок циферблата: 12 часовых (каждые 5) и 4 четвертных (каждые 15).
 * 60 dial ticks: 12 hour (every 5) and 4 quarter (every 15).
 * Константа — не зависит от состояния компонента.
 * Constant — independent of component state.
 */
export const dialTicks = Array.from({ length: 60 }, (_, i) => ({
	angle: i * 6,
	isHour: i % 5 === 0,
	isQuarter: i % 15 === 0,
}))
