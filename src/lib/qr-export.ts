import { buildExportFilename } from './input'

const EXPORT_PIXEL_SIZE = 1024

interface ExportOptions {
	svgElement: SVGSVGElement
	bgColor: string
	logoDataUrl: string | null
	value: string
	size?: number
}

function loadImage(src: string): Promise<HTMLImageElement> {
	return new Promise((resolve, reject) => {
		const img = new Image()
		img.decoding = 'async'
		img.onload = () => resolve(img)
		img.onerror = () => reject(new Error('Failed to load image for export'))
		img.src = src
	})
}

function parseViewBox(svg: SVGSVGElement): {
	x: number
	y: number
	width: number
	height: number
} {
	const raw = svg.getAttribute('viewBox')
	if (raw) {
		const parts = raw
			.trim()
			.split(/[\s,]+/)
			.map(Number)
		if (parts.length === 4 && parts.every((n) => Number.isFinite(n))) {
			return {
				x: parts[0],
				y: parts[1],
				width: parts[2],
				height: parts[3],
			}
		}
	}
	const fallbackWidth = Number(svg.getAttribute('width')) || 256
	const fallbackHeight = Number(svg.getAttribute('height')) || 256
	return { x: 0, y: 0, width: fallbackWidth, height: fallbackHeight }
}

export function serializeQrSvg(
	svgElement: SVGSVGElement,
	size = EXPORT_PIXEL_SIZE,
): string {
	const clone = svgElement.cloneNode(true) as SVGSVGElement
	clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
	clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink')
	clone.setAttribute('width', String(size))
	clone.setAttribute('height', String(size))
	clone.removeAttribute('class')
	clone.removeAttribute('style')
	return new XMLSerializer().serializeToString(clone)
}

export async function renderQrToCanvas({
	svgElement,
	bgColor,
	logoDataUrl,
	size = EXPORT_PIXEL_SIZE,
}: Omit<ExportOptions, 'value'>): Promise<HTMLCanvasElement> {
	const viewBox = parseViewBox(svgElement)
	const clone = svgElement.cloneNode(true) as SVGSVGElement
	clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
	clone.setAttribute('width', String(size))
	clone.setAttribute('height', String(size))
	clone.removeAttribute('class')
	clone.removeAttribute('style')

	// Extract embedded logo geometry in viewBox space, then strip <image>
	// from the SVG so we can draw the logo directly onto the canvas cleanly.
	const embeddedImage = clone.querySelector('image')
	let logoRect: {
		x: number
		y: number
		width: number
		height: number
	} | null = null

	if (embeddedImage) {
		const x = Number(embeddedImage.getAttribute('x'))
		const y = Number(embeddedImage.getAttribute('y'))
		const width = Number(embeddedImage.getAttribute('width'))
		const height = Number(embeddedImage.getAttribute('height'))
		if (
			Number.isFinite(x) &&
			Number.isFinite(y) &&
			Number.isFinite(width) &&
			Number.isFinite(height) &&
			width > 0 &&
			height > 0
		) {
			const scaleX = size / viewBox.width
			const scaleY = size / viewBox.height
			logoRect = {
				x: (x - viewBox.x) * scaleX,
				y: (y - viewBox.y) * scaleY,
				width: width * scaleX,
				height: height * scaleY,
			}
		}
		embeddedImage.remove()
	}

	const svgString = new XMLSerializer().serializeToString(clone)
	const svgBlob = new Blob([svgString], {
		type: 'image/svg+xml;charset=utf-8',
	})
	const svgUrl = URL.createObjectURL(svgBlob)

	const canvas = document.createElement('canvas')
	canvas.width = size
	canvas.height = size
	const ctx = canvas.getContext('2d')
	if (!ctx) {
		URL.revokeObjectURL(svgUrl)
		throw new Error('Could not initialize 2D canvas context')
	}

	try {
		ctx.fillStyle = bgColor
		ctx.fillRect(0, 0, size, size)

		const qrImg = await loadImage(svgUrl)
		ctx.imageSmoothingEnabled = false
		ctx.drawImage(qrImg, 0, 0, size, size)

		if (logoDataUrl && logoRect) {
			const logoImg = await loadImage(logoDataUrl)
			ctx.imageSmoothingEnabled = true
			ctx.imageSmoothingQuality = 'high'
			ctx.drawImage(
				logoImg,
				logoRect.x,
				logoRect.y,
				logoRect.width,
				logoRect.height,
			)
		}
	} finally {
		URL.revokeObjectURL(svgUrl)
	}

	return canvas
}

async function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => {
			if (blob) {
				resolve(blob)
			} else {
				reject(new Error('Failed to encode PNG image'))
			}
		}, 'image/png')
	})
}

function triggerDownload(blob: Blob, filename: string): void {
	const url = URL.createObjectURL(blob)
	const link = document.createElement('a')
	link.href = url
	link.download = filename
	document.body.appendChild(link)
	link.click()
	link.remove()
	setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function downloadQrPng(options: ExportOptions): Promise<void> {
	const canvas = await renderQrToCanvas(options)
	const blob = await canvasToPngBlob(canvas)
	triggerDownload(blob, buildExportFilename(options.value, 'png'))
}

export function downloadQrSvg(
	svgElement: SVGSVGElement,
	value: string,
	size = EXPORT_PIXEL_SIZE,
): void {
	const svgMarkup = serializeQrSvg(svgElement, size)
	const blob = new Blob([svgMarkup], {
		type: 'image/svg+xml;charset=utf-8',
	})
	triggerDownload(blob, buildExportFilename(value, 'svg'))
}

export async function copyQrPngToClipboard(
	options: Omit<ExportOptions, 'value'>,
): Promise<void> {
	if (
		typeof navigator === 'undefined' ||
		!navigator.clipboard ||
		typeof ClipboardItem === 'undefined'
	) {
		throw new Error(
			'Clipboard image copy is not supported in this browser.',
		)
	}

	const canvas = await renderQrToCanvas(options)
	const blob = await canvasToPngBlob(canvas)
	await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
}
