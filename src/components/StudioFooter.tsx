export function StudioFooter() {
	return (
		<footer className="mt-auto border-hairline border-t">
			<div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5 text-ink-secondary text-xs sm:px-8">
				<p>
					Generated locally in your browser. Static QR codes never
					expire.
				</p>
				<p>
					Made by{' '}
					<a
						className="text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:decoration-ink"
						href="https://www.patmac.ca"
						rel="noopener noreferrer"
						target="_blank"
					>
						patmac.ca
					</a>
				</p>
			</div>
		</footer>
	)
}
