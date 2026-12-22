import type { Dictionary } from "@/app/[lang]/dictionaries";

// What every button shares: a tap area 44px tall and a focus ring.
const button =
	"inline-flex min-h-11 items-center rounded-md border px-5 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo";
// The quieter look for GitHub and LinkedIn: an outline with no fill.
const secondary = `${button} border-ink text-ink hover:border-indigo hover:text-indigo`;

export default function Contact({ dict }: { dict: Dictionary["contact"] }) {
	return (
		<>
			<p className="mb-7 max-w-135 leading-[1.7] text-ink-muted [word-break:auto-phrase] md:text-lg md:leading-[1.65]">
				{dict.intro}
			</p>
			<div className="flex flex-wrap gap-3">
				<a
					href="mailto:jennifer@jltravisano.dev"
					className={`${button} border-indigo bg-indigo text-on-indigo hover:border-indigo-hover hover:bg-indigo-hover`}
				>
					{dict.email}
				</a>
				<a href="https://github.com/jltravisano" className={secondary}>
					GitHub
				</a>
				<a
					href="https://www.linkedin.com/in/jltravisano/"
					className={secondary}
				>
					LinkedIn
				</a>
				{/* "download" saves the file instead of opening it in the browser. */}
				<a
					href="/Jennifer-L-Travisano-Resume.pdf"
					download
					className={secondary}
				>
					{dict.resume}
				</a>
			</div>
		</>
	);
}
