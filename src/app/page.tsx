import { JsonLd } from '@/components/JsonLd'
import { QrWorkbench } from '@/components/QrWorkbench'
import { SeoContent } from '@/components/SeoContent'
import { SiteFooter } from '@/components/SiteFooter'
import { StudioHeader } from '@/components/StudioHeader'
import {
	buildFaqJsonLd,
	buildHowToJsonLd,
	buildWebApplicationJsonLd,
	buildWebSiteJsonLd,
	HOME_FAQS,
	HOME_HOW_TO_STEPS,
} from '@/lib/seo'

export default function Home() {
	const structuredData = [
		buildWebSiteJsonLd(),
		buildWebApplicationJsonLd(),
		buildHowToJsonLd({
			name: 'How to Create a Free QR Code in 3 Steps',
			description:
				'Generate a permanent, customizable static QR code with optional logo and download it as a PNG or SVG without signing up.',
			path: '/',
			steps: HOME_HOW_TO_STEPS,
		}),
		buildFaqJsonLd(HOME_FAQS),
	]

	return (
		<div className="flex min-h-dvh flex-col">
			<JsonLd data={structuredData} />
			<StudioHeader />
			<main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 sm:px-8 sm:py-9">
				<div className="mb-6 max-w-2xl">
					<h1 className="font-semibold text-2xl text-ink tracking-[-0.025em] sm:text-[1.75rem]">
						Free QR Code Generator
					</h1>
					<p className="mt-1.5 text-ink-secondary text-sm sm:text-[0.9375rem]">
						Create permanent static QR codes with custom colors and
						optional logo—no login, no tracking redirects, never
						expires.
					</p>
				</div>

				<QrWorkbench />

				<SeoContent />
			</main>
			<SiteFooter currentPath="/" />
		</div>
	)
}
