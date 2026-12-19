import Hanko from "./Hanko";

// Notes for the design view, like the labels on a Figma drawing. Phones only have room for two.

const specTags = [
	{ text: "padding 24 ·  radius 12", position: "top-1 right-2 max-sm:hidden" },
	{
		text: "Hanko ·  48 ·  stroke 2.5",
		position: "top-[27%] right-9 max-sm:hidden",
	},
	{ text: "Source Serif 4 ·  600 ·  28", position: "top-[51%] left-7" },
	{ text: "indigo bar · 6px", position: "bottom-1 left-2.5" },
	{ text: "Mono 13 · ink-muted", position: "right-9 bottom-1 max-sm:hidden" },
];

// The words on each side of the card. The Japanese name is longer, so its size follows the card width (cqw) to always fit on one line.
const sides = {
	en: {
		name: "Jennifer L. Travisano",
		role: "Front-end Developer",
		place: "Tokyo",
		nameSize: "text-[22px] sm:text-[28px]",
	},
	ja: {
		name: "ジェニファー・リン・トラビサノ",
		role: "フロントエンドエンジニア",
		place: "東京都",
		nameSize: "text-[6.3cqw]",
	},
};

// One side of the 名刺 (business card). Small sizes are for phones; sm: is the full-sized card.
// With spec, it draws the design view instead: dashed outline and notes.
export default function MeishiCard({
	spec = false,
	side = "en",
}: {
	spec?: boolean;
	side?: "en" | "ja";
}) {
	const text = sides[side];
	return (
		<div
			lang={side}
			className={`@container relative flex size-full flex-col justify-between overflow-hidden rounded-lg border border-l-0 py-4.5 pr-4.5 pl-6 sm:py-6 sm:pr-6 sm:pl-7.5 ${
				spec
					? "border-transparent bg-paper outline-[1.5px] outline-offset-[-1.5px] outline-indigo outline-dashed"
					: "border-line bg-card shadow-[0_14px_40px_rgba(31,28,26,0.12)]"
			}`}
		>
			<div
				className={`absolute inset-y-0 left-0 w-1.5 bg-indigo ${spec ? "opacity-30" : ""}`}
			/>
			<div
				aria-hidden="true"
				className="origin-top-right scale-77 self-end sm:scale-100"
			>
				<Hanko />
			</div>
			<div className="flex flex-col gap-1 text-ink-muted sm:gap-1.5">
				<p
					className={`font-serif leading-tight font-semibold text-ink ${text.nameSize}`}
				>
					{text.name}
				</p>
				<p className="text-xs leading-normal sm:text-sm sm:leading-normal">
					{text.role}
				</p>
				<p className="font-mono text-[11px] leading-[1.4] sm:text-[13px]">
					{text.place} · github.com/jltravisano
				</p>
			</div>
			{spec &&
				specTags.map((tag) => (
					<span
						key={tag.text}
						className={`absolute rounded-[3px] bg-indigo px-1.25 py-px font-mono text-[10px] whitespace-nowrap text-on-indigo ${tag.position}`}
					>
						{tag.text}
					</span>
				))}
		</div>
	);
}
