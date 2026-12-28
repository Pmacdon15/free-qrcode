import { QrCode as QrCodeIcon, Sparkles } from 'lucide-react'
import { JsonLd } from '@/components/JsonLd'
import { QrGenerator } from '@/components/QrGenerator'
import { SeoContent } from '@/components/SeoContent'
import { SiteFooter } from '@/components/SiteFooter'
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
				'Generate a permanent, customizable static QR code with optional logo and download it as a PNG without signing up.',
			path: '/',
			steps: HOME_HOW_TO_STEPS,
		}),
		buildFaqJsonLd(HOME_FAQS),
	]

	return (
		<div className="flex min-h-screen flex-col items-center px-4 py-12 font-[family-name:var(--font-geist-sans)]">
			<JsonLd data={structuredData} />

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
					<h1 className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text font-bold text-5xl text-transparent md:text-6xl">
						Free QR Code Generator
					</h1>
					<p className="max-w-xl text-gray-300 text-lg">
						Create permanent static QR codes instantly with custom
						colors and your own logo. 100% free, no login required,
						and never expires.
					</p>
				</header>

				<QrGenerator />

				<SeoContent />
			</main>

			<SiteFooter currentPath="/" />
		</div>
	)
}
