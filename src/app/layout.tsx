import type { Metadata, Viewport } from "next";
import { fontsVariables } from "@/styles/fonts";
import { cx } from "@/utils/cx";
import "@/styles/globals.css";
import { RouteProvider } from "@/context/route-provider";
import { ThemeProvider } from "@/context/theme-provider";

export const metadata: Metadata = {
	title: "Next.js Minimal",
};

export const viewport: Viewport = {
	colorScheme: "light",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={cx(fontsVariables, "scroll-smooth")}
			suppressHydrationWarning
			data-scroll-behavior="smooth"
		>
			<body className="bg-primary text-tertiary antialiased">
				<RouteProvider>
					<ThemeProvider>{children}</ThemeProvider>
				</RouteProvider>
			</body>
		</html>
	);
}
