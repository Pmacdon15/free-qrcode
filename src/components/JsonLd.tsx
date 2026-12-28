interface JsonLdProps {
	data: Record<string, unknown> | readonly Record<string, unknown>[]
}

export function JsonLd({ data }: JsonLdProps) {
	const serialized = JSON.stringify(data).replace(/</g, '\\u003c')

	return (
		<script
			// biome-ignore lint/security/noDangerouslySetInnerHtml: XSS-safe JSON-LD serialization with '<' escaped per Next.js structured data guidance
			dangerouslySetInnerHTML={{ __html: serialized }}
			type="application/ld+json"
		/>
	)
}
