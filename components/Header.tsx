import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";
import Hanko from "./Hanko";
import LangToggle from "./LangToggle";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

const focusRing =
	"rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo";

export default function Header({
	lang,
	dict,
}: {
	lang: Locale;
	dict: Dictionary;
}) {
	const links = [
		{ href: "#about", label: dict.nav.about },
		{ href: "#projects", label: dict.nav.projects },
		{ href: "#skills", label: dict.nav.skills },
		{ href: "#contact", label: dict.nav.contact },
	];

	return (
		<header className="sticky top-0 z-40 flex items-center gap-4 border-b border-line bg-paper px-5 py-3 md:px-20 md:py-5">
			<a href="#top" className={`flex items-center gap-2.5 ${focusRing}`}>
				<Hanko />
				<span className="hidden font-serif text-xl font-semibold text-ink md:inline">
					Jennifer L. Travisano
				</span>
			</a>

			<nav aria-label="Main" className="ml-auto hidden lg:block">
				<ul className="flex gap-6">
					{links.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								className={`text-[15px] font-medium text-ink hover:text-indigo ${focusRing}`}
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</nav>

			<div className="ml-auto flex items-center gap-2 lg:ml-0">
				<LangToggle lang={lang} />
				<ThemeToggle />
				<MobileMenu links={links} labels={dict.menu} />
			</div>
		</header>
	);
}
