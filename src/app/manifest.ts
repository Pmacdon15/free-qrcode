import type { MetadataRoute } from 'next'
import {
	SITE_DEFAULT_TITLE,
	SITE_DESCRIPTION,
	SITE_SHORT_NAME,
} from '@/lib/seo'

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: SITE_DEFAULT_TITLE,
		short_name: SITE_SHORT_NAME,
		description: SITE_DESCRIPTION,
		start_url: '/',
		display: 'standalone',
		background_color: '#0f0f23',
		theme_color: '#8b5cf6',
		categories: ['utilities', 'productivity'],
		icons: [
			{
				src: '/favicon.ico',
				sizes: 'any',
				type: 'image/x-icon',
			},
		],
	}
}
