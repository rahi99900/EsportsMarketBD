import type { Metadata } from "next";
import { Space_Grotesk, Noto_Sans } from "next/font/google";
import "./globals.css";
import MobileNav from "@/components/shared/MobileNav";

const spaceGrotesk = Space_Grotesk({
    variable: "--font-space-grotesk",
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
});

const notoSans = Noto_Sans({
    variable: "--font-noto-sans",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
    title: "Esports Market BD - Bangladesh's Premier Esports Hub",
    description: "Connect. Compete. Conquer. The ultimate marketplace for professional players, teams, and coaches to build their legacy in Bangladesh.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body
                className={`${spaceGrotesk.variable} ${notoSans.variable} antialiased overflow-x-hidden pb-20 md:pb-0`}
            >
                {children}
                <MobileNav />
            </body>
        </html>
    );
}
