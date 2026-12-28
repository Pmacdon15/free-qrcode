import type { Metadata } from 'next'

export const SITE_URL = 'https://www.freeqrcode.patmac.ca'
export const SITE_NAME = 'Free QR Code Generator'
export const SITE_SHORT_NAME = 'Free QR Code'
export const SITE_TAGLINE = 'No Login, No Sign-Up, Never Expires'
export const SITE_DEFAULT_TITLE =
	'Free QR Code Generator — No Login, Never Expires'
export const SITE_DESCRIPTION =
	'Create free static QR codes instantly with no login, no sign-up, and no expiration. Customize colors, add a logo, and download PNG or SVG privately in your browser.'
export const SITE_AUTHOR = 'Patrick MacDonald'
export const SITE_AUTHOR_URL = 'https://www.patmac.ca'

export interface SeoRoute {
	path: string
	label: string
	description: string
	changeFrequency: 'weekly' | 'monthly'
	priority: number
}

export const SEO_ROUTES: readonly SeoRoute[] = [
	{
		path: '/',
		label: 'Free QR Code Generator',
		description:
			'Generate permanent static QR codes with custom colors & logo',
		changeFrequency: 'weekly',
		priority: 1,
	},
	{
		path: '/qr-code-with-logo',
		label: 'QR Code with Logo',
		description: 'Add your brand icon or logo to a free static QR code',
		changeFrequency: 'monthly',
		priority: 0.9,
	},
	{
		path: '/permanent-qr-code',
		label: 'Permanent Static QR Codes',
		description: 'Create non-expiring QR codes without redirect traps',
		changeFrequency: 'monthly',
		priority: 0.9,
	},
] as const

export interface HowToStep {
	name: string
	text: string
}

export interface FaqItem {
	question: string
	answer: string
}

export const HOME_HOW_TO_STEPS: readonly HowToStep[] = [
	{
		name: 'Enter your URL or text',
		text: 'Paste or type any website address, menu link, email, phone number, or text into the content field—the live QR specimen updates as you type.',
	},
	{
		name: 'Customize colors and optional logo',
		text: 'Pick a high-contrast studio preset or custom hex colors with the built-in scannability check, and optionally drop in a center logo with Level H error correction.',
	},
	{
		name: 'Download PNG, SVG, or copy',
		text: 'Save a high-resolution 1024px PNG for everyday sharing, a crisp vector SVG for print, or copy straight to your clipboard—no account, no watermark, and no expiration.',
	},
]

export const HOME_FAQS: readonly FaqItem[] = [
	{
		question: 'Are these QR codes really free forever, or do they expire?',
		answer: 'They are 100% free forever and never expire. This tool generates true static QR codes where your destination URL is encoded directly into the square pattern itself. There is no middleman redirect server, no trial countdown, and no subscription paywall.',
	},
	{
		question: 'Do I need to create an account or sign in?',
		answer: 'No. There is no login, no email wall, and no sign-up required at any point—not even to customize colors, add a logo, or download high-resolution PNG and SVG files.',
	},
	{
		question:
			'What is the difference between a static QR code and a "free trial" dynamic QR code?',
		answer: 'Many sites that advertise "free" QR codes actually create dynamic redirect links pointing to their own domain. After 7 to 14 days—or once you hit a scan cap—they disable the redirect and charge a monthly fee to reactivate your printed codes. Static QR codes encode your URL directly, so they keep working as long as your destination webpage exists.',
	},
	{
		question: 'Is my link or uploaded logo sent to a server?',
		answer: 'No. Everything runs locally in your web browser. Your URLs and uploaded logo images are never uploaded to or stored on a backend server, keeping your links and brand assets private.',
	},
	{
		question: 'Will my QR code still scan if I add a logo in the center?',
		answer: 'Yes. Every QR code is generated with Level H error correction (the highest standard, allowing up to 30% of the code to be covered) and automatically clears the modules behind your logo so phone cameras read it reliably. Always test-scan on a phone before printing in bulk.',
	},
	{
		question:
			'Can I use these QR codes for commercial print and marketing?',
		answer: 'Yes. You can use the downloaded PNG and vector SVG QR codes freely on business cards, restaurant menus, product packaging, event posters, storefronts, and client projects with unlimited scans.',
	},
]

export const LOGO_HOW_TO_STEPS: readonly HowToStep[] = [
	{
		name: 'Enter the destination link',
		text: 'Type or paste the URL you want people to visit when they scan your branded QR code—the preview updates live.',
	},
	{
		name: 'Upload your logo and match brand colors',
		text: 'Drag and drop or select a PNG, SVG, JPG, or WebP logo file and choose foreground and background colors verified by the live contrast check.',
	},
	{
		name: 'Download PNG or SVG and test-scan',
		text: 'Download a crisp 1024px PNG or vector SVG without signing up, then point your phone camera at the code to confirm fast scanning before printing.',
	},
]

export const LOGO_FAQS: readonly FaqItem[] = [
	{
		question: 'How does a QR code still work with a logo in the middle?',
		answer: 'QR codes include built-in Reed-Solomon error correction. This generator uses Level H error correction, which lets scanners recover up to 30% of obscured data, and excavates a clean margin behind your logo so the pattern stays crisp and readable.',
	},
	{
		question: 'What logo file format works best for QR codes?',
		answer: 'A square PNG or SVG with a transparent or solid matching background works best. Bold, simple marks—like an app icon or monogram—stay legible at small print sizes much better than wide horizontal wordmarks with tiny text.',
	},
	{
		question: 'Is adding a logo to a QR code free without signing up?',
		answer: 'Yes. Uploading a custom logo, customizing foreground and background colors, and downloading PNG or SVG files are all completely free with no account, watermark, or scan limit.',
	},
	{
		question: 'Is my logo uploaded to your servers?',
		answer: 'No. Your image is read locally in your browser using the FileReader API and composited directly onto your QR code on your device. Your brand assets never leave your browser.',
	},
]

export const PERMANENT_HOW_TO_STEPS: readonly HowToStep[] = [
	{
		name: 'Paste your final destination URL',
		text: 'Enter the exact webpage, menu, booking page, or portfolio link you want encoded permanently—the QR matrix updates immediately.',
	},
	{
		name: 'Style it and check scannability',
		text: 'Customize colors or add a logo if you like, and verify a strong contrast ratio. Because the generator encodes your link directly, no tracking redirect is added.',
	},
	{
		name: 'Download and confirm the direct URL with your camera',
		text: 'Download your PNG or vector SVG and scan it with your phone camera—you will see your own domain in the camera preview, confirming it will never expire.',
	},
]

export const PERMANENT_FAQS: readonly FaqItem[] = [
	{
		question: 'Why do some "free" QR codes stop working after a few weeks?',
		answer: 'Those generators quietly wrap your destination link in their own short redirect URL (a dynamic QR code). Once a hidden free trial ends or a scan cap is reached, their server shows a "QR code deactivated" page until you pay for a subscription.',
	},
	{
		question:
			'How can I tell if a QR code is truly permanent before I print it?',
		answer: 'Point your phone camera at the QR code and look at the URL banner before tapping it. If it displays your exact website address (for example, yoursite.com/menu), it is a static QR code that cannot be turned off by a third party. If it shows an unfamiliar short link domain, it is a redirect that can expire.',
	},
	{
		question:
			'If this website ever went offline, would my downloaded QR codes still scan?',
		answer: 'Yes. Static QR codes are completely self-contained—your URL is stored directly inside the black-and-white (or colored) squares. They do not contact freeqrcode.patmac.ca when scanned, so they work forever as long as your target URL stays live.',
	},
	{
		question: 'Is there any scan limit on static QR codes created here?',
		answer: 'None at all. Because scans go straight from the camera to your website without passing through an intermediary server, there is no counter and no limit—whether scanned 10 times or 10 million times.',
	},
]

export const SITE_KEYWORDS: string[] = [
	'free QR code generator',
	'QR code generator no login',
	'no sign up QR code generator',
	'static QR code generator',
	'permanent QR code',
	'QR code never expires',
	'QR code generator with logo free',
	'custom color QR code',
	'free QR code PNG download',
	'private client-side QR code generator',
]

export function buildPageMetadata({
	title,
	description,
	path,
	keywords,
}: {
	title?: string
	description: string
	path: string
	keywords?: string[]
}): Metadata {
	const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`
	const socialTitle = title ? `${title} | ${SITE_NAME}` : SITE_DEFAULT_TITLE

	return {
		...(title ? { title } : {}),
		description,
		...(keywords ? { keywords } : {}),
		alternates: {
			canonical: path,
		},
		openGraph: {
			type: 'website',
			locale: 'en_US',
			url: canonicalUrl,
			siteName: SITE_NAME,
			title: socialTitle,
			description,
			images: [
				{
					url: '/opengraph-image',
					width: 1200,
					height: 630,
					alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title: socialTitle,
			description,
			images: ['/twitter-image'],
		},
	}
}

export function buildWebSiteJsonLd(): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: SITE_NAME,
		alternateName: ['Free QR Code', 'Free Static QR Code Generator'],
		url: SITE_URL,
		description: SITE_DESCRIPTION,
		inLanguage: 'en',
		publisher: {
			'@type': 'Person',
			name: SITE_AUTHOR,
			url: SITE_AUTHOR_URL,
		},
	}
}

export function buildWebApplicationJsonLd(options?: {
	name?: string
	description?: string
	path?: string
}): Record<string, unknown> {
	const path = options?.path ?? '/'
	const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`

	return {
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: options?.name ?? SITE_NAME,
		url,
		description: options?.description ?? SITE_DESCRIPTION,
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Any',
		browserRequirements: 'Requires JavaScript',
		isAccessibleForFree: true,
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD',
		},
		featureList: [
			'100% free static QR code generation',
			'No login, account, or sign-up required',
			'Permanent QR codes that never expire and have unlimited scans',
			'Custom foreground and background colors with live contrast scannability check',
			'Custom center logo upload with Level H error correction',
			'Instant 1024px PNG, vector SVG, and clipboard export with zero watermarks',
			'Client-side browser generation for complete URL and logo privacy',
		],
		creator: {
			'@type': 'Person',
			name: SITE_AUTHOR,
			url: SITE_AUTHOR_URL,
		},
	}
}

export function buildHowToJsonLd({
	name,
	description,
	path,
	steps,
}: {
	name: string
	description: string
	path: string
	steps: readonly HowToStep[]
}): Record<string, unknown> {
	const pageUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`

	return {
		'@context': 'https://schema.org',
		'@type': 'HowTo',
		name,
		description,
		totalTime: 'PT1M',
		supply: [],
		tool: [
			{
				'@type': 'HowToTool',
				name: SITE_NAME,
			},
		],
		step: steps.map((step, index) => ({
			'@type': 'HowToStep',
			position: index + 1,
			name: step.name,
			text: step.text,
			url: `${pageUrl}#step-${index + 1}`,
		})),
	}
}

export function buildFaqJsonLd(
	faqs: readonly FaqItem[],
): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.answer,
			},
		})),
	}
}

export function buildBreadcrumbJsonLd(
	items: readonly { name: string; path: string }[],
): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
		})),
	}
}
