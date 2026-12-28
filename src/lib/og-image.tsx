import { ImageResponse } from 'next/og'

export const OG_IMAGE_SIZE = {
	width: 1200,
	height: 630,
} as const

export const OG_IMAGE_ALT =
	'Free QR Code Generator — No Login · No Sign-Up · Never Expires'

// 13x13 crisp geometric QR motif (1 = dark module, 0 = light module)
const QR_MATRIX: readonly (readonly number[])[] = [
	[1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1],
	[1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1],
	[1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
	[1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1],
	[1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1],
	[0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
	[1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1],
	[0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0],
	[1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
	[1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1],
	[1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
	[1, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0],
	[1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1],
]

const FEATURE_PILLS = [
	'Custom Colors',
	'Add Your Logo',
	'Instant PNG',
	'100% Private',
]

export function renderSocialImage() {
	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'space-between',
				padding: '64px 72px',
				background:
					'linear-gradient(135deg, #0f0f23 0%, #17153b 52%, #0f172a 100%)',
				color: '#ffffff',
				fontFamily:
					'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
				position: 'relative',
			}}
		>
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					maxWidth: '660px',
					gap: '22px',
				}}
			>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						alignSelf: 'flex-start',
						padding: '10px 20px',
						borderRadius: '9999px',
						background: 'rgba(139, 92, 246, 0.22)',
						border: '1px solid rgba(167, 139, 250, 0.45)',
						color: '#ddd6fe',
						fontSize: '20px',
						fontWeight: 700,
						letterSpacing: '0.08em',
					}}
				>
					100% FREE · STATIC QR CODES
				</div>

				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						fontSize: '64px',
						fontWeight: 800,
						lineHeight: 1.08,
						letterSpacing: '-0.03em',
						color: '#ffffff',
					}}
				>
					<span>Free QR Code</span>
					<span style={{ color: '#a78bfa' }}>Generator</span>
				</div>

				<div
					style={{
						display: 'flex',
						fontSize: '28px',
						fontWeight: 600,
						color: '#67e8f9',
					}}
				>
					No Login · No Sign-Up · Never Expires
				</div>

				<div
					style={{
						display: 'flex',
						flexWrap: 'wrap',
						gap: '12px',
						marginTop: '6px',
					}}
				>
					{FEATURE_PILLS.map((pill) => (
						<div
							key={pill}
							style={{
								display: 'flex',
								padding: '10px 18px',
								borderRadius: '12px',
								background: 'rgba(255, 255, 255, 0.08)',
								border: '1px solid rgba(255, 255, 255, 0.16)',
								fontSize: '20px',
								color: '#e2e8f0',
								fontWeight: 500,
							}}
						>
							{pill}
						</div>
					))}
				</div>

				<div
					style={{
						display: 'flex',
						marginTop: '12px',
						fontSize: '22px',
						color: '#94a3b8',
						fontWeight: 500,
					}}
				>
					freeqrcode.patmac.ca
				</div>
			</div>

			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					padding: '28px',
					borderRadius: '36px',
					background: '#ffffff',
					boxShadow: '0 24px 60px rgba(139, 92, 246, 0.35)',
					border: '4px solid rgba(139, 92, 246, 0.5)',
				}}
			>
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: '4px',
					}}
				>
					{QR_MATRIX.map((row, rowIndex) => (
						<div
							key={`row-${rowIndex}`}
							style={{
								display: 'flex',
								gap: '4px',
							}}
						>
							{row.map((cell, colIndex) => (
								<div
									key={`cell-${rowIndex}-${colIndex}`}
									style={{
										width: '20px',
										height: '20px',
										borderRadius: '4px',
										background: cell
											? rowIndex < 5 && colIndex < 5
												? '#7c3aed'
												: rowIndex < 5 && colIndex > 7
													? '#2563eb'
													: rowIndex > 7 &&
															colIndex < 5
														? '#0891b2'
														: '#0f172a'
											: 'transparent',
									}}
								/>
							))}
						</div>
					))}
				</div>
			</div>
		</div>,
		{
			...OG_IMAGE_SIZE,
		},
	)
}
