import Link from 'next/link'
import { SEO_ROUTES, SITE_AUTHOR, SITE_AUTHOR_URL } from '@/lib/seo'

interface SiteFooterProps {
	currentPath: string
}

export function SiteFooter({ currentPath }: SiteFooterProps) {
	return (
		<footer className="mt-auto border-hairline border-t bg-paper">
			<div className="mx-auto max-w-5xl px-5 py-7 sm:px-8">
				<div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
					<div>
						<p className="font-semibold text-ink text-sm tracking-[-0.01em]">
							Free QR Code Generator
						</p>
						<p className="mt-1 max-w-md text-ink-secondary text-xs leading-relaxed">
							Generated locally in your browser. Static QR codes
							never expire, require no login, and carry zero
							tracking redirects.
						</p>
					</div>

					<nav aria-label="Footer">
						<ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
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
													? 'font-medium text-ink underline decoration-ink underline-offset-4'
													: 'text-ink-secondary transition-colors hover:text-ink hover:underline hover:decoration-hairline-strong hover:underline-offset-4'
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

				<div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-hairline border-t pt-4 text-ink-muted text-xs">
					<p>
						Made by{' '}
						<a
							className="text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:decoration-ink"
							href={SITE_AUTHOR_URL}
							rel="noopener noreferrer"
							target="_blank"
						>
							{SITE_AUTHOR}
						</a>
					</p>
					<p className="font-mono text-[0.6875rem]">
						Static QR · ECC H (30%) · PNG &amp; SVG
					</p>
				</div>
			</div>
		</footer>
	)
}
