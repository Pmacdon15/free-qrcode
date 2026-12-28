import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import {
	SITE_AUTHOR,
	SITE_AUTHOR_URL,
	SITE_DEFAULT_TITLE,
	SITE_DESCRIPTION,
	SITE_KEYWORDS,
	SITE_NAME,
	SITE_URL,
} from '@/lib/seo'
import './globals.css'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
	display: 'swap',
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
	display: 'swap',
	preload: false,
})

export const viewport: Viewport = {
	themeColor: '#f6f4ef',
	colorScheme: 'light',
}

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: SITE_DEFAULT_TITLE,
		template: `%s | ${SITE_NAME}`,
	},
	description: SITE_DESCRIPTION,
	applicationName: SITE_NAME,
	category: 'utilities',
	authors: [{ name: SITE_AUTHOR, url: SITE_AUTHOR_URL }],
	creator: SITE_AUTHOR,
	publisher: SITE_AUTHOR,
	keywords: SITE_KEYWORDS,
	alternates: {
		canonical: '/',
	},
	openGraph: {
		type: 'website',
		locale: 'en_US',
		url: SITE_URL,
		siteName: SITE_NAME,
		title: SITE_DEFAULT_TITLE,
		description: SITE_DESCRIPTION,
	},
	twitter: {
		card: 'summary_large_image',
		title: SITE_DEFAULT_TITLE,
		description: SITE_DESCRIPTION,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			className={`${geistSans.variable} ${geistMono.variable}`}
			lang="en"
		>
			<body className="bg-paper font-sans text-ink antialiased selection:bg-accent/15 selection:text-ink">
				{children}
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	)
}
