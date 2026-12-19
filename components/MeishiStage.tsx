"use client";

import { ArrowLeftRight, RefreshCw } from "lucide-react";
import { type PointerEvent, type ReactNode, useState } from "react";
import MeishiCard from "./MeishiCard";

export default function MeishiStage({
	label,
	flipToJa,
	flipToEn,
	children,
}: {
	label: string;
	flipToJa: string;
	flipToEn: string;
	children?: ReactNode;
}) {
	// Where the divider sits, as a percent of the card's width (0 = left edge, 100 = right edge).
	const [split, setSplit] = useState(50);
	// false = the English side faces the visitor, true = the Japanese side.
	const [flipped, setFlipped] = useState(false);

	// Move the divider to where the mouse or finger is, but only while it is pressed and the English side is showing.
	function drag(event: PointerEvent<HTMLDivElement>) {
		if (flipped || event.buttons !== 1) return;
		const box = event.currentTarget.getBoundingClientRect();
		const percent = ((event.clientX - box.left) / box.width) * 100;
		setSplit(Math.round(Math.min(100, Math.max(0, percent))));
	}

	return (
		<div className="flex w-full max-w-84 shrink-0 flex-col gap-4 sm:max-w-109">
			<div
				className={`relative aspect-436/264 touch-pan-y select-none perspective-distant ${flipped ? "" : "cursor-ew-resize"}`}
				onPointerDown={(event) => {
					// Keep getting move events even if the pointer leaves the card.
					event.currentTarget.setPointerCapture(event.pointerId);
					drag(event);
				}}
				onPointerMove={drag}
			>
				{/* The two sides sit back to back in here, and the whole thing turns over. */}
				<div
					className={`absolute inset-0 transition-transform duration-700 transform-3d motion-reduce:transition-none ${flipped ? "rotate-y-180" : ""}`}
				>
					<div
						aria-hidden={flipped}
						className="absolute inset-0 backface-hidden"
					>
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
					<div
						aria-hidden={!flipped}
						className="absolute inset-0 rotate-y-180 backface-hidden"
					>
						<MeishiCard side="ja" />
					</div>
				</div>
			</div>
			<div className="flex items-center gap-3">
				<label className="flex min-w-0 flex-1 items-center gap-3 text-sm text-ink-muted">
					{label}
					<input
						type="range"
						min={0}
						max={100}
						value={split}
						onChange={(event) => setSplit(Number(event.target.value))}
						disabled={flipped}
						className="h-11 min-w-0 flex-1 cursor-pointer accent-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo disabled:cursor-default disabled:opacity-40"
					/>
				</label>
				<button
					type="button"
					onClick={() => setFlipped(!flipped)}
					aria-label={flipped ? flipToEn : flipToJa}
					className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
				>
					<RefreshCw size={18} aria-hidden="true" />
				</button>
			</div>
			{children}
		</div>
	);
}
