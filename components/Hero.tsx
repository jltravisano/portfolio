import type { Dictionary } from "@/app/[lang]/dictionaries";
import MeishiStage from "./MeishiStage";
import TokyoStrip from "./TokyoStrip";

export default function Hero({ dict }: { dict: Dictionary["hero"] }) {
	return (
		<section className="flex flex-col gap-10 px-5 pt-10 pb-16 md:px-20 md:pt-24 md:pb-28 xl:flex-row xl:items-center xl:justify-between xl:gap-16">
			<div className="flex max-w-155 flex-col items-start gap-5 md:gap-6">
				<h1 className="font-serif text-[40px] leading-[1.1] font-semibold [word-break:auto-phrase] md:text-[64px]">
					{dict.headline}
				</h1>
				<p className="max-w-135 leading-[1.7] text-ink-muted [word-break:auto-phrase] md:text-lg md:leading-[1.65]">
					{dict.intro}
				</p>
				<a
					href="#projects"
					className="rounded-md bg-indigo px-6 py-3 text-sm font-medium text-on-indigo hover:bg-indigo-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
				>
					{dict.cta}
				</a>
			</div>
			<MeishiStage
				label={dict.slider}
				flipToJa={dict.flipToJa}
				flipToEn={dict.flipToEn}
			>
				<TokyoStrip now={dict.now} status={dict.openToWork} />
			</MeishiStage>
		</section>
	);
}
