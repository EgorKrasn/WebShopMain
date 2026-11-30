<script>
import {
  Clock,
  CalendarClock,
  AlarmClock,
  Monitor,
  Calculator,
  Watch,
  Link2,
  Frame,
  Sparkles,
  Gift,
  Percent,
  Cpu,
  Lightbulb,
  BatteryCharging,
  LayoutGrid,
  Thermometer,
  Radio
} from 'lucide-vue-next'

// Единый справочник доступных иконок для селектора в админке и отрисовки в каталоге
export const CATEGORY_ICON_OPTIONS = [
  { key: 'clock', label: 'Часы настенные', component: Clock },
  { key: 'table_clock', label: 'Часы настольные', component: CalendarClock },
  { key: 'alarm', label: 'Будильники', component: AlarmClock },
  { key: 'digital_clock', label: 'Часы электронные', component: Monitor },
  { key: 'calculator', label: 'Калькуляторы', component: Calculator },
  { key: 'watch', label: 'Часы наручные', component: Watch },
  { key: 'straps', label: 'Ремешки, браслеты', component: Link2 },
  { key: 'photo_frame', label: 'Фоторамки', component: Frame },
  { key: 'new', label: 'Новинки / Хиты', component: Sparkles },
  { key: 'gift', label: 'Подарки', component: Gift },
  { key: 'promo', label: 'Скидки / Акции', component: Percent },
  { key: 'electronics', label: 'Электроника', component: Cpu },
  { key: 'lightbulb', label: 'Подсветка', component: Lightbulb },
  { key: 'accessories', label: 'Батарейки', component: BatteryCharging }
]

// Словарь всех ключей + обратная совместимость со старыми ключами и эмодзи из БД
const iconMap = {
  all: LayoutGrid,
  ...Object.fromEntries(CATEGORY_ICON_OPTIONS.map((item) => [item.key, item.component])),

  // Обратная совместимость со старыми ключами и эмодзи
  weather: Thermometer,
  radio: Radio,
  '⌚': Watch,
  '🕰️': Clock,
  '🕰': Clock,
  '⏰': AlarmClock,
  '⏱️': AlarmClock,
  '🌡️': Thermometer,
  '🌡': Thermometer,
  '⛅': Thermometer,
  '📻': Radio,
  '🔋': BatteryCharging,
  '🔌': Cpu,
  '🎁': Gift,
  '✨': Sparkles,
  '📋': LayoutGrid
}
</script>


<script setup>
import { computed } from 'vue'

const props = defineProps({
  icon: {
    type: String,
    default: ''
  },
  size: {
    type: [Number, String],
    default: 18
  }
})

const resolvedComponent = computed(() => {
  const key = (props.icon || '').trim()
  return iconMap[key] || Watch
})
</script>

<template>
  <component
    :is="resolvedComponent"
    :size="Number(size)"
    :stroke-width="2"
    class="category-svg-icon"
  />
</template>

<style scoped>
.category-svg-icon {
  display: inline-block;
  vertical-align: middle;
  flex-shrink: 0;
}
</style>
