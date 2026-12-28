'use client'

import { CornerDownLeft, X } from 'lucide-react'
import { useId, useRef } from 'react'
import type { ContentAnalysis } from '@/lib/input'

interface ContentInputSectionProps {
	value: string
	analysis: ContentAnalysis
	onChange: (nextValue: string) => void
	onSubmit: () => void
	onApplySuggestion: (nextValue: string) => void
}

export function ContentInputSection({
	value,
	analysis,
	onChange,
	onSubmit,
	onApplySuggestion,
}: ContentInputSectionProps) {
	const inputId = useId()
	const hintId = useId()
	const inputRef = useRef<HTMLInputElement>(null)
	const charCount = value.trim().length

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		onSubmit()
	}

	const handleClear = () => {
		onChange('')
		inputRef.current?.focus()
	}

	return (
		<section className="studio-panel rounded-xl p-5 sm:p-6">
			<div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
				<label
					className="font-medium text-ink text-sm tracking-[-0.01em]"
					htmlFor={inputId}
				>
					Link or text
				</label>
				<span className="font-mono text-ink-muted text-xs tabular-nums">
					{analysis.label}
					{charCount > 0 ? ` · ${charCount} chars` : ''}
				</span>
			</div>

			<form className="space-y-3" onSubmit={handleSubmit}>
				<div className="relative flex items-center">
					<input
						aria-describedby={hintId}
						autoCapitalize="off"
						autoComplete="off"
						autoCorrect="off"
						className="w-full min-w-0 rounded-lg border border-hairline-strong bg-paper/45 py-3 pr-11 pl-3.5 font-mono text-[0.9375rem] text-ink transition-colors placeholder:font-sans placeholder:text-ink-muted hover:border-ink/40 focus:border-accent focus:bg-surface focus:outline-none"
						id={inputId}
						name="qr-content"
						onChange={(e) => onChange(e.target.value)}
						placeholder="https://example.com or any plain text"
						ref={inputRef}
						spellCheck={false}
						type="text"
						value={value}
					/>
					{value.length > 0 && (
						<button
							aria-label="Clear link or text"
							className="studio-interactive absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-muted hover:bg-well hover:text-ink"
							onClick={handleClear}
							type="button"
						>
							<X aria-hidden="true" className="h-4 w-4" />
						</button>
					)}
				</div>

				<div
					className="flex flex-wrap items-center justify-between gap-2 text-xs"
					id={hintId}
				>
					{analysis.suggestion ? (
						<div className="flex flex-wrap items-center gap-2 text-ink-secondary">
							<span>
								{analysis.kind === 'bare-url'
									? 'Add https:// so phone cameras open this directly as a link.'
									: 'Format as a tappable link for phone cameras.'}
							</span>
							<button
								className="studio-interactive inline-flex items-center gap-1 rounded-md border border-hairline-strong bg-surface px-2.5 py-1 font-medium font-mono text-ink text-xs hover:border-ink/40 hover:bg-well"
								onClick={() =>
									analysis.suggestion &&
									onApplySuggestion(
										analysis.suggestion.nextValue,
									)
								}
								type="button"
							>
								<CornerDownLeft
									aria-hidden="true"
									className="h-3 w-3 text-ink-muted"
								/>
								{analysis.suggestion.actionLabel}
							</button>
						</div>
					) : (
						<p className="text-ink-secondary">
							Updates live as you type. Supports URLs, plain text,{' '}
							<code className="font-mono text-[0.75rem] text-ink">
								mailto:
							</code>
							, and{' '}
							<code className="font-mono text-[0.75rem] text-ink">
								tel:
							</code>
							.
						</p>
					)}
				</div>
			</form>
		</section>
	)
}
