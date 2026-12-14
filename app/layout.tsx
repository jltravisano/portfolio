import type { Metadata } from "next";

import {
	IBM_Plex_Mono,
	IBM_Plex_Sans,
	IBM_Plex_Sans_JP,
	Noto_Serif_JP,
	Source_Serif_4,
	Zen_Antique,
} from "next/font/google";

import Header from "@/components/Header";
import "./globals.css";

const serif = Source_Serif_4({
	subsets: ["latin"],
	variable: "--font-serif-en",
	display: "swap",
});
const sans = IBM_Plex_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600"],
	variable: "--font-sans-en",
	display: "swap",
});
const mono = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["400", "500"],
	variable: "--font-mono-en",
	display: "swap",
});

const serifJa = Noto_Serif_JP({
	subsets: ["latin"],
	weight: ["500", "700"],
	variable: "--font-serif-ja",
	display: "swap",
	preload: false,
});
const sansJa = IBM_Plex_Sans_JP({
	subsets: ["latin"],
	weight: ["400", "500"],
	variable: "--font-sans-ja",
	display: "swap",
	preload: false,
});
const hanko = Zen_Antique({
	subsets: ["latin"],
	weight: "400",
	variable: "--font-hanko-ja",
	display: "swap",
	preload: false,
});

// Runs before the page paints: picks the saved theme, or the system setting, so there's no flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export const metadata: Metadata = {
	title: "Jennifer L. Travisano: Front-end Developer",
	description:
		"Portfolio of Jennifer L. Travisano, front-end developer in Tokyo.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			data-theme="light"
			suppressHydrationWarning
			className={`${serif.variable} ${sans.variable} ${mono.variable} ${serifJa.variable} ${sansJa.variable} ${hanko.variable} h-full antialiased`}
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body className="min-h-full flex flex-col">
				<Header />
				{children}
			</body>
		</html>
	);
}
