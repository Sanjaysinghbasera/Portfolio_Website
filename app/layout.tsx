import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DM_Sans, IBM_Plex_Mono, Playfair_Display } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.scss";
import { PortfolioMotion } from "./portfolio-motion";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: "Sanjay Singh Basera — Still Becoming",
  description: "The learning journey of Sanjay Singh Basera: a Computer Science student building a foundation in Python, data structures, algorithms, and front-end development.",
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title: "Sanjay Singh Basera — Still Becoming",
    description: "A human story, still in progress. Computer Science, Python, problem solving, and the next practical project.",
    type: "website",
    locale: "en_IN",
    siteName: "Sanjay Singh Basera",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjay Singh Basera — Still Becoming",
    description: "A human story, still in progress.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F0E7" },
    { media: "(prefers-color-scheme: dark)", color: "#16261D" },
  ],
  colorScheme: "light dark",
};

const themeInitScript = `(() => {
  try {
    const saved = localStorage.getItem("theme");
    const theme = saved === "dark" || saved === "light" ? saved : "light";
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    const color = theme === "dark" ? "#16261D" : "#F4F0E7";
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", color);
      meta.removeAttribute("media");
    });
  } catch {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${playfairDisplay.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <PortfolioMotion />
        {children}
      </body>
    </html>
  );
}
