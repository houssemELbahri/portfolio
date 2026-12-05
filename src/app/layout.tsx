import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Yellowtail } from "next/font/google";
import { Header } from "@/components/Header";
import { SITE } from "@/data/site";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const script = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
    url: SITE.url,
    type: "website",
  },
  twitter: { card: "summary", creator: "@el__Bahri" },
};

export const viewport: Viewport = {
  themeColor: "#F4F3EF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${script.variable}`}>
      <body id="top">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
