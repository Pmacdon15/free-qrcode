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
	PERMANENT_FAQS,
	PERMANENT_HOW_TO_STEPS,
} from '@/lib/seo'

const PAGE_PATH = '/permanent-qr-code'
const PAGE_TITLE = 'Permanent Static QR Codes That Never Expire (Free Forever)'
const PAGE_DESCRIPTION =
	'Generate permanent static QR codes that never expire, have unlimited scans, and require zero login. Encode your exact URL directly—no redirect traps or subscriptions.'

export const metadata: Metadata = buildPageMetadata({
	title: PAGE_TITLE,
	description: PAGE_DESCRIPTION,
	path: PAGE_PATH,
	keywords: [
		'permanent QR code generator',
		'QR code that never expires',
		'static QR code free forever',
		'non-expiring QR code',
		'QR code without subscription',
		'free QR code no trial',
	],
})

const RED_FLAGS = [
	{
		title: 'Inspect the scanned URL before printing',
		description:
			'Point your phone camera at any QR code. A true static code previews your exact domain (e.g., yoursite.com). If you see an unfamiliar shortener domain, a vendor controls whether it keeps working.',
	},
	{
		title: 'Watch out for mandatory accounts to download',
		description:
			'Requiring an email address just to download a basic URL QR code is a strong sign the provider is issuing a tracked dynamic redirect tied to a limited free trial.',
	},
	{
		title: 'Zero server dependency means zero downtime',
		description:
			'Static QR codes store your URL inside the printed pattern itself. Even if this generator website ever went offline, every QR code you downloaded keeps working forever.',
	},
] as const

export default function PermanentQrCodePage() {
	const structuredData = [
		buildWebApplicationJsonLd({
			name: PAGE_TITLE,
			description: PAGE_DESCRIPTION,
			path: PAGE_PATH,
		}),
		buildHowToJsonLd({
			name: 'How to Create a Permanent QR Code That Never Expires',
			description:
				'Encode your exact destination link directly into a static QR code with no third-party redirect, no account, and unlimited scans.',
			path: PAGE_PATH,
			steps: PERMANENT_HOW_TO_STEPS,
		}),
		buildFaqJsonLd(PERMANENT_FAQS),
		buildBreadcrumbJsonLd([
			{ name: 'Home', path: '/' },
			{ name: 'Permanent Static QR Codes', path: PAGE_PATH },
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
							Permanent Static QR Codes
						</li>
					</ol>
				</nav>

				<div className="mb-6 max-w-2xl">
					<h1 className="font-semibold text-2xl text-ink tracking-[-0.025em] sm:text-[1.75rem]">
						Permanent QR Codes That Never Expire
					</h1>
					<p className="mt-1.5 text-ink-secondary text-sm sm:text-[0.9375rem]">
						Create true static QR codes that encode your exact URL
						directly—no middleman redirects, no hidden trials, no
						scan caps, and no account required.
					</p>
				</div>

				<QrWorkbench />

				<div className="mt-12 flex flex-col gap-6 border-hairline border-t pt-12">
					<section className="studio-panel below-fold-section rounded-xl p-6 sm:p-8">
						<h2 className="font-semibold text-ink text-xl tracking-[-0.02em] sm:text-2xl">
							How to Avoid the &ldquo;Free QR Code&rdquo;
							Expiration Trap
						</h2>
						<p className="mt-2 max-w-3xl text-ink-secondary text-sm leading-relaxed sm:text-[0.9375rem]">
							Thousands of small businesses print menus, flyers,
							and packaging using a top search result only to
							discover two weeks later that their
							&ldquo;free&rdquo; QR code now opens a paywall
							screen. That happens because dynamic generators
							route scans through their own redirect server. Here
							is how static QR codes protect your print runs:
						</p>
						<ul className="mt-6 grid gap-4 sm:grid-cols-3">
							{RED_FLAGS.map((item) => (
								<li
									className="rounded-lg border border-hairline bg-paper/60 p-5"
									key={item.title}
								>
									<h3 className="font-semibold text-[0.9375rem] text-ink tracking-[-0.01em]">
										{item.title}
									</h3>
									<p className="mt-1.5 text-ink-secondary text-sm leading-relaxed">
										{item.description}
									</p>
								</li>
							))}
						</ul>
						<p className="mt-6 text-ink-secondary text-sm">
							Want to brand your permanent code for menus or
							business cards? Check out our{' '}
							<Link
								className="text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
								href="/qr-code-with-logo"
							>
								free QR code generator with logo
							</Link>
							.
						</p>
					</section>

					<HowToSection
						heading="How to Create a Permanent QR Code in 3 Steps"
						intro="Generate and verify a non-expiring static QR code in seconds."
						steps={PERMANENT_HOW_TO_STEPS}
					/>

					<FaqSection
						faqs={PERMANENT_FAQS}
						heading="Permanent QR Codes — Frequently Asked Questions"
					/>
				</div>
			</main>

			<SiteFooter currentPath={PAGE_PATH} />
		</div>
	)
}
