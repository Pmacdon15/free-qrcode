import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import {
	type FaqItem,
	HOME_FAQS,
	HOME_HOW_TO_STEPS,
	type HowToStep,
} from '@/lib/seo'

const USE_CASES = [
	{
		title: 'Websites & Landing Pages',
		description:
			'Send offline readers straight from print brochures, signage, or product inserts to any webpage with a direct URL.',
	},
	{
		title: 'Restaurant & Cafe Menus',
		description:
			'Print table tents and window decals once. Because static codes never expire, your menu link stays live without monthly fees.',
	},
	{
		title: 'Business Cards & Networking',
		description:
			'Link directly to your personal website, LinkedIn profile, or digital contact page so new connections reach you in one scan.',
	},
	{
		title: 'Events, Flyers & Posters',
		description:
			'Point attendees straight to RSVP forms, ticket pages, or schedules with high-contrast colors that scan cleanly from a distance.',
	},
	{
		title: 'Portfolios & Resumes',
		description:
			'Add a clean branded QR code to your resume or leave-behind sheet so hiring managers can open live projects immediately.',
	},
] as const

const COMPARISON_ROWS = [
	{
		feature: 'Sign-up or login required',
		ours: 'None — instant access',
		trial: 'Often required to download or manage',
	},
	{
		feature: 'Expiration & scan limits',
		ours: 'Never expires, unlimited scans',
		trial: 'Often deactivated after 7–14 days or scan cap',
	},
	{
		feature: 'Link destination',
		ours: 'Encodes your exact URL directly',
		trial: 'Wraps URL in third-party redirect domain',
	},
	{
		feature: 'Custom colors & center logo',
		ours: '100% free with Level H error correction',
		trial: 'Frequently locked behind paid tiers',
	},
	{
		feature: 'Privacy',
		ours: 'Generated locally in your browser',
		trial: 'Tracks every user scan on vendor servers',
	},
] as const

export function HowToSection({
	heading,
	intro,
	steps,
}: {
	heading: string
	intro?: string
	steps: readonly HowToStep[]
}) {
	return (
		<section className="studio-panel below-fold-section rounded-xl p-6 sm:p-8">
			<h2 className="font-semibold text-ink text-xl tracking-[-0.02em] sm:text-2xl">
				{heading}
			</h2>
			{intro && (
				<p className="mt-2 text-ink-secondary text-sm sm:text-base">
					{intro}
				</p>
			)}
			<ol className="mt-6 grid gap-4 sm:grid-cols-3">
				{steps.map((step, index) => (
					<li
						className="rounded-lg border border-hairline bg-paper/60 p-5"
						id={`step-${index + 1}`}
						key={step.name}
					>
						<span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline-strong bg-surface font-mono font-semibold text-ink text-xs">
							0{index + 1}
						</span>
						<h3 className="mt-3 font-semibold text-base text-ink tracking-[-0.01em]">
							{step.name}
						</h3>
						<p className="mt-1.5 text-ink-secondary text-sm leading-relaxed">
							{step.text}
						</p>
					</li>
				))}
			</ol>
		</section>
	)
}

export function FaqSection({
	heading = 'Frequently Asked Questions',
	faqs,
}: {
	heading?: string
	faqs: readonly FaqItem[]
}) {
	return (
		<section
			aria-labelledby="faq-heading"
			className="studio-panel below-fold-section rounded-xl p-6 sm:p-8"
		>
			<h2
				className="font-semibold text-ink text-xl tracking-[-0.02em] sm:text-2xl"
				id="faq-heading"
			>
				{heading}
			</h2>
			<div className="mt-5 divide-y divide-hairline border-hairline border-y">
				{faqs.map((faq) => (
					<details className="group" key={faq.question}>
						<summary className="flex cursor-pointer list-none items-center gap-3 py-4 font-medium text-[0.9375rem] text-ink transition-colors hover:text-accent focus-visible:rounded-md [&::-webkit-details-marker]:hidden">
							<ChevronRight
								aria-hidden="true"
								className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-open:rotate-90 group-open:text-ink"
							/>
							<span>{faq.question}</span>
						</summary>
						<div className="pb-4 pl-7 text-ink-secondary text-sm leading-relaxed">
							<p>{faq.answer}</p>
						</div>
					</details>
				))}
			</div>
		</section>
	)
}

export function SeoContent() {
	return (
		<div className="mt-12 flex flex-col gap-6 border-hairline border-t pt-12">
			{/* Why Free Static QR Codes Matter */}
			<section className="studio-panel below-fold-section rounded-xl p-6 sm:p-8">
				<h2 className="font-semibold text-ink text-xl tracking-[-0.02em] sm:text-2xl">
					Why Free, No-Login Static QR Codes Matter
				</h2>
				<div className="mt-3 max-w-3xl space-y-3.5 text-ink-secondary text-sm leading-relaxed sm:text-[0.9375rem]">
					<p>
						Search for a &ldquo;free QR code generator&rdquo; and
						you will run into a frustrating trap: sites that let you
						design a code, ask you to create an account at download,
						and quietly wrap your link inside a{' '}
						<strong className="font-semibold text-ink">
							dynamic redirect URL
						</strong>
						. Two weeks later—after you have already printed flyers,
						table menus, or business cards—the trial expires and
						your QR code stops working unless you pay a recurring
						subscription.
					</p>
					<p>
						This generator builds{' '}
						<strong className="font-semibold text-ink">
							true static QR codes
						</strong>{' '}
						directly in your browser. Your destination URL is
						encoded straight into the QR matrix itself with zero
						intermediaries, zero tracking, and zero expiration. Want
						to dig deeper? Read our guide on{' '}
						<Link
							className="text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
							href="/permanent-qr-code"
						>
							permanent static QR codes that never expire
						</Link>{' '}
						or learn how to make a{' '}
						<Link
							className="text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
							href="/qr-code-with-logo"
						>
							free QR code with your own logo
						</Link>
						.
					</p>
				</div>

				<div className="mt-6 overflow-x-auto">
					<table className="w-full border-collapse text-left text-sm">
						<caption className="sr-only">
							Comparison between Free Static QR Codes on this site
							and free trial dynamic redirect QR generators
						</caption>
						<thead>
							<tr className="border-hairline-strong border-b text-ink-muted text-xs uppercase tracking-[0.06em]">
								<th
									className="py-3 pr-4 font-medium"
									scope="col"
								>
									Feature
								</th>
								<th
									className="px-4 py-3 font-semibold text-ink"
									scope="col"
								>
									This Free Static Generator
								</th>
								<th
									className="py-3 pl-4 font-medium"
									scope="col"
								>
									&ldquo;Free Trial&rdquo; Dynamic Generators
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-hairline">
							{COMPARISON_ROWS.map((row) => (
								<tr key={row.feature}>
									<th
										className="py-3 pr-4 font-medium text-ink"
										scope="row"
									>
										{row.feature}
									</th>
									<td className="px-4 py-3 font-medium text-ink">
										{row.ours}
									</td>
									<td className="py-3 pl-4 text-ink-secondary">
										{row.trial}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			{/* How To in 3 Steps */}
			<HowToSection
				heading="How to Create a Free QR Code in 3 Steps"
				intro="Everything happens locally in your browser in under a minute—no account needed."
				steps={HOME_HOW_TO_STEPS}
			/>

			{/* Popular Use Cases */}
			<section className="studio-panel below-fold-section rounded-xl p-6 sm:p-8">
				<h2 className="font-semibold text-ink text-xl tracking-[-0.02em] sm:text-2xl">
					Popular Ways to Use Free QR Codes
				</h2>
				<p className="mt-2 max-w-2xl text-ink-secondary text-sm sm:text-base">
					Because every export is a crisp 1024px PNG or vector SVG
					with Level H error correction, these codes work reliably
					across both digital screens and print materials.
				</p>
				<ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{USE_CASES.map((item) => (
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
			</section>

			{/* FAQ Accordion */}
			<FaqSection faqs={HOME_FAQS} />
		</div>
	)
}
