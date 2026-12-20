import type { ReactNode } from "react";

// The shared frame for Projects, Skills and Contact: a vertical Japanese label on the left, then a number, the heading and the content.
export default function Section({
	id,
	label,
	number,
	title,
	alt = false,
	children,
}: {
	id: string;
	label: string;
	number: string;
	title: string;
	alt?: boolean;
	children?: ReactNode;
}) {
	return (
		<section
			id={id}
			className={`grid scroll-mt-20 grid-cols-[44px_minmax(0,1fr)] gap-4 px-5 py-16 md:grid-cols-[72px_minmax(0,1fr)] md:gap-8 md:px-20 md:py-32 ${alt ? "bg-paper-alt" : ""}`}
		>
			{/* Decoration only, so screen readers skip it. The real heading is the h2. */}
			<span
				aria-hidden="true"
				lang="ja"
				className="self-start border-l border-line pl-2.5 font-serif text-[22px] leading-none font-semibold tracking-[0.3em] text-indigo [writing-mode:vertical-rl] md:text-[28px]"
			>
				{label}
			</span>
			<div>
				<span className="mb-2 block font-mono text-[15px] text-ink-muted">
					{number}
				</span>
				<h2 className="mb-7 font-serif text-[32px] leading-[1.15] font-semibold [word-break:auto-phrase] md:text-[44px]">
					{title}
				</h2>
				{children}
			</div>
		</section>
	);
}
