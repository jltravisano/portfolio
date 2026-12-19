"use client";

import { Moon, Sun } from "lucide-react";
import type { MouseEvent } from "react";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

// Read the theme from <html data-theme>, and re-render whenever it changes.
function subscribe(onChange: () => void) {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["data-theme"],
	});
	return () => observer.disconnect();
}
const getTheme = (): Theme =>
	document.documentElement.dataset.theme === "dark" ? "dark" : "light";
// The server can't know the visitor's theme, so it renders "unknown" (null).
const getServerTheme = () => null;

export default function ThemeToggle() {
	const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
	const next: Theme = theme === "dark" ? "light" : "dark";

	function handleClick(event: MouseEvent<HTMLButtonElement>) {
		const apply = () => {
			document.documentElement.dataset.theme = next;
			localStorage.setItem("theme", next);
		};

		const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (typeof document.startViewTransition !== "function" || reduceMotion) {
			apply();
			return;
		}

		// Circle grows from the button's center (works for mouse and keyboard).
		const box = event.currentTarget.getBoundingClientRect();
		const x = box.left + box.width / 2;
		const y = box.top + box.height / 2;
		const radius = Math.hypot(
			Math.max(x, innerWidth - x),
			Math.max(y, innerHeight - y),
		);

		const transition = document.startViewTransition(apply);
		transition.ready
			.then(() => {
				document.documentElement.animate(
					{
						clipPath: [
							`circle(0px at ${x}px ${y}px)`,
							`circle(${radius}px at ${x}px ${y}px)`,
						],
					},
					{
						duration: 500,
						easing: "ease-out",
						pseudoElement: "::view-transition-new(root)",
					},
				);
			})
			// The browser skips the animation when the tab is hidden. The theme still changes, so there is nothing to handle.
			.catch(() => {});
	}

	return (
		<button
			type="button"
			onClick={handleClick}
			aria-label={theme ? `Switch to ${next} theme` : "Switch color theme"}
			className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink hover:text-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
		>
			{/* Both icons render; CSS shows the right one, so there's no flash before JS loads. */}
			<Moon size={18} aria-hidden="true" className="dark:hidden" />
			<Sun size={18} aria-hidden="true" className="hidden dark:block" />
		</button>
	);
}
