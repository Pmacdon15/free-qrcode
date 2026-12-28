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
		<section className="glass rounded-3xl p-6 sm:p-8">
			<h2 className="font-bold text-2xl text-white sm:text-3xl">
				{heading}
			</h2>
			{intro && <p className="mt-2 text-gray-300">{intro}</p>}
			<ol className="mt-6 grid gap-4 sm:grid-cols-3">
				{steps.map((step, index) => (
					<li
						className="glass rounded-2xl p-5"
						id={`step-${index + 1}`}
						key={step.name}
					>
						<span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/25 font-bold text-purple-200 text-sm">
							{index + 1}
						</span>
						<h3 className="mt-3 font-semibold text-lg text-white">
							{step.name}
						</h3>
						<p className="mt-2 text-gray-300 text-sm leading-relaxed">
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
			className="glass rounded-3xl p-6 sm:p-8"
		>
			<h2
				className="font-bold text-2xl text-white sm:text-3xl"
				id="faq-heading"
			>
				{heading}
			</h2>
			<div className="mt-6 flex flex-col gap-3">
				{faqs.map((faq) => (
					<details
						className="group glass rounded-2xl transition-colors open:border-purple-400/30"
						key={faq.question}
					>
						<summary className="flex cursor-pointer list-none items-center gap-3 p-5 font-medium text-base text-white focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
							<ChevronRight
								aria-hidden="true"
								className="h-5 w-5 shrink-0 text-purple-300 transition-transform duration-200 group-open:rotate-90"
							/>
							<span>{faq.question}</span>
						</summary>
						<div className="px-5 pt-0 pb-5 pl-13 text-gray-300 text-sm leading-relaxed">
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
		<div className="mt-16 flex w-full max-w-4xl flex-col gap-10">
			{/* Why Free Static QR Codes Matter */}
			<section className="glass rounded-3xl p-6 sm:p-8">
				<h2 className="font-bold text-2xl text-white sm:text-3xl">
					Why Free, No-Login Static QR Codes Matter
				</h2>
				<div className="mt-4 space-y-4 text-base text-gray-300 leading-relaxed">
					<p>
						Search for a &ldquo;free QR code generator&rdquo; and
						you will run into a frustrating trap: sites that let you
						design a code, ask you to create an account at download,
						and quietly wrap your link inside a{' '}
						<strong className="font-semibold text-white">
							dynamic redirect URL
						</strong>
						. Two weeks later—after you have already printed flyers,
						table menus, or business cards—the trial expires and
						your QR code stops working unless you pay a recurring
						subscription.
					</p>
					<p>
						This generator builds{' '}
						<strong className="font-semibold text-white">
							true static QR codes
						</strong>{' '}
						directly in your browser. Your destination URL is
						encoded straight into the QR matrix itself with zero
						intermediaries, zero tracking, and zero expiration. Want
						to dig deeper? Read our guide on{' '}
						<Link
							className="text-purple-300 underline decoration-purple-400/50 underline-offset-4 hover:text-purple-200"
							href="/permanent-qr-code"
						>
							permanent static QR codes that never expire
						</Link>{' '}
						or learn how to make a{' '}
						<Link
							className="text-purple-300 underline decoration-purple-400/50 underline-offset-4 hover:text-purple-200"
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
							<tr className="border-white/15 border-b text-gray-200">
								<th
									className="py-3 pr-4 font-semibold"
									scope="col"
								>
									Feature
								</th>
								<th
									className="px-4 py-3 font-semibold text-cyan-300"
									scope="col"
								>
									This Free Static Generator
								</th>
								<th
									className="py-3 pl-4 font-semibold text-gray-400"
									scope="col"
								>
									&ldquo;Free Trial&rdquo; Dynamic Generators
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-white/10">
							{COMPARISON_ROWS.map((row) => (
								<tr key={row.feature}>
									<th
										className="py-3 pr-4 font-medium text-white"
										scope="row"
									>
										{row.feature}
									</th>
									<td className="px-4 py-3 text-gray-200">
										{row.ours}
									</td>
									<td className="py-3 pl-4 text-gray-400">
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
			<section className="glass rounded-3xl p-6 sm:p-8">
				<h2 className="font-bold text-2xl text-white sm:text-3xl">
					Popular Ways to Use Free QR Codes
				</h2>
				<p className="mt-2 text-gray-300">
					Because every download is a clean PNG with Level H error
					correction, these codes work reliably across both digital
					screens and print materials.
				</p>
				<ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{USE_CASES.map((item) => (
						<li className="glass rounded-2xl p-5" key={item.title}>
							<h3 className="font-semibold text-base text-white">
								{item.title}
							</h3>
							<p className="mt-2 text-gray-300 text-sm leading-relaxed">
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
