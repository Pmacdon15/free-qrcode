import { QrCode as QrCodeIcon, Sparkles } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { QrGenerator } from '@/components/QrGenerator'
import { FaqSection, HowToSection } from '@/components/SeoContent'
import { SiteFooter } from '@/components/SiteFooter'
import {
	buildBreadcrumbJsonLd,
	buildFaqJsonLd,
	buildHowToJsonLd,
	buildPageMetadata,
	buildWebApplicationJsonLd,
	LOGO_FAQS,
	LOGO_HOW_TO_STEPS,
} from '@/lib/seo'

const PAGE_PATH = '/qr-code-with-logo'
const PAGE_TITLE = 'Free QR Code Generator with Logo (No Sign-Up)'
const PAGE_DESCRIPTION =
	'Create a free QR code with your logo in the center—no login, no watermark, and never expires. Uses Level H (30%) error correction for reliable scanning.'

export const metadata: Metadata = buildPageMetadata({
	title: PAGE_TITLE,
	description: PAGE_DESCRIPTION,
	path: PAGE_PATH,
	keywords: [
		'free QR code generator with logo',
		'QR code with logo no sign up',
		'custom logo QR code free',
		'branded QR code generator',
		'QR code with image in center',
		'static QR code with logo',
	],
})

const LOGO_TIPS = [
	{
		title: 'Use a square mark or icon',
		description:
			'Simple icons, monograms, and square emblems stay sharp at 50x50px in the center. Wide horizontal wordmarks shrink too much to read clearly.',
	},
	{
		title: 'Keep strong foreground/background contrast',
		description:
			'Dark QR modules on a light background scan fastest across older and newer phone cameras. Avoid low-contrast pastel-on-white combinations.',
	},
	{
		title: 'Rely on Level H error correction',
		description:
			'We automatically encode every QR code at Level H (up to 30% redundancy) and clear modules beneath your logo so scanners never get tripped up.',
	},
	{
		title: 'Test-scan before printing',
		description:
			'Open your phone camera and scan the downloaded PNG from a few feet away on both iOS and Android before sending files to print.',
	},
] as const

export default function QrCodeWithLogoPage() {
	const structuredData = [
		buildWebApplicationJsonLd({
			name: PAGE_TITLE,
			description: PAGE_DESCRIPTION,
			path: PAGE_PATH,
		}),
		buildHowToJsonLd({
			name: 'How to Make a Free QR Code with a Logo',
			description:
				'Upload a brand logo into a permanent static QR code with Level H error correction and download it as a PNG with no account.',
			path: PAGE_PATH,
			steps: LOGO_HOW_TO_STEPS,
		}),
		buildFaqJsonLd(LOGO_FAQS),
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'QR Code with Logo', path: PAGE_PATH },
		]),
	]

	return (
		<div className="flex min-h-screen flex-col items-center px-4 py-12 font-[family-name:var(--font-geist-sans)]">
			<JsonLd data={structuredData} />

			<nav
				aria-label="Breadcrumb"
				className="mb-6 w-full max-w-4xl text-gray-400 text-sm"
			>
				<ol className="flex items-center gap-2">
					<li>
						<Link
							className="text-gray-300 transition-colors hover:text-white hover:underline hover:underline-offset-4"
							href="/"
						>
							Free QR Code Generator
						</Link>
					</li>
					<li aria-hidden="true">/</li>
					<li aria-current="page" className="text-purple-300">
						QR Code with Logo
					</li>
				</ol>
			</nav>

			<main className="flex w-full flex-col items-center">
				<header className="flex flex-col items-center gap-4 text-center">
					<div className="flex items-center gap-3">
						<QrCodeIcon
							aria-hidden="true"
							className="h-12 w-12 text-purple-400"
							strokeWidth={2}
						/>
						<Sparkles
							aria-hidden="true"
							className="h-8 w-8 animate-pulse text-cyan-400"
						/>
					</div>
					<h1 className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text font-bold text-4xl text-transparent sm:text-5xl md:text-6xl">
						Free QR Code Generator with Logo
					</h1>
					<p className="max-w-xl text-gray-300 text-lg">
						Add your brand logo or icon to the center of a permanent
						static QR code with automatic Level H error correction.
						No sign-up, no watermarks, and 100% private in your
						browser.
					</p>
				</header>

				<QrGenerator />

				<div className="mt-16 flex w-full max-w-4xl flex-col gap-10">
					<section className="glass rounded-3xl p-6 sm:p-8">
						<h2 className="font-bold text-2xl text-white sm:text-3xl">
							Best Practices for Scannable Logo QR Codes
						</h2>
						<p className="mt-3 text-gray-300 leading-relaxed">
							Adding a center logo makes your QR code immediately
							recognizable and boosts scan trust on packaging,
							signage, and business cards. Follow these guidelines
							so every phone camera locks onto your code
							instantly:
						</p>
						<ul className="mt-6 grid gap-4 sm:grid-cols-2">
							{LOGO_TIPS.map((tip) => (
								<li
									className="glass rounded-2xl p-5"
									key={tip.title}
								>
									<h3 className="font-semibold text-base text-white">
										{tip.title}
									</h3>
									<p className="mt-2 text-gray-300 text-sm leading-relaxed">
										{tip.description}
									</p>
								</li>
							))}
						</ul>
						<p className="mt-6 text-gray-300 text-sm">
							Need to make sure your printed branded codes never
							deactivate? Learn how{' '}
							<Link
								className="text-purple-300 underline decoration-purple-400/50 underline-offset-4 hover:text-purple-200"
								href="/permanent-qr-code"
							>
								permanent static QR codes avoid expiration traps
							</Link>
							.
						</p>
					</section>

					<HowToSection
						heading="How to Make a Free QR Code with a Logo"
						intro="Upload your logo locally—your image never leaves your device."
						steps={LOGO_HOW_TO_STEPS}
					/>

					<FaqSection
						faqs={LOGO_FAQS}
						heading="QR Code with Logo — Frequently Asked Questions"
					/>
				</div>
			</main>

			<SiteFooter currentPath={PAGE_PATH} />
		</div>
	)
}
