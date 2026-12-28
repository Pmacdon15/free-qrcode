export interface ColorPreset {
	id: string
	name: string
	fg: string
	bg: string
}

export const DEFAULT_FG_COLOR = '#111111'
export const DEFAULT_BG_COLOR = '#ffffff'

export const COLOR_PRESETS: readonly ColorPreset[] = [
	{
		id: 'classic-ink',
		name: 'Classic Ink',
		fg: '#111111',
		bg: '#ffffff',
	},
	{
		id: 'blueprint',
		name: 'Blueprint',
		fg: '#1e3a8a',
		bg: '#ffffff',
	},
	{
		id: 'forest',
		name: 'Forest',
		fg: '#14532d',
		bg: '#f8fafc',
	},
	{
		id: 'espresso',
		name: 'Espresso',
		fg: '#292524',
		bg: '#faf7f2',
	},
	{
		id: 'terracotta',
		name: 'Terracotta',
		fg: '#9a3412',
		bg: '#fffbf7',
	},
	{
		id: 'inverted',
		name: 'Inverted',
		fg: '#ffffff',
		bg: '#111111',
	},
] as const

export function normalizeHex(input: string): string | null {
	const cleaned = input.trim().replace(/^#/, '')
	if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
		const expanded = cleaned
			.split('')
			.map((ch) => ch + ch)
			.join('')
			.toLowerCase()
		return `#${expanded}`
	}
	if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
		return `#${cleaned.toLowerCase()}`
	}
	return null
}

export function hexToRgb(
	hex: string,
): { r: number; g: number; b: number } | null {
	const normalized = normalizeHex(hex)
	if (!normalized) return null
	const num = Number.parseInt(normalized.slice(1), 16)
	return {
		r: (num >> 16) & 255,
		g: (num >> 8) & 255,
		b: num & 255,
	}
}

function linearizeChannel(channel: number): number {
	const srgb = channel / 255
	return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

export function getRelativeLuminance(hex: string): number {
	const rgb = hexToRgb(hex)
	if (!rgb) return 0
	const r = linearizeChannel(rgb.r)
	const g = linearizeChannel(rgb.g)
	const b = linearizeChannel(rgb.b)
	return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function getContrastRatio(fgHex: string, bgHex: string): number {
	const l1 = getRelativeLuminance(fgHex)
	const l2 = getRelativeLuminance(bgHex)
	const lighter = Math.max(l1, l2)
	const darker = Math.min(l1, l2)
	return (lighter + 0.05) / (darker + 0.05)
}

export type ScannabilityStatus = 'good' | 'caution' | 'poor'

export interface ScannabilityAssessment {
	ratio: number
	formattedRatio: string
	status: ScannabilityStatus
	label: string
	detail: string
	isInverted: boolean
}

export function evaluateQrScannability(
	fgHex: string,
	bgHex: string,
): ScannabilityAssessment {
	const fgLum = getRelativeLuminance(fgHex)
	const bgLum = getRelativeLuminance(bgHex)
	const ratio = getContrastRatio(fgHex, bgHex)
	const formattedRatio = `${ratio.toFixed(1)}:1`
	const isInverted = fgLum > bgLum + 0.02

	if (ratio < 3) {
		return {
			ratio,
			formattedRatio,
			status: 'poor',
			label: 'Hard to scan',
			detail: 'Contrast is below 3:1. Increase the difference between ink and background.',
			isInverted,
		}
	}

	if (isInverted) {
		if (ratio >= 4.5) {
			return {
				ratio,
				formattedRatio,
				status: 'caution',
				label: 'Inverted · Scannable',
				detail: 'Modern cameras scan light-on-dark codes, though older scanners prefer dark on light.',
				isInverted: true,
			}
		}
		return {
			ratio,
			formattedRatio,
			status: 'caution',
			label: 'Inverted · Low margin',
			detail: 'Light-on-dark with moderate contrast. Higher contrast improves scan reliability.',
			isInverted: true,
		}
	}

	if (ratio >= 7) {
		return {
			ratio,
			formattedRatio,
			status: 'good',
			label: 'Easy to scan',
			detail: 'High ink-to-paper contrast for screens and print.',
			isInverted: false,
		}
	}

	if (ratio >= 4.5) {
		return {
			ratio,
			formattedRatio,
			status: 'good',
			label: 'Scannable',
			detail: 'Reliable contrast for cameras in normal lighting.',
			isInverted: false,
		}
	}

	return {
		ratio,
		formattedRatio,
		status: 'caution',
		label: 'Fair contrast',
		detail: 'Scans in bright light, though 4.5:1 or higher is safer for print.',
		isInverted: false,
	}
}
