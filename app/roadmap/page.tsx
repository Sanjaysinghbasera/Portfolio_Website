import type { Metadata } from "next";
import Link from "next/link";
import { contact, siteUrl, splitFullName } from "../data";
import { SiteHeader } from "../site-header";
import { RoadmapOverview } from "./roadmap-overview";

export const metadata: Metadata = {
  title: "AI Engineering Roadmap — Sanjay Singh Basera",
  description:
    "A live overview of Sanjay Singh Basera's AI Engineering learning roadmap, progress, and core learning phases.",
  alternates: { canonical: `${siteUrl}/roadmap/` },
  openGraph: {
    title: "AI Engineering Roadmap — Sanjay Singh Basera",
    description: "A dashboard view of my AI Engineering learning roadmap and progress.",
    type: "website",
    locale: "en_IN",
    siteName: "Sanjay Singh Basera",
  },
};

export default function RoadmapPage() {
  const { firstNames, lastName } = splitFullName(contact.name);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <RoadmapOverview />
      </main>
      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <Link className="site-footer__brand" href="/">
            {firstNames}{lastName ? <> <em>{lastName}</em></> : null}
            <span aria-hidden="true">↑</span>
          </Link>
          <span>AI ENGINEERING ROADMAP · 2026</span>
          <span>STILL BECOMING</span>
        </div>
      </footer>
    </>
  );
}
