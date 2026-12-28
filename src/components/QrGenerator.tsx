'use client'

import {
	Download,
	Link as LinkIcon,
	Palette,
	QrCode as QrCodeIcon,
	Sparkles,
} from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useId, useRef, useState } from 'react'

interface ColorPreset {
	name: string
	fg: string
	bg: string
}

const COLOR_PRESETS: readonly ColorPreset[] = [
	{ name: 'Purple Haze', fg: '#8b5cf6', bg: '#ffffff' },
	{ name: 'Ocean Blue', fg: '#3b82f6', bg: '#dbeafe' },
	{ name: 'Sunset', fg: '#f97316', bg: '#fff7ed' },
	{ name: 'Forest', fg: '#10b981', bg: '#ecfdf5' },
	{ name: 'Rose Gold', fg: '#ec4899', bg: '#fdf2f8' },
	{ name: 'Neon', fg: '#06b6d4', bg: '#0f172a' },
]

export interface QrGeneratorProps {
	defaultUrl?: string
}

export function QrGenerator({
	defaultUrl = 'https://www.patmac.ca',
}: QrGeneratorProps) {
	const [qrCodeUrl, setQRCodeUrl] = useState<string>(defaultUrl)
	const [fgColor, setFgColor] = useState<string>('#8b5cf6')
	const [bgColor, setBgColor] = useState<string>('#ffffff')
	const [logoImage, setLogoImage] = useState<string | null>(null)
	const inputRef = useRef<HTMLInputElement>(null)
	const qrSvgId = useId()
	const urlInputId = useId()
	const logoInputId = useId()
	const fgColorId = useId()
	const bgColorId = useId()

	const handleGenerateQRCode = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		if (inputRef.current) {
			const trimmed = inputRef.current.value.trim()
			if (!trimmed) {
				return
			}
			const normalized =
				trimmed.startsWith('http://') || trimmed.startsWith('https://')
					? trimmed
					: `https://${trimmed}`
			inputRef.current.value = normalized
			setQRCodeUrl(normalized)
		}
	}

	const handleDownloadQrCode = () => {
		const svg = document.getElementById(qrSvgId)
		if (svg) {
			const svgData = new XMLSerializer().serializeToString(svg)
			const canvas = document.createElement('canvas')
			const ctx = canvas.getContext('2d')
			const img = new Image()
			img.onload = () => {
				canvas.width = img.width
				canvas.height = img.height
				ctx?.drawImage(img, 0, 0)
				const pngFile = canvas.toDataURL('image/png')
				if (pngFile) {
					const downloadLink = document.createElement('a')
					downloadLink.download = 'QRCode.png'
					downloadLink.href = pngFile
					downloadLink.click()
				} else {
					console.error('Failed to generate QR code image')
				}
			}
			const bytes = new TextEncoder().encode(svgData)
			const binary = Array.from(bytes, (byte) =>
				String.fromCharCode(byte),
			).join('')
			img.src = `data:image/svg+xml;base64,${btoa(binary)}`
		}
	}

	const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (file) {
			const reader = new FileReader()
			reader.onload = (event) => {
				if (event.target?.result) {
					setLogoImage(event.target.result as string)
				}
			}
			reader.readAsDataURL(file)
		}
	}

	const handleRemoveLogo = () => {
		setLogoImage(null)
	}

	const imageSettings = logoImage
		? {
				src: logoImage,
				height: 50,
				width: 50,
				excavate: true,
			}
		: undefined

	return (
		<section
			aria-label="QR code generator"
			className="glass mt-8 flex w-full max-w-2xl flex-col items-center gap-8 rounded-3xl p-8 shadow-2xl"
		>
			<div className="flex w-full flex-col gap-6">
				<InputForm
					inputId={urlInputId}
					inputRef={inputRef}
					onGenerate={handleGenerateQRCode}
				/>

				<LogoUpload
					inputId={logoInputId}
					logoImage={logoImage}
					onLogoUpload={handleLogoUpload}
					onRemoveLogo={handleRemoveLogo}
				/>

				{/* Color Presets */}
				<div className="glass rounded-2xl p-4">
					<div className="mb-3 flex items-center gap-2 text-gray-300 text-sm">
						<Sparkles aria-hidden="true" className="h-4 w-4" />
						Quick Styles
					</div>
					<div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
						{COLOR_PRESETS.map((preset) => {
							const isActive =
								fgColor.toLowerCase() === preset.fg &&
								bgColor.toLowerCase() === preset.bg
							return (
								<button
									aria-label={`Apply ${preset.name} color preset`}
									aria-pressed={isActive}
									className="glass rounded-lg p-3 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2"
									key={preset.name}
									onClick={() => {
										setFgColor(preset.fg)
										setBgColor(preset.bg)
									}}
									title={preset.name}
									type="button"
								>
									<div
										className="h-8 w-full rounded"
										style={{
											background: `linear-gradient(135deg, ${preset.fg} 0%, ${preset.bg} 100%)`,
										}}
									/>
								</button>
							)
						})}
					</div>
				</div>

				{/* Color Customization */}
				<div className="flex w-full flex-col gap-4 sm:flex-row">
					<div className="glass flex-1 rounded-2xl p-4">
						<label
							className="mb-2 flex items-center gap-2 text-gray-300 text-sm"
							htmlFor={fgColorId}
						>
							<Palette aria-hidden="true" className="h-4 w-4" />
							QR Color
						</label>
						<div className="flex items-center gap-2">
							<input
								className="h-12 w-12 cursor-pointer rounded-lg border-2 border-white/20"
								id={fgColorId}
								onChange={(e) => setFgColor(e.target.value)}
								type="color"
								value={fgColor}
							/>
							<input
								aria-label="QR color hex value"
								className="glass flex-1 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
								onChange={(e) => setFgColor(e.target.value)}
								type="text"
								value={fgColor}
							/>
						</div>
					</div>

					<div className="glass flex-1 rounded-2xl p-4">
						<label
							className="mb-2 flex items-center gap-2 text-gray-300 text-sm"
							htmlFor={bgColorId}
						>
							<Palette aria-hidden="true" className="h-4 w-4" />
							Background
						</label>
						<div className="flex items-center gap-2">
							<input
								className="h-12 w-12 cursor-pointer rounded-lg border-2 border-white/20"
								id={bgColorId}
								onChange={(e) => setBgColor(e.target.value)}
								type="color"
								value={bgColor}
							/>
							<input
								aria-label="Background color hex value"
								className="glass flex-1 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
								onChange={(e) => setBgColor(e.target.value)}
								type="text"
								value={bgColor}
							/>
						</div>
					</div>
				</div>

				<button
					className="group relative flex w-full transform items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 p-4 shadow-lg transition-all duration-300 ease-in-out hover:from-purple-700 hover:to-blue-700 hover:shadow-purple-500/50 active:scale-95"
					onClick={handleDownloadQrCode}
					type="button"
				>
					<span className="flex items-center gap-3 font-semibold text-lg text-white">
						<Download aria-hidden="true" className="h-5 w-5" />
						Download QR Code
					</span>
				</button>
			</div>

			<div className="glass rounded-2xl bg-white/10 p-8 shadow-xl">
				{qrCodeUrl && (
					<QRCodeSVG
						aria-label={`Static QR code for ${qrCodeUrl}`}
						bgColor={bgColor}
						fgColor={fgColor}
						id={qrSvgId}
						imageSettings={imageSettings}
						includeMargin={true}
						level="H"
						role="img"
						size={256}
						value={qrCodeUrl}
					/>
				)}
			</div>
		</section>
	)
}

interface InputFormProps {
	inputId: string
	inputRef: React.RefObject<HTMLInputElement | null>
	onGenerate: (e: React.FormEvent<HTMLFormElement>) => void
}

function InputForm({ inputId, inputRef, onGenerate }: InputFormProps) {
	return (
		<form
			className="flex w-full flex-col gap-4 sm:flex-row"
			onSubmit={onGenerate}
		>
			<div className="relative flex-1">
				<label className="sr-only" htmlFor={inputId}>
					Website URL to encode in QR code
				</label>
				<LinkIcon
					aria-hidden="true"
					className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400"
				/>
				<input
					autoComplete="url"
					className="glass w-full rounded-2xl py-4 pr-4 pl-12 text-white placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500"
					id={inputId}
					inputMode="url"
					name="url"
					placeholder="Enter a URL (e.g. https://example.com)"
					ref={inputRef}
					type="text"
				/>
			</div>
			<button
				className="group relative flex transform items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 shadow-lg transition-all duration-300 ease-in-out hover:from-cyan-600 hover:to-blue-600 hover:shadow-cyan-500/50 active:scale-95"
				type="submit"
			>
				<QrCodeIcon aria-hidden="true" className="h-5 w-5 text-white" />
				<span className="font-semibold text-white">Generate</span>
			</button>
		</form>
	)
}

interface LogoUploadProps {
	inputId: string
	logoImage: string | null
	onLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void
	onRemoveLogo: () => void
}

function LogoUpload({
	inputId,
	logoImage,
	onLogoUpload,
	onRemoveLogo,
}: LogoUploadProps) {
	return (
		<div className="glass rounded-2xl p-4">
			<label
				className="mb-2 flex items-center gap-2 text-gray-300 text-sm"
				htmlFor={inputId}
			>
				<Sparkles aria-hidden="true" className="h-4 w-4" />
				Upload Logo (optional)
			</label>
			{logoImage ? (
				<div className="flex items-center gap-4">
					{/* biome-ignore lint/performance/noImgElement: client-side FileReader data URL preview */}
					<img
						alt="Uploaded center logo preview"
						className="h-16 w-16 rounded-lg object-contain"
						height={64}
						src={logoImage}
						width={64}
					/>
					<button
						className="glass rounded-lg bg-red-500/20 px-4 py-2 font-semibold text-sm text-white transition-all hover:bg-red-500/40"
						onClick={onRemoveLogo}
						type="button"
					>
						Remove Logo
					</button>
				</div>
			) : (
				<input
					accept="image/*"
					className="glass w-full cursor-pointer rounded-lg border-2 border-white/20 border-dashed bg-transparent p-4 text-sm text-white transition-all file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-purple-600 file:px-4 file:py-2 file:font-semibold file:text-sm file:text-white hover:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
					id={inputId}
					onChange={onLogoUpload}
					type="file"
				/>
			)}
		</div>
	)
}
