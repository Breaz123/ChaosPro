import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Chaospro",
	description: "Chaospro — Nederlandstalige community en kennisbank voor ADHD/ADD en neurodiversiteit.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="nl">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<Theme appearance="light" accentColor="violet">
					<header className="border-b border-zinc-200 bg-white">
						<div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
							<Link href="/" className="font-semibold text-zinc-900">Chaospro</Link>
							<nav className="flex gap-6 text-sm text-zinc-600">
								<Link href="/kennisbank">Kennisbank</Link>
								<Link href="/forum">Forum</Link>
								<Link href="/inloggen">Inloggen</Link>
							</nav>
						</div>
					</header>
					{children}
					<footer className="border-t border-zinc-200 bg-white">
						<div className="mx-auto max-w-5xl px-6 py-6 text-sm text-zinc-500">
							© {new Date().getFullYear()} Chaospro
						</div>
					</footer>
				</Theme>
			</body>
		</html>
	);
}
