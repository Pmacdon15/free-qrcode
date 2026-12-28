import { renderSocialImage } from '@/lib/og-image'

export const alt =
	'Free QR Code Generator — No Login · No Sign-Up · Never Expires'
export const size = {
	width: 1200,
	height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
	return renderSocialImage()
}
