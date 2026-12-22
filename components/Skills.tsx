import type { ReactNode } from "react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import TagList from "./TagList";

// One box in the grid. className says how many columns it covers.
function Tile({
	title,
	className = "",
	children,
}: {
	title?: string;
	className?: string;
	children: ReactNode;
}) {
	return (
		<div
			className={`rounded-lg border border-line bg-card p-4 md:p-5 ${className}`}
		>
			{title && (
				<h3 className="mb-3 font-serif text-xl leading-snug font-semibold">
					{title}
				</h3>
			)}
			{children}
		</div>
	);
}

export default function Skills({ dict }: { dict: Dictionary["skills"] }) {
	const text =
		"text-[15px] leading-[1.7] text-ink-muted [word-break:auto-phrase]";

	return (
		<div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
			<Tile title={dict.core.title} className="col-span-2">
				<TagList tags={dict.core.tags} />
			</Tile>
			<Tile>
				<p className={text}>
					<span className="mb-2 block font-serif text-4xl font-semibold text-indigo md:text-5xl">
						2002
					</span>
					{dict.years}
				</p>
			</Tile>
			<Tile title="JLPT">
				<p className={text}>{dict.jlpt}</p>
			</Tile>
			<Tile title={dict.learning} className="col-span-2 lg:col-span-1">
				<TagList
					tags={[
						"JavaScript",
						"TypeScript",
						"React",
						"Next.js",
						"Tailwind CSS",
					]}
				/>
			</Tile>
			<Tile title={dict.background.title} className="col-span-2">
				<p className={text}>{dict.background.text}</p>
			</Tile>
			<Tile title={dict.tools} className="col-span-2 lg:col-span-1">
				<TagList
					tags={[
						"Git",
						"GitHub",
						"Zed",
						"VS Code",
						"Vercel",
						"Figma",
						"Photoshop",
					]}
				/>
			</Tile>
		</div>
	);
}
