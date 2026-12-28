import Link from 'next/link'
import { SEO_ROUTES, SITE_AUTHOR, SITE_AUTHOR_URL } from '@/lib/seo'

interface SiteFooterProps {
	currentPath: string
}

export function SiteFooter({ currentPath }: SiteFooterProps) {
	return (
		<footer className="mt-16 w-full max-w-4xl border-white/10 border-t pt-8 pb-4 text-gray-400 text-sm">
			<div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-start">
				<div className="text-center sm:text-left">
					<p className="font-semibold text-white">
						Free QR Code Generator
					</p>
					<p className="mt-1 max-w-md text-gray-400">
						100% free static QR codes generated privately in your
						browser. No login, no tracking redirects, and never
						expires.
					</p>
				</div>

				<nav aria-label="Footer">
					<ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 sm:justify-end">
						{SEO_ROUTES.map((route) => {
							const isCurrent = route.path === currentPath
							return (
								<li key={route.path}>
									<Link
										aria-current={
											isCurrent ? 'page' : undefined
										}
										className={
											isCurrent
												? 'font-medium text-purple-300 underline decoration-purple-400/60 underline-offset-4'
												: 'text-gray-300 transition-colors hover:text-white hover:underline hover:underline-offset-4'
										}
										href={route.path}
									>
										{route.label}
									</Link>
								</li>
							)
						})}
					</ul>
				</nav>
			</div>

			<div className="mt-6 flex flex-col items-center justify-between gap-2 border-white/10 border-t pt-4 text-gray-400 text-xs sm:flex-row">
				<p>
					Built by{' '}
					<a
						className="text-gray-300 underline decoration-white/30 underline-offset-4 hover:text-white"
						href={SITE_AUTHOR_URL}
						rel="noopener noreferrer"
						target="_blank"
					>
						{SITE_AUTHOR}
					</a>
				</p>
				<p>Static QR Codes · Level H Error Correction · Zero Sign-Up</p>
			</div>
		</footer>
	)
}
