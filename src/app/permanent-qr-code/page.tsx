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
						Permanent Static QR Codes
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
						Permanent QR Codes That Never Expire
					</h1>
					<p className="max-w-xl text-gray-300 text-lg">
						Create true static QR codes that encode your exact URL
						directly—no middleman redirects, no hidden trials, no
						scan caps, and no account required.
					</p>
				</header>

				<QrGenerator />

				<div className="mt-16 flex w-full max-w-4xl flex-col gap-10">
					<section className="glass rounded-3xl p-6 sm:p-8">
						<h2 className="font-bold text-2xl text-white sm:text-3xl">
							How to Avoid the &ldquo;Free QR Code&rdquo;
							Expiration Trap
						</h2>
						<p className="mt-3 text-gray-300 leading-relaxed">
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
									className="glass rounded-2xl p-5"
									key={item.title}
								>
									<h3 className="font-semibold text-base text-white">
										{item.title}
									</h3>
									<p className="mt-2 text-gray-300 text-sm leading-relaxed">
										{item.description}
									</p>
								</li>
							))}
						</ul>
						<p className="mt-6 text-gray-300 text-sm">
							Want to brand your permanent code for menus or
							business cards? Check out our{' '}
							<Link
								className="text-purple-300 underline decoration-purple-400/50 underline-offset-4 hover:text-purple-200"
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
