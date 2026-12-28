import type { MetadataRoute } from 'next'
import { SEO_ROUTES, SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date()

	return SEO_ROUTES.map((route) => ({
		url: route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`,
		lastModified,
		changeFrequency: route.changeFrequency,
		priority: route.priority,
	}))
}
