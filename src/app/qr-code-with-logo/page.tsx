import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { QrWorkbench } from '@/components/QrWorkbench'
import { FaqSection, HowToSection } from '@/components/SeoContent'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioHeader } from '@/components/StudioHeader'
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
			'Simple icons, monograms, and square emblems stay sharp in the center of the QR matrix. Wide horizontal wordmarks shrink too much to read clearly.',
	},
	{
		title: 'Keep strong foreground/background contrast',
		description:
			'Dark QR modules on a light background scan fastest across older and newer phone cameras. Use the live contrast readout to avoid low-contrast palettes.',
	},
	{
		title: 'Rely on Level H error correction',
		description:
			'Every QR code is encoded at Level H (up to 30% redundancy) and clears the modules beneath your logo so scanners never get tripped up.',
	},
	{
		title: 'Test-scan before printing',
		description:
			'Open your phone camera and scan the downloaded PNG or SVG from a few feet away on both iOS and Android before sending files to print.',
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
				'Upload a brand logo into a permanent static QR code with Level H error correction and download it as a PNG or SVG with no account.',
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
		<div className="flex min-h-dvh flex-col">
			<JsonLd data={structuredData} />
			<StudioHeader />

			<main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 sm:px-8 sm:py-9">
				<nav
					aria-label="Breadcrumb"
					className="mb-4 text-ink-muted text-xs"
				>
					<ol className="flex items-center gap-2">
						<li>
							<Link
								className="text-ink-secondary transition-colors hover:text-ink hover:underline hover:underline-offset-4"
								href="/"
							>
								Free QR Code Generator
							</Link>
						</li>
						<li aria-hidden="true">/</li>
						<li
							aria-current="page"
							className="font-medium text-ink"
						>
							QR Code with Logo
						</li>
					</ol>
				</nav>

				<div className="mb-6 max-w-2xl">
					<h1 className="font-semibold text-2xl text-ink tracking-[-0.025em] sm:text-[1.75rem]">
						Free QR Code Generator with Logo
					</h1>
					<p className="mt-1.5 text-ink-secondary text-sm sm:text-[0.9375rem]">
						Add your brand mark or icon to the center of a permanent
						static QR code with automatic Level H error
						correction—no sign-up, no watermarks, 100% local in your
						browser.
					</p>
				</div>

				<QrWorkbench />

				<div className="mt-12 flex flex-col gap-6 border-hairline border-t pt-12">
					<section className="studio-panel below-fold-section rounded-xl p-6 sm:p-8">
						<h2 className="font-semibold text-ink text-xl tracking-[-0.02em] sm:text-2xl">
							Best Practices for Scannable Logo QR Codes
						</h2>
						<p className="mt-2 max-w-3xl text-ink-secondary text-sm leading-relaxed sm:text-[0.9375rem]">
							Adding a center logo makes your QR code immediately
							recognizable and builds scan trust on packaging,
							signage, and business cards. Follow these guidelines
							so every phone camera locks onto your code
							instantly:
						</p>
						<ul className="mt-6 grid gap-4 sm:grid-cols-2">
							{LOGO_TIPS.map((tip) => (
								<li
									className="rounded-lg border border-hairline bg-paper/60 p-5"
									key={tip.title}
								>
									<h3 className="font-semibold text-[0.9375rem] text-ink tracking-[-0.01em]">
										{tip.title}
									</h3>
									<p className="mt-1.5 text-ink-secondary text-sm leading-relaxed">
										{tip.description}
									</p>
								</li>
							))}
						</ul>
						<p className="mt-6 text-ink-secondary text-sm">
							Need to make sure your printed branded codes never
							deactivate? Learn how{' '}
							<Link
								className="text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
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
