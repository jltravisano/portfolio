"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

type Link = { href: string; label: string };

export default function MobileMenu({
	links,
	labels,
}: {
	links: Link[];
	labels: { open: string; close: string };
}) {
	const [open, setOpen] = useState(false);

	// Escape closes the panel while it's open.
	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<div className="lg:hidden">
			<button
				type="button"
				aria-expanded={open}
				aria-controls="mobile-menu"
				aria-label={open ? labels.close : labels.open}
				onClick={() => setOpen(!open)}
				className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
			>
				{open ? (
					<X size={18} aria-hidden="true" />
				) : (
					<Menu size={18} aria-hidden="true" />
				)}
			</button>

			<nav
				id="mobile-menu"
				aria-label="Main"
				hidden={!open}
				className="absolute inset-x-0 top-full border-b border-line bg-paper px-5 py-4 md:px-20"
			>
				<ul className="flex flex-col gap-1">
					{links.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								onClick={() => setOpen(false)}
								className="block rounded-sm py-3 text-base font-medium text-ink hover:text-indigo focus-visible:outline-2 focus-visible:outline-indigo"
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</nav>
		</div>
	);
}
