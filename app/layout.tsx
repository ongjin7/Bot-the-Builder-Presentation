import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Caveat, IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";

// The same typefaces as the BOT the Builder app and report.
const barlow = Barlow_Condensed({ variable: "--font-barlow", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500", "600"] });
const plexSans = IBM_Plex_Sans({ variable: "--font-plex-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["500", "700"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], style: ["italic"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "BOT the Builder — How we built BOT",
  description: "MGMT6114 Creative Idea Generation with AI · Group 5 · Singapore Management University",
};

export const viewport: Viewport = { themeColor: "#1c1d24" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${barlow.variable} ${plexMono.variable} ${plexSans.variable} ${caveat.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}
