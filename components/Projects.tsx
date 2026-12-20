import type { Dictionary } from "@/app/[lang]/dictionaries";
import portfolioImage from "@/public/projects/portfolio.png";
import ProjectCard from "./ProjectCard";

export default function Projects({ dict }: { dict: Dictionary["projects"] }) {
	return (
		<div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
			<ProjectCard
				title={dict.portfolio.title}
				summary={dict.portfolio.summary}
				image={portfolioImage}
				imageAlt={dict.portfolio.imageAlt}
				tags={["Next.js", "React", "TypeScript", "Tailwind CSS"]}
				links={[
					{ label: dict.live, href: "https://jltravisano.dev" },
					{
						label: dict.code,
						href: "https://github.com/jltravisano/portfolio",
					},
				]}
			/>
			{/* The two small cards share the right column on a wide screen. */}
			<div className="grid gap-6">
				<ProjectCard title={dict.second.title} summary={dict.second.summary} />
				<ProjectCard title={dict.third.title} summary={dict.third.summary} />
			</div>
		</div>
	);
}
