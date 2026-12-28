import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	poweredByHeader: false,
	compress: true,
	experimental: {
		inlineCss: true,
	},
	async redirects() {
		return [
			{
				source: '/:path*',
				has: [
					{
						type: 'host',
						value: 'www.freeqrcode.patmac.ca',
					},
				],
				destination: 'https://freeqrcode.patmac.ca/:path*',
				permanent: true,
			},
		]
	},
	async headers() {
		return [
			{
				source: '/(.*)',
				headers: [
					{
						key: 'X-Content-Type-Options',
						value: 'nosniff',
					},
					{
						key: 'Referrer-Policy',
						value: 'strict-origin-when-cross-origin',
					},
				],
			},
		]
	},
}

export default nextConfig
