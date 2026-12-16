"use client";

import { ArrowLeftRight } from "lucide-react";
import { useState } from "react";
import MeishiCard from "./MeishiCard";

export default function MeishiStage({ label }: { label: string }) {
	// Where the divider sits, as a percent of the card's width (0 = left edge, 100 = right edge).
	const [split, setSplit] = useState(50);

	return (
		<div className="flex w-full max-w-84 shrink-0 flex-col gap-4 sm:max-w-109">
			<div className="relative aspect-436/264">
				<div aria-hidden="true" className="absolute inset-0">
					<MeishiCard spec />
				</div>
				{/* Cut away the finished card left of the divider. The -4rem sides leave room for its shadow. */}
				<div
					className="absolute inset-0"
					style={{ clipPath: `inset(-4rem -4rem -4rem ${split}%)` }}
				>
					<MeishiCard />
				</div>
				<div
					aria-hidden="true"
					className="absolute -inset-y-2 flex w-0.5 -translate-x-1/2 items-center justify-center bg-indigo"
					style={{ left: `${split}%` }}
				>
					<span className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-indigo text-on-indigo">
						<ArrowLeftRight size={14} />
					</span>
				</div>
			</div>
			<label className="flex items-center gap-3 text-sm text-ink-muted">
				{label}
				<input
					type="range"
					min={0}
					max={100}
					value={split}
					onChange={(event) => setSplit(Number(event.target.value))}
					className="h-11 min-w-0 flex-1 cursor-pointer accent-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
				/>
			</label>
		</div>
	);
}
