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

const FEATURE_SPECS = [
	'PNG & SVG',
	'Custom Logo',
	'Contrast Check',
	'100% Local',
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
				background: '#f6f4ef',
				color: '#171614',
				fontFamily:
					'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
				position: 'relative',
			}}
		>
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					maxWidth: '650px',
					gap: '22px',
				}}
			>
				<div
					style={{
						display: 'flex',
						fontSize: '18px',
						fontWeight: 700,
						letterSpacing: '0.12em',
						color: '#1d4ed8',
						textTransform: 'uppercase',
					}}
				>
					STATIC QR STUDIO · FREE FOREVER
				</div>

				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						fontSize: '64px',
						fontWeight: 700,
						lineHeight: 1.06,
						letterSpacing: '-0.035em',
						color: '#171614',
					}}
				>
					<span>Free QR Code</span>
					<span>Generator</span>
				</div>

				<div
					style={{
						display: 'flex',
						fontSize: '26px',
						fontWeight: 500,
						color: '#5c5850',
					}}
				>
					No login · No sign-up · Never expires
				</div>

				<div
					style={{
						display: 'flex',
						flexWrap: 'wrap',
						gap: '10px',
						marginTop: '6px',
					}}
				>
					{FEATURE_SPECS.map((spec) => (
						<div
							key={spec}
							style={{
								display: 'flex',
								padding: '9px 16px',
								borderRadius: '8px',
								background: '#ffffff',
								border: '1px solid #d6d0c4',
								fontSize: '18px',
								color: '#171614',
								fontWeight: 500,
							}}
						>
							{spec}
						</div>
					))}
				</div>

				<div
					style={{
						display: 'flex',
						marginTop: '14px',
						fontSize: '20px',
						color: '#6e6a61',
						fontWeight: 500,
					}}
				>
					freeqrcode.patmac.ca
				</div>
			</div>

			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: '16px',
					padding: '32px',
					borderRadius: '20px',
					background: '#ffffff',
					border: '1px solid #d6d0c4',
					boxShadow: '0 10px 30px rgba(23, 22, 20, 0.08)',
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
										borderRadius: '2px',
										background: cell
											? '#171614'
											: 'transparent',
									}}
								/>
							))}
						</div>
					))}
				</div>
				<div
					style={{
						display: 'flex',
						width: '100%',
						justifyContent: 'space-between',
						fontSize: '14px',
						color: '#6e6a61',
						paddingTop: '8px',
						borderTop: '1px solid #e2ddd4',
					}}
				>
					<span>ECC H · 30%</span>
					<span>STATIC</span>
				</div>
			</div>
		</div>,
		{
			...OG_IMAGE_SIZE,
		},
	)
}
