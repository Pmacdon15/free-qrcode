'use client'

import { AlertTriangle, ArrowLeftRight, CheckCircle2 } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import {
	COLOR_PRESETS,
	evaluateQrScannability,
	normalizeHex,
} from '@/lib/color'

interface ColorControlsSectionProps {
	fgColor: string
	bgColor: string
	onChangeColors: (fg: string, bg: string) => void
}

export function ColorControlsSection({
	fgColor,
	bgColor,
	onChangeColors,
}: ColorControlsSectionProps) {
	const fgPickerId = useId()
	const fgHexId = useId()
	const bgPickerId = useId()
	const bgHexId = useId()

	const [fgDraft, setFgDraft] = useState(fgColor)
	const [bgDraft, setBgDraft] = useState(bgColor)

	useEffect(() => {
		setFgDraft(fgColor)
	}, [fgColor])

	useEffect(() => {
		setBgDraft(bgColor)
	}, [bgColor])

	const assessment = evaluateQrScannability(fgColor, bgColor)

	const handleFgHexChange = (raw: string) => {
		setFgDraft(raw)
		const normalized = normalizeHex(raw)
		if (normalized) {
			onChangeColors(normalized, bgColor)
		}
	}

	const handleBgHexChange = (raw: string) => {
		setBgDraft(raw)
		const normalized = normalizeHex(raw)
		if (normalized) {
			onChangeColors(fgColor, normalized)
		}
	}

	const handleFgBlur = () => {
		const normalized = normalizeHex(fgDraft)
		if (normalized) {
			setFgDraft(normalized)
			onChangeColors(normalized, bgColor)
		} else {
			setFgDraft(fgColor)
		}
	}

	const handleBgBlur = () => {
		const normalized = normalizeHex(bgDraft)
		if (normalized) {
			setBgDraft(normalized)
			onChangeColors(fgColor, normalized)
		} else {
			setBgDraft(bgColor)
		}
	}

	const handleSwap = () => {
		onChangeColors(bgColor, fgColor)
	}

	const statusStyles =
		assessment.status === 'good'
			? {
					backgroundColor: 'var(--status-good-bg)',
					borderColor: 'var(--status-good-border)',
					color: 'var(--status-good-ink)',
				}
			: assessment.status === 'caution'
				? {
						backgroundColor: 'var(--status-caution-bg)',
						borderColor: 'var(--status-caution-border)',
						color: 'var(--status-caution-ink)',
					}
				: {
						backgroundColor: 'var(--status-poor-bg)',
						borderColor: 'var(--status-poor-border)',
						color: 'var(--status-poor-ink)',
					}

	return (
		<section className="studio-panel rounded-xl p-5 sm:p-6">
			<div className="mb-4 flex items-center justify-between gap-3">
				<h2 className="font-medium text-ink text-sm tracking-[-0.01em]">
					Colors
				</h2>
				<button
					className="studio-interactive inline-flex items-center gap-1.5 rounded-md border border-hairline-strong bg-surface px-2.5 py-1.5 font-medium text-ink text-xs hover:border-ink/40 hover:bg-well"
					onClick={handleSwap}
					type="button"
				>
					<ArrowLeftRight
						aria-hidden="true"
						className="h-3.5 w-3.5"
					/>
					Swap colors
				</button>
			</div>

			{/* Curated studio presets */}
			<div className="mb-5">
				<p className="mb-2 text-ink-secondary text-xs">Presets</p>
				<div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
					{COLOR_PRESETS.map((preset) => {
						const isActive =
							preset.fg.toLowerCase() === fgColor.toLowerCase() &&
							preset.bg.toLowerCase() === bgColor.toLowerCase()
						return (
							<button
								aria-pressed={isActive}
								className={`studio-interactive flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs ${
									isActive
										? 'border-ink bg-well/80 font-medium text-ink'
										: 'border-hairline bg-paper/40 text-ink-secondary hover:border-hairline-strong hover:bg-well/50 hover:text-ink'
								}`}
								key={preset.id}
								onClick={() =>
									onChangeColors(preset.fg, preset.bg)
								}
								type="button"
							>
								<span
									aria-hidden="true"
									className="swatch-literal inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-black/15"
									style={{ backgroundColor: preset.bg }}
								>
									<span
										className="h-2.5 w-2.5 rounded-[2px]"
										style={{ backgroundColor: preset.fg }}
									/>
								</span>
								<span className="truncate">{preset.name}</span>
							</button>
						)
					})}
				</div>
			</div>

			{/* Custom ink and background hex inputs */}
			<div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
				<div className="rounded-lg border border-hairline bg-paper/45 p-3">
					<label
						className="mb-2 block text-ink-secondary text-xs"
						htmlFor={fgHexId}
					>
						Foreground ink
					</label>
					<div className="flex items-center gap-2.5">
						<input
							aria-label="Foreground ink color picker"
							className="color-swatch-input h-9 w-9 shrink-0"
							id={fgPickerId}
							onChange={(e) =>
								onChangeColors(e.target.value, bgColor)
							}
							type="color"
							value={fgColor}
						/>
						<input
							aria-label="Foreground ink hex value"
							autoCapitalize="off"
							autoComplete="off"
							className="w-full min-w-0 rounded-md border border-hairline-strong bg-surface px-2.5 py-1.5 font-mono text-ink text-sm uppercase tracking-wide transition-colors focus:border-accent focus:outline-none"
							id={fgHexId}
							maxLength={7}
							onBlur={handleFgBlur}
							onChange={(e) => handleFgHexChange(e.target.value)}
							spellCheck={false}
							type="text"
							value={fgDraft}
						/>
					</div>
				</div>

				<div className="rounded-lg border border-hairline bg-paper/45 p-3">
					<label
						className="mb-2 block text-ink-secondary text-xs"
						htmlFor={bgHexId}
					>
						Background paper
					</label>
					<div className="flex items-center gap-2.5">
						<input
							aria-label="Background color picker"
							className="color-swatch-input h-9 w-9 shrink-0"
							id={bgPickerId}
							onChange={(e) =>
								onChangeColors(fgColor, e.target.value)
							}
							type="color"
							value={bgColor}
						/>
						<input
							aria-label="Background hex value"
							autoCapitalize="off"
							autoComplete="off"
							className="w-full min-w-0 rounded-md border border-hairline-strong bg-surface px-2.5 py-1.5 font-mono text-ink text-sm uppercase tracking-wide transition-colors focus:border-accent focus:outline-none"
							id={bgHexId}
							maxLength={7}
							onBlur={handleBgBlur}
							onChange={(e) => handleBgHexChange(e.target.value)}
							spellCheck={false}
							type="text"
							value={bgDraft}
						/>
					</div>
				</div>
			</div>

			{/* Live scannability & contrast readout */}
			<div
				aria-live="polite"
				className="flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs"
				role="status"
				style={statusStyles}
			>
				{assessment.status === 'good' ? (
					<CheckCircle2
						aria-hidden="true"
						className="mt-0.5 h-4 w-4 shrink-0"
					/>
				) : (
					<AlertTriangle
						aria-hidden="true"
						className="mt-0.5 h-4 w-4 shrink-0"
					/>
				)}
				<div className="min-w-0">
					<p className="font-medium">
						<span className="font-mono tabular-nums">
							Contrast {assessment.formattedRatio}
						</span>
						<span aria-hidden="true"> · </span>
						<span>{assessment.label}</span>
					</p>
					<p className="mt-0.5 opacity-90">{assessment.detail}</p>
				</div>
			</div>
		</section>
	)
}
