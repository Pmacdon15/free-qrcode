'use client'

import { useState } from 'react'
import { DEFAULT_BG_COLOR, DEFAULT_FG_COLOR } from '@/lib/color'
import { analyzeQrContent, normalizeOnSubmit } from '@/lib/input'
import { ColorControlsSection } from './ColorControlsSection'
import { ContentInputSection } from './ContentInputSection'
import { type LogoAsset, LogoUploadSection } from './LogoUploadSection'
import { QrSpecimenPanel } from './QrSpecimenPanel'

const INITIAL_CONTENT = 'https://www.patmac.ca'

export function QrWorkbench() {
	const [inputValue, setInputValue] = useState<string>(INITIAL_CONTENT)
	const [fgColor, setFgColor] = useState<string>(DEFAULT_FG_COLOR)
	const [bgColor, setBgColor] = useState<string>(DEFAULT_BG_COLOR)
	const [logo, setLogo] = useState<LogoAsset | null>(null)

	const analysis = analyzeQrContent(inputValue)

	const handleSubmit = () => {
		const normalized = normalizeOnSubmit(inputValue)
		if (normalized !== inputValue) {
			setInputValue(normalized)
		}
	}

	const handleChangeColors = (fg: string, bg: string) => {
		setFgColor(fg)
		setBgColor(bg)
	}

	return (
		<div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.95fr)] lg:gap-8">
			<div className="min-w-0 space-y-5">
				<ContentInputSection
					analysis={analysis}
					onApplySuggestion={setInputValue}
					onChange={setInputValue}
					onSubmit={handleSubmit}
					value={inputValue}
				/>

				<ColorControlsSection
					bgColor={bgColor}
					fgColor={fgColor}
					onChangeColors={handleChangeColors}
				/>

				<LogoUploadSection
					logo={logo}
					onRemoveLogo={() => setLogo(null)}
					onSelectLogo={setLogo}
				/>
			</div>

			<QrSpecimenPanel
				bgColor={bgColor}
				encodedValue={analysis.encodedValue}
				fgColor={fgColor}
				logo={logo}
			/>
		</div>
	)
}
