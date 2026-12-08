import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "./globals.scss";
import { PortfolioMotion } from "./portfolio-motion";
import { publicPath } from "./data";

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
    images: [{ url: publicPath("/opengraph-image"), width: 1200, height: 630, alt: "Sanjay Singh Basera — Still Becoming" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjay Singh Basera — Still Becoming",
    description: "A human story, still in progress.",
    images: [publicPath("/opengraph-image")],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090a10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PortfolioMotion />
        {children}
      </body>
    </html>
  );
}
