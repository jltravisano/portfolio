// Personal seal (認印) with トラビサノ in two vertical columns, read right to left.
export default function Hanko() {
	return (
		<span
			role="img"
			aria-label="Jennifer L. Travisano"
			className="inline-flex size-12 shrink-0 -rotate-6 items-center justify-center rounded-full border-[2.5px] border-indigo text-indigo [filter:url(#hanko-ink)]"
		>
			<span
				aria-hidden="true"
				className="font-hanko text-[11px] leading-[1.05] [writing-mode:vertical-rl]"
			>
				トラビ
				<br />
				サノ
			</span>
			{/* Ink texture: noise slightly displaces the edges, like a real stamp. */}
			<svg aria-hidden="true" className="absolute size-0">
				<filter id="hanko-ink">
					<feTurbulence
						type="fractalNoise"
						baseFrequency="0.9"
						numOctaves="2"
						seed="7"
					/>
					<feDisplacementMap in="SourceGraphic" scale="1.6" />
				</filter>
			</svg>
		</span>
	);
}
