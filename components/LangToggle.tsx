import type { Locale } from "@/app/[lang]/dictionaries";

const languages = [
	{ code: "en", label: "EN" },
	{ code: "ja", label: "日本語" },
] as const;

export default function LangToggle({ lang }: { lang: Locale }) {
	return (
		<nav
			aria-label="Language"
			className="flex h-11 items-center rounded-full border border-line p-[3px]"
		>
			{languages.map(({ code, label }) => (
				<a
					key={code}
					href={`/${code}`}
					hrefLang={code}
					lang={code}
					aria-current={lang === code ? "page" : undefined}
					className={`flex h-full items-center rounded-full px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo ${
						lang === code
							? "bg-indigo text-on-indigo"
							: "text-ink hover:text-indigo"
					}`}
				>
					{label}
				</a>
			))}
		</nav>
	);
}
