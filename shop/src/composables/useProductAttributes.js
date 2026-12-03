import { ref } from 'vue'

export function useProductAttributes(attributesRef, emit) {
	const draggedAttrIndex = ref(null)
	const dragOverAttrIndex = ref(null)
	const ATTR_CLIPBOARD_KEY = 'sandrintime_copied_attributes'
	const copiedAttributes = ref([])

	// Восстановление буфера из localStorage
	try {
		const savedAttrs = localStorage.getItem(ATTR_CLIPBOARD_KEY)
		if (savedAttrs) {
			const parsed = JSON.parse(savedAttrs)
			if (Array.isArray(parsed)) copiedAttributes.value = parsed
		}
	} catch {
		/* ignore */
	}

	const addAttributeRow = () =>
		attributesRef.value.push({ label: '', value: '' })
	const removeAttributeRow = index => attributesRef.value.splice(index, 1)

	const onAttrDragStart = (index, event) => {
		draggedAttrIndex.value = index
		if (event.dataTransfer) {
			event.dataTransfer.effectAllowed = 'move'
			event.dataTransfer.setData('text/plain', String(index))
		}
	}

	const onAttrDragOver = (index, event) => {
		event.preventDefault()
		if (draggedAttrIndex.value === null || draggedAttrIndex.value === index)
			return
		dragOverAttrIndex.value = index
	}

	const onAttrDrop = (targetIndex, event) => {
		event.preventDefault()
		const fromIndex = draggedAttrIndex.value
		if (fromIndex !== null && fromIndex !== targetIndex) {
			const movedItem = attributesRef.value.splice(fromIndex, 1)[0]
			attributesRef.value.splice(targetIndex, 0, movedItem)
		}
		draggedAttrIndex.value = null
		dragOverAttrIndex.value = null
	}

	const onAttrDragEnd = () => {
		draggedAttrIndex.value = null
		dragOverAttrIndex.value = null
	}

	const copyProductAttributes = () => {
		const validAttrs = attributesRef.value
			.map(a => ({
				label: String(a.label || '').trim(),
				value: String(a.value || '').trim(),
			}))
			.filter(a => a.label || a.value)

		if (validAttrs.length === 0) {
			emit('error', 'Нет заполненных характеристик для копирования')
			return
		}

		copiedAttributes.value = validAttrs
		try {
			localStorage.setItem(ATTR_CLIPBOARD_KEY, JSON.stringify(validAttrs))
		} catch {
			/* ignore */
		}
		emit('toast', `Скопировано характеристик: ${validAttrs.length} шт.`)
	}

	const pasteProductAttributes = () => {
		if (
			!Array.isArray(copiedAttributes.value) ||
			copiedAttributes.value.length === 0
		) {
			emit('error', 'Буфер характеристик пуст — сначала нажмите «Копировать»')
			return
		}
		attributesRef.value = copiedAttributes.value.map(a => ({
			label: a.label,
			value: a.value,
		}))
		emit('toast', `Вставлено характеристик: ${attributesRef.value.length} шт.`)
	}

	return {
		copiedAttributes,
		draggedAttrIndex,
		dragOverAttrIndex,
		addAttributeRow,
		removeAttributeRow,
		onAttrDragStart,
		onAttrDragOver,
		onAttrDrop,
		onAttrDragEnd,
		copyProductAttributes,
		pasteProductAttributes,
	}
}
