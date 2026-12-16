import Hanko from "./Hanko";

// The English side of the 名刺 (business card). Small sizes are for phones; sm: is the full-size card.
export default function MeishiCard() {
	return (
		<div
			lang="en"
			className="relative flex aspect-436/264 w-full max-w-84 shrink-0 flex-col justify-between overflow-hidden rounded-lg border border-l-0 border-line bg-card py-4.5 pr-4.5 pl-6 shadow-[0_14px_40px_rgba(31,28,26,0.12)] sm:max-w-109 sm:py-6 sm:pr-6 sm:pl-7.5"
		>
			<div className="absolute inset-y-0 left-0 w-1.5 bg-indigo" />
			<div
				aria-hidden="true"
				className="origin-top-right scale-77 self-end sm:scale-100"
			>
				<Hanko />
			</div>
			<div className="flex flex-col gap-1 text-ink-muted sm:gap-1.5">
				<p className="font-serif text-[22px] leading-tight font-semibold text-ink sm:text-[28px]">
					Jennifer L. Travisano
				</p>
				<p className="text-xs leading-normal sm:text-sm sm:leading-normal">
					Front-end Developer
				</p>
				<p className="font-mono text-[11px] leading-[1.4] sm:text-[13px]">
					Tokyo · github.com/jltravisano
				</p>
			</div>
		</div>
	);
}
