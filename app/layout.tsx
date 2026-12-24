import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "./globals.scss";
import { PortfolioMotion } from "./portfolio-motion";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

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
    { media: "(prefers-color-scheme: dark)", color: "#0A0B10" },
    { media: "(prefers-color-scheme: light)", color: "#FAF8F5" },
  ],
  colorScheme: "dark light",
};

const themeInitScript = `(() => {
  try {
    const saved = localStorage.getItem("theme");
    const systemLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    const theme = saved === "light" || saved === "dark" ? saved : (systemLight ? "light" : "dark");
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    const color = theme === "light" ? "#FAF8F5" : "#0A0B10";
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", color);
      meta.removeAttribute("media");
    });
  } catch {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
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
