import type { Metadata } from "next";
import Link from "next/link";
import { contact, siteUrl, splitFullName } from "../data";
import { SiteHeader } from "../site-header";
import { RoadmapDashboard } from "./roadmap-dashboard";
import "./roadmap.scss";

export const metadata: Metadata = {
  title: "AI Engineering Journey — Sanjay Singh Basera",
  description:
    "A detailed, interactive AI Engineering learning roadmap covering programming, computer science, data, machine learning, deep learning, LLMs, AI agents, and MLOps.",
  alternates: { canonical: `${siteUrl}/ai-engineering-journey/` },
  openGraph: {
    title: "AI Engineering Journey — Sanjay Singh Basera",
    description: "A detailed, interactive roadmap for my learning journey toward AI engineering.",
    type: "website",
    locale: "en_IN",
    siteName: "Sanjay Singh Basera",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Engineering Journey — Sanjay Singh Basera",
    description: "A detailed, interactive roadmap for my learning journey toward AI engineering.",
  },
};

export default function AiEngineeringJourneyPage() {
  const { firstNames, lastName } = splitFullName(contact.name);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <RoadmapDashboard />
      </main>

      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <Link className="site-footer__brand" href="/">
            {firstNames}
            {lastName ? <> <em>{lastName}</em></> : null}
            <span aria-hidden="true">↑</span>
          </Link>
          <span>AI ENGINEERING JOURNEY · 2026</span>
          <span>STILL BECOMING</span>
        </div>
      </footer>
    </>
  );
}
