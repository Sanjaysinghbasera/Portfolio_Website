import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "../data";
import { SiteHeader } from "../site-header";
import { RoadmapDashboard } from "./roadmap-dashboard";
import "./roadmap.scss";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

export const metadata: Metadata = {
  title: "AI Engineering Journey — Sanjay Singh Basera",
  description:
    "Interactive 12-phase AI Engineering Roadmap tracking Sanjay Singh Basera's progression from programming fundamentals to ML, Deep Learning, LLMs, RAG, AI Agents, and MLOps.",
  alternates: { canonical: `${siteUrl}/ai-engineering-journey/` },
  openGraph: {
    title: "AI Engineering Journey — Sanjay Singh Basera",
    description:
      "Complete AI Engineering curriculum with live Firestore-synchronized progress: Beginner → Intermediate → Advanced → Expert.",
    type: "website",
    locale: "en_IN",
    siteName: "Sanjay Singh Basera",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Engineering Journey — Sanjay Singh Basera",
    description: "My journey from programming fundamentals to advanced AI engineering.",
  },
};

export default function AiEngineeringJourneyPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <RoadmapDashboard />
      </main>

      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <Link href="/">
            {contact.name} <span aria-hidden="true">↑</span>
          </Link>
          <span>AI ENGINEERING JOURNEY · 2026</span>
          <span>STILL BECOMING</span>
        </div>
      </footer>
    </>
  );
}
