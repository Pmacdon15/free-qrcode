'use client'

import { Trash2, Upload } from 'lucide-react'
import { useId, useRef, useState } from 'react'

export interface LogoAsset {
	dataUrl: string
	name: string
	width: number
	height: number
}

interface LogoUploadSectionProps {
	logo: LogoAsset | null
	onSelectLogo: (asset: LogoAsset) => void
	onRemoveLogo: () => void
}

const MAX_FILE_BYTES = 5 * 1024 * 1024
const MAX_LOGO_BOX = 54

function measureLogoDimensions(
	dataUrl: string,
): Promise<{ width: number; height: number }> {
	return new Promise((resolve) => {
		const img = new Image()
		img.onload = () => {
			const naturalW = img.naturalWidth || MAX_LOGO_BOX
			const naturalH = img.naturalHeight || MAX_LOGO_BOX
			if (naturalW >= naturalH) {
				resolve({
					width: MAX_LOGO_BOX,
					height: Math.max(
						18,
						Math.round(MAX_LOGO_BOX * (naturalH / naturalW)),
					),
				})
			} else {
				resolve({
					width: Math.max(
						18,
						Math.round(MAX_LOGO_BOX * (naturalW / naturalH)),
					),
					height: MAX_LOGO_BOX,
				})
			}
		}
		img.onerror = () =>
			resolve({ width: MAX_LOGO_BOX, height: MAX_LOGO_BOX })
		img.src = dataUrl
	})
}

export function LogoUploadSection({
	logo,
	onSelectLogo,
	onRemoveLogo,
}: LogoUploadSectionProps) {
	const inputId = useId()
	const fileInputRef = useRef<HTMLInputElement>(null)
	const [isDragging, setIsDragging] = useState(false)
	const [errorMessage, setErrorMessage] = useState<string | null>(null)

	const processFile = (file: File | undefined) => {
		if (!file) return
		setErrorMessage(null)

		if (!file.type.startsWith('image/')) {
			setErrorMessage(
				'Please choose an image file (PNG, SVG, JPG, or WebP).',
			)
			return
		}

		if (file.size > MAX_FILE_BYTES) {
			setErrorMessage('Image must be 5 MB or smaller.')
			return
		}

		const reader = new FileReader()
		reader.onload = async (event) => {
			const result = event.target?.result
			if (typeof result !== 'string') {
				setErrorMessage('Could not read the selected image.')
				return
			}
			const dims = await measureLogoDimensions(result)
			onSelectLogo({
				dataUrl: result,
				name: file.name,
				width: dims.width,
				height: dims.height,
			})
		}
		reader.onerror = () => {
			setErrorMessage('Could not read the selected image.')
		}
		reader.readAsDataURL(file)
	}

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		processFile(e.target.files?.[0])
		e.target.value = ''
	}

	const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
		e.preventDefault()
		if (!isDragging) setIsDragging(true)
	}

	const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
		e.preventDefault()
		if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
		setIsDragging(false)
	}

	const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
		e.preventDefault()
		setIsDragging(false)
		processFile(e.dataTransfer.files?.[0])
	}

	return (
		<section className="studio-panel rounded-xl p-5 sm:p-6">
			<div className="mb-3 flex items-baseline justify-between gap-2">
				<h2 className="font-medium text-ink text-sm tracking-[-0.01em]">
					Center logo
				</h2>
				<span className="text-ink-muted text-xs">Optional</span>
			</div>

			<input
				accept="image/png,image/jpeg,image/webp,image/svg+xml"
				className="sr-only"
				id={inputId}
				onChange={handleFileChange}
				ref={fileInputRef}
				type="file"
			/>

			{logo ? (
				<div className="flex flex-col gap-3.5 rounded-lg border border-hairline bg-paper/45 p-3.5 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex min-w-0 items-center gap-3.5">
						<div className="logo-checkerboard flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-hairline-strong p-1.5">
							{/* biome-ignore lint/performance/noImgElement: client-side data URL preview cannot use next/image optimization */}
							<img
								alt={`Uploaded center logo: ${logo.name}`}
								className="max-h-full max-w-full object-contain"
								src={logo.dataUrl}
							/>
						</div>
						<div className="min-w-0">
							<p className="truncate font-medium text-ink text-sm">
								{logo.name}
							</p>
							<p className="mt-0.5 text-ink-secondary text-xs">
								Center modules cleared automatically for
								scanning.
							</p>
						</div>
					</div>
					<div className="flex shrink-0 items-center gap-2">
						<button
							className="studio-interactive rounded-md border border-hairline-strong bg-surface px-3 py-1.5 font-medium text-ink text-xs hover:border-ink/40 hover:bg-well"
							onClick={() => fileInputRef.current?.click()}
							type="button"
						>
							Replace
						</button>
						<button
							className="studio-interactive inline-flex items-center gap-1.5 rounded-md border border-hairline-strong bg-surface px-3 py-1.5 font-medium text-[#991b1b] text-xs hover:border-[#fecaca] hover:bg-[#fef2f2]"
							onClick={() => {
								setErrorMessage(null)
								onRemoveLogo()
							}}
							type="button"
						>
							<Trash2
								aria-hidden="true"
								className="h-3.5 w-3.5"
							/>
							Remove
						</button>
					</div>
				</div>
			) : (
				<label
					className={`studio-interactive flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed px-4 py-6 text-center focus-within:outline-2 focus-within:outline-accent focus-within:outline-offset-2 ${
						isDragging
							? 'border-accent bg-accent-soft/60 text-ink'
							: 'border-hairline-strong bg-paper/40 text-ink-secondary hover:border-ink/45 hover:bg-well/50 hover:text-ink'
					}`}
					htmlFor={inputId}
					onDragLeave={handleDragLeave}
					onDragOver={handleDragOver}
					onDrop={handleDrop}
				>
					<Upload
						aria-hidden="true"
						className="mb-0.5 h-5 w-5 text-ink-muted"
					/>
					<span className="font-medium text-ink text-sm">
						Drop a logo here, or click to browse
					</span>
					<span className="text-ink-muted text-xs">
						PNG, SVG, JPG, or WebP · Stays in your browser
					</span>
				</label>
			)}

			{errorMessage && (
				<p className="mt-2.5 text-[#991b1b] text-xs" role="alert">
					{errorMessage}
				</p>
			)}
		</section>
	)
}
