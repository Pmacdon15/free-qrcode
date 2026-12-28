export type DetectedContentKind =
	| 'empty'
	| 'url'
	| 'bare-url'
	| 'email'
	| 'phone'
	| 'wifi'
	| 'text'

export interface ContentAnalysis {
	kind: DetectedContentKind
	label: string
	encodedValue: string
	suggestion: {
		actionLabel: string
		nextValue: string
	} | null
}

const EXPLICIT_SCHEME_RE = /^[a-zA-Z][a-zA-Z\d+\-.]*:/
const BARE_DOMAIN_RE =
	/^(?:www\.)?[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}(?:[/?#][^\s]*)?$/
const PLAIN_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PLAIN_PHONE_RE = /^\+?[\d\s().-]{7,20}$/

export function analyzeQrContent(rawInput: string): ContentAnalysis {
	const trimmed = rawInput.trim()

	if (!trimmed) {
		return {
			kind: 'empty',
			label: 'Empty',
			encodedValue: '',
			suggestion: null,
		}
	}

	if (/^WIFI:/i.test(trimmed)) {
		return {
			kind: 'wifi',
			label: 'Wi-Fi',
			encodedValue: trimmed,
			suggestion: null,
		}
	}

	if (/^mailto:/i.test(trimmed)) {
		return {
			kind: 'email',
			label: 'Email link',
			encodedValue: trimmed,
			suggestion: null,
		}
	}

	if (/^tel:/i.test(trimmed)) {
		return {
			kind: 'phone',
			label: 'Phone link',
			encodedValue: trimmed,
			suggestion: null,
		}
	}

	if (/^https?:\/\//i.test(trimmed) || EXPLICIT_SCHEME_RE.test(trimmed)) {
		return {
			kind: 'url',
			label: /^https?:\/\//i.test(trimmed) ? 'URL' : 'URI',
			encodedValue: trimmed,
			suggestion: null,
		}
	}

	if (PLAIN_EMAIL_RE.test(trimmed)) {
		return {
			kind: 'email',
			label: 'Email',
			encodedValue: trimmed,
			suggestion: {
				actionLabel: 'Add mailto:',
				nextValue: `mailto:${trimmed}`,
			},
		}
	}

	if (!trimmed.includes(' ') && BARE_DOMAIN_RE.test(trimmed)) {
		return {
			kind: 'bare-url',
			label: 'Web address',
			encodedValue: trimmed,
			suggestion: {
				actionLabel: 'Add https://',
				nextValue: `https://${trimmed}`,
			},
		}
	}

	if (
		PLAIN_PHONE_RE.test(trimmed) &&
		/\d{7,}/.test(trimmed.replace(/\D/g, ''))
	) {
		const compactDigits = trimmed.replace(/[^\d+]/g, '')
		return {
			kind: 'phone',
			label: 'Phone',
			encodedValue: trimmed,
			suggestion: {
				actionLabel: 'Add tel:',
				nextValue: `tel:${compactDigits}`,
			},
		}
	}

	return {
		kind: 'text',
		label: 'Plain text',
		encodedValue: trimmed,
		suggestion: null,
	}
}

export function normalizeOnSubmit(rawInput: string): string {
	const analysis = analyzeQrContent(rawInput)
	if (analysis.kind === 'bare-url' && analysis.suggestion) {
		return analysis.suggestion.nextValue
	}
	return rawInput.trim()
}

export function buildExportFilename(
	value: string,
	extension: 'png' | 'svg',
): string {
	const trimmed = value.trim()
	if (!trimmed) return `qr-code.${extension}`

	try {
		if (/^https?:\/\//i.test(trimmed)) {
			const parsed = new URL(trimmed)
			const host = parsed.hostname.replace(/^www\./, '')
			const slug = host
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, '-')
				.replace(/^-|-$/g, '')
				.slice(0, 32)
			if (slug) return `qr-${slug}.${extension}`
		}
	} catch {
		// Fall back to plain sanitization below
	}

	const fallbackSlug = trimmed
		.toLowerCase()
		.replace(/^mailto:|^tel:/, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')
		.slice(0, 28)

	return fallbackSlug
		? `qr-${fallbackSlug}.${extension}`
		: `qr-code.${extension}`
}
