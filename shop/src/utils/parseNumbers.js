export const parseOptionalNumber = raw => {
	if (raw === undefined || raw === null) return null
	const str = String(raw).trim().replace(',', '.')
	if (str === '') return null
	const num = Number(str)
	return Number.isFinite(num) ? num : null
}

export const parseOptionalInt = raw => {
	if (raw === undefined || raw === null) return null
	const str = String(raw).trim().replace(',', '.')
	if (str === '') return null
	const num = Number(str)
	return Number.isFinite(num) ? Math.trunc(num) : null
}
