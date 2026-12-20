import Image, { type StaticImageData } from "next/image";

// One Project. The image, tags and links are optional, so a placeholder card can leave them out.
export default function ProjectCard({
	title,
	summary,
	image,
	imageAlt = "",
	tags = [],
	links = [],
}: {
	title: string;
	summary: string;
	image?: StaticImageData;
	imageAlt?: string;
	tags?: string[];
	links?: { label: string; href: string }[];
}) {
	return (
		<article className="overflow-hidden rounded-lg border border-line bg-card transition duration-200 ease-out hover:shadow-card-hover motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none dark:hover:border-ink-muted dark:hover:shadow-none">
			{image && (
				<div className="grid aspect-16/10 place-items-center border-b border-line bg-paper-alt">
					{/* A simple browser window: a grey bar with the screenshot under it */}
					<div className="w-4/5 overflow-hidden rounded-md border border-line">
						<div className="h-3.5 bg-line" />
						<Image
							src={image}
							alt={imageAlt}
							sizes="(min-width: 1024px) 45vw, 70vw"
							className="w-full"
						/>
					</div>
				</div>
			)}
			<div className="flex flex-col items-start gap-3 p-6">
				<h3 className="font-serif text-2xl leading-tight font-semibold md:text-[28px]">
					{title}
				</h3>
				<p className="leading-[1.7] text-ink-muted [word-break:auto-phrase]">
					{summary}
				</p>
				{tags.length > 0 && (
					<ul className="flex flex-wrap gap-2">
						{tags.map((tag) => (
							<li
								key={tag}
								className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[13px]"
							>
								{tag}
							</li>
						))}
					</ul>
				)}
				{links.length > 0 && (
					<div className="flex flex-wrap gap-x-5">
						{links.map((link) => (
							<a
								key={link.href}
								href={link.href}
								className="inline-flex min-h-11 items-center font-medium text-indigo underline-offset-3 hover:text-indigo-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
							>
								{link.label}
							</a>
						))}
					</div>
				)}
			</div>
		</article>
	);
}
