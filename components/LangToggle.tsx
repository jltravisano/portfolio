"use client";

import { useState } from "react";

const languages = [
	{ code: "en", label: "EN" },
	{ code: "ja", label: "日本語" },
] as const;

// shortcut: visual + local state only; real EN/JA switching comes with i18n routing.
export default function LangToggle() {
	const [active, setActive] = useState<"en" | "ja">("en");

	return (
		<div
			role="group"
			aria-label="Language"
			className="flex h-11 items-center rounded-full border border-line p-[3px]"
		>
			{languages.map(({ code, label }) => (
				<button
					key={code}
					type="button"
					lang={code}
					aria-pressed={active === code}
					onClick={() => setActive(code)}
					className={`h-full rounded-full px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo ${
						active === code ? "bg-indigo text-on-indigo" : "text-ink hover:text-indigo"
					}`}
				>
					{label}
				</button>
			))}
		</div>
	);
}
