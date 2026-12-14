import type { Metadata } from "next";

import {
	IBM_Plex_Mono,
	IBM_Plex_Sans,
	IBM_Plex_Sans_JP,
	Noto_Serif_JP,
	Source_Serif_4,
} from "next/font/google";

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
			className={`${serif.variable} ${sans.variable} ${mono.variable} ${serifJa.variable} ${sansJa.variable} h-full antialiased`}
		>
			<body className="min-h-full flex flex-col">{children}</body>
		</html>
	);
}
