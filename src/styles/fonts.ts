import { Geist, Geist_Mono, Merriweather } from "next/font/google";

const body = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
	display: "swap",
});

const display = Merriweather({
	variable: "--font-merriweather",
	subsets: ["latin"],
	display: "swap",
});

const mono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
	display: "swap",
});

export const fontsVariables = [body.variable, display.variable, mono.variable];
