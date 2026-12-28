import Link from 'next/link'

export function StudioHeader() {
	return (
		<header className="border-hairline border-b bg-paper">
			<div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
				<Link
					className="flex items-center gap-3 rounded-md text-ink transition-opacity hover:opacity-80"
					href="/"
				>
					<span
						aria-hidden="true"
						className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline-strong bg-surface text-ink"
					>
						<svg
							aria-hidden="true"
							className="h-4.5 w-4.5"
							fill="none"
							viewBox="0 0 20 20"
							xmlns="http://www.w3.org/2000/svg"
						>
							<rect
								height="5.5"
								rx="0.75"
								stroke="currentColor"
								strokeWidth="1.75"
								width="5.5"
								x="2.25"
								y="2.25"
							/>
							<rect
								fill="currentColor"
								height="2"
								width="2"
								x="4"
								y="4"
							/>
							<rect
								height="5.5"
								rx="0.75"
								stroke="currentColor"
								strokeWidth="1.75"
								width="5.5"
								x="12.25"
								y="2.25"
							/>
							<rect
								fill="currentColor"
								height="2"
								width="2"
								x="14"
								y="4"
							/>
							<rect
								height="5.5"
								rx="0.75"
								stroke="currentColor"
								strokeWidth="1.75"
								width="5.5"
								x="2.25"
								y="12.25"
							/>
							<rect
								fill="currentColor"
								height="2"
								width="2"
								x="4"
								y="14"
							/>
							<rect
								fill="currentColor"
								height="2.25"
								width="2.25"
								x="11.5"
								y="11.5"
							/>
							<rect
								fill="currentColor"
								height="2.25"
								width="2.25"
								x="15.75"
								y="11.5"
							/>
							<rect
								fill="currentColor"
								height="2.25"
								width="2.25"
								x="13.625"
								y="13.625"
							/>
							<rect
								fill="currentColor"
								height="2.25"
								width="2.25"
								x="11.5"
								y="15.75"
							/>
							<rect
								fill="currentColor"
								height="2.25"
								width="2.25"
								x="15.75"
								y="15.75"
							/>
						</svg>
					</span>
					<span className="font-semibold text-[1.0625rem] text-ink tracking-[-0.02em]">
						Free QR Code
					</span>
				</Link>
				<p className="text-ink-secondary text-xs sm:text-[0.8125rem]">
					Free · No login · Runs in your browser
				</p>
			</div>
		</header>
	)
}
