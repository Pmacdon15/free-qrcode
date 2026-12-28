'use client'

import { Check, Copy, Download, FileCode2 } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useEffect, useRef, useState } from 'react'
import {
	copyQrPngToClipboard,
	downloadQrPng,
	downloadQrSvg,
} from '@/lib/qr-export'
import type { LogoAsset } from './LogoUploadSection'

interface QrSpecimenPanelProps {
	encodedValue: string
	fgColor: string
	bgColor: string
	logo: LogoAsset | null
}

const PREVIEW_SIZE = 248

export function QrSpecimenPanel({
	encodedValue,
	fgColor,
	bgColor,
	logo,
}: QrSpecimenPanelProps) {
	const svgRef = useRef<SVGSVGElement>(null)
	const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
	const [isExportingPng, setIsExportingPng] = useState(false)
	const [copied, setCopied] = useState(false)
	const [feedback, setFeedback] = useState<{
		tone: 'neutral' | 'error'
		message: string
	} | null>(null)

	useEffect(() => {
		return () => {
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
		}
	}, [])

	const hasValue = encodedValue.length > 0

	const imageSettings = logo
		? {
				src: logo.dataUrl,
				width: logo.width,
				height: logo.height,
				excavate: true,
			}
		: undefined

	const handleDownloadPng = async () => {
		if (!svgRef.current || !hasValue || isExportingPng) return
		setIsExportingPng(true)
		setFeedback(null)
		try {
			await downloadQrPng({
				svgElement: svgRef.current,
				bgColor,
				logoDataUrl: logo?.dataUrl ?? null,
				value: encodedValue,
			})
		} catch {
			setFeedback({
				tone: 'error',
				message:
					'Could not export PNG. Try downloading the SVG instead.',
			})
		} finally {
			setIsExportingPng(false)
		}
	}

	const handleDownloadSvg = () => {
		if (!svgRef.current || !hasValue) return
		setFeedback(null)
		try {
			downloadQrSvg(svgRef.current, encodedValue)
		} catch {
			setFeedback({
				tone: 'error',
				message: 'Could not export SVG.',
			})
		}
	}

	const handleCopyPng = async () => {
		if (!svgRef.current || !hasValue) return
		setFeedback(null)
		try {
			await copyQrPngToClipboard({
				svgElement: svgRef.current,
				bgColor,
				logoDataUrl: logo?.dataUrl ?? null,
			})
			setCopied(true)
			setFeedback({
				tone: 'neutral',
				message: '1024×1024 PNG copied to clipboard.',
			})
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
			copyTimerRef.current = setTimeout(() => {
				setCopied(false)
			}, 2200)
		} catch {
			setFeedback({
				tone: 'error',
				message:
					'Clipboard image copy is unavailable in this browser. Use Download PNG instead.',
			})
		}
	}

	return (
		<aside
			aria-label="QR code preview and export"
			className="studio-panel rounded-xl p-5 sm:p-6 lg:sticky lg:top-8"
		>
			<div className="mb-4 flex items-baseline justify-between gap-2">
				<h2 className="font-medium text-ink text-sm tracking-[-0.01em]">
					Preview
				</h2>
				<span className="font-mono text-ink-muted text-xs tabular-nums">
					1024 px · Level H
				</span>
			</div>

			{/* Recessed archival mat holding the live QR specimen */}
			<div className="flex items-center justify-center rounded-lg border border-hairline bg-well p-6 sm:p-8">
				{hasValue ? (
					<div
						className="w-full max-w-[248px] overflow-clip rounded-lg ring-1 ring-black/8"
						style={{
							backgroundColor: bgColor,
							boxShadow: '0 4px 16px rgb(23 22 20 / 0.08)',
						}}
					>
						<QRCodeSVG
							aria-label={`QR code for ${encodedValue}`}
							bgColor={bgColor}
							className="block aspect-square h-auto w-full"
							fgColor={fgColor}
							imageSettings={imageSettings}
							level="H"
							marginSize={4}
							ref={svgRef}
							role="img"
							size={PREVIEW_SIZE}
							title={`QR code encoding ${encodedValue}`}
							value={encodedValue}
						/>
					</div>
				) : (
					<div className="flex aspect-square w-full max-w-[248px] flex-col items-center justify-center rounded-lg border border-hairline-strong border-dashed bg-surface/80 p-6 text-center">
						<p className="font-medium text-ink text-sm">
							No content yet
						</p>
						<p className="mt-1 text-ink-secondary text-xs">
							Type a URL or note on the left to generate a code.
						</p>
					</div>
				)}
			</div>

			{/* Encoded payload summary */}
			<div className="mt-4 rounded-lg border border-hairline bg-paper/55 px-3 py-2">
				<p className="text-[0.6875rem] text-ink-muted">
					Encoded payload
				</p>
				<p
					className="mt-0.5 line-clamp-2 break-all font-mono text-ink text-xs"
					title={hasValue ? encodedValue : undefined}
				>
					{hasValue ? encodedValue : '—'}
				</p>
			</div>

			{/* Export controls */}
			<div className="mt-4 space-y-2.5">
				<button
					className="studio-interactive flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 font-medium text-sm text-white hover:bg-[#2b2926] disabled:cursor-not-allowed disabled:opacity-45"
					disabled={!hasValue || isExportingPng}
					onClick={handleDownloadPng}
					type="button"
				>
					<Download aria-hidden="true" className="h-4 w-4" />
					<span>
						{isExportingPng ? 'Preparing PNG…' : 'Download PNG'}
					</span>
				</button>

				<div className="grid grid-cols-2 gap-2.5">
					<button
						className="studio-interactive flex min-h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-hairline-strong bg-surface px-2.5 py-2 font-medium text-[0.8125rem] text-ink hover:border-ink/40 hover:bg-well disabled:cursor-not-allowed disabled:opacity-45 sm:px-3 sm:text-sm"
						disabled={!hasValue}
						onClick={handleDownloadSvg}
						type="button"
					>
						<FileCode2
							aria-hidden="true"
							className="h-4 w-4 shrink-0 text-ink-secondary"
						/>
						<span>Download SVG</span>
					</button>

					<button
						className="studio-interactive flex min-h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-hairline-strong bg-surface px-2.5 py-2 font-medium text-[0.8125rem] text-ink hover:border-ink/40 hover:bg-well disabled:cursor-not-allowed disabled:opacity-45 sm:px-3 sm:text-sm"
						disabled={!hasValue}
						onClick={handleCopyPng}
						type="button"
					>
						{copied ? (
							<>
								<Check
									aria-hidden="true"
									className="h-4 w-4 shrink-0 text-[#166534]"
								/>
								<span>Copied</span>
							</>
						) : (
							<>
								<Copy
									aria-hidden="true"
									className="h-4 w-4 shrink-0 text-ink-secondary"
								/>
								<span>Copy PNG</span>
							</>
						)}
					</button>
				</div>
			</div>

			<div
				aria-live="polite"
				className={feedback ? 'mt-3 text-xs' : 'sr-only'}
				role="status"
			>
				{feedback && (
					<p
						className={
							feedback.tone === 'error'
								? 'text-[#991b1b]'
								: 'text-ink-secondary'
						}
					>
						{feedback.message}
					</p>
				)}
			</div>
		</aside>
	)
}
