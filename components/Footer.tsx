import Hanko from "./Hanko";

// Each link is 44px tall, so it is easy to tap on a phone.
const link =
	"inline-flex min-h-11 items-center underline-offset-4 hover:text-indigo hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo";

// The same on every page and in both languages, so it needs no dictionary text.
export default function Footer() {
	return (
		<footer className="mt-auto flex flex-wrap items-center justify-between gap-x-6 bg-paper-alt px-5 py-4 text-sm text-ink-muted md:px-20">
			<p className="flex items-center gap-3">
				{/* Decoration only here. The name is in the text next to it. */}
				<span aria-hidden="true">
					<Hanko />
				</span>
				© 2026 Jennifer L. Travisano
			</p>
			<div className="flex flex-wrap gap-x-5">
				<a href="mailto:jennifer@jltravisano.dev" className={link}>
					jennifer@jltravisano.dev
				</a>
				<a href="https://github.com/jltravisano" className={link}>
					GitHub
				</a>
				<a href="https://www.linkedin.com/in/jltravisano/" className={link}>
					LinkedIn
				</a>
			</div>
		</footer>
	);
}
