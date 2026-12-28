import { QrWorkbench } from '@/components/QrWorkbench'
import { StudioFooter } from '@/components/StudioFooter'
import { StudioHeader } from '@/components/StudioHeader'

export default function Home() {
	return (
		<div className="flex min-h-dvh flex-col">
			<StudioHeader />
			<main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 sm:px-8 sm:py-9">
				<QrWorkbench />
			</main>
			<StudioFooter />
		</div>
	)
}
