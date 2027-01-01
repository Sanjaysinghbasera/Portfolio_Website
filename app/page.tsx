import { Fragment } from "react";
import Link from "next/link";
import { contact, education, publicPath, splitFullName } from "./data";
import { SiteHeader } from "./site-header";

const ribbonItems = ["LEARN WITH INTENT", "BUILD WITH CARE", "STAY IN MOTION"];

function RibbonGroup() {
  const passes = [0, 1, 2, 3, 4];

  return (
    <div className="chapter-ribbon__group">
      {passes.map((pass) =>
        ribbonItems.map((item) => (
          <Fragment key={`${pass}-${item}`}>
            <span>{item}</span>
            <b aria-hidden="true">✳</b>
          </Fragment>
        )),
      )}
    </div>
  );
}

function SectionMarker({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-marker">
      <span>{number}</span>
      <span className="section-marker__line" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

function HeroBackdrop() {
  return (
    <svg
      className="hero__waves"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-wave-tl-1" x1="0" y1="0" x2="360" y2="260" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--wave-deep)" }} stopOpacity=".82" />
          <stop offset="1" style={{ stopColor: "var(--wave-mid)" }} stopOpacity=".24" />
        </linearGradient>
        <linearGradient id="hero-wave-tl-2" x1="0" y1="40" x2="540" y2="320" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--wave-mid)" }} stopOpacity=".5" />
          <stop offset="1" style={{ stopColor: "var(--wave-soft)" }} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hero-wave-br-1" x1="480" y1="820" x2="1440" y2="520" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--wave-soft)" }} stopOpacity=".65" />
          <stop offset=".55" style={{ stopColor: "var(--wave-mid)" }} stopOpacity=".48" />
          <stop offset="1" style={{ stopColor: "var(--wave-deep)" }} stopOpacity=".52" />
        </linearGradient>
        <linearGradient id="hero-wave-br-2" x1="760" y1="820" x2="1440" y2="490" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--wave-mid)" }} stopOpacity=".72" />
          <stop offset=".6" style={{ stopColor: "var(--wave-deep)" }} stopOpacity=".62" />
          <stop offset="1" style={{ stopColor: "var(--wave-deep)" }} stopOpacity=".85" />
        </linearGradient>
        <linearGradient id="hero-wave-br-3" x1="920" y1="820" x2="1440" y2="610" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: "var(--wave-highlight)" }} stopOpacity=".6" />
          <stop offset="1" style={{ stopColor: "var(--wave-mid)" }} stopOpacity=".36" />
        </linearGradient>
      </defs>
      {/* Top-left flowing silk curves */}
      <path d="M0 0h420C270 30 140 96 0 218V0Z" fill="url(#hero-wave-tl-2)" />
      <path d="M0 0h175C108 55 52 128 0 212V0Z" fill="url(#hero-wave-tl-1)" />
      <path d="M0 212C76 112 184 36 330 0" stroke="var(--wave-highlight)" strokeOpacity=".55" strokeWidth="1.2" />
      {/* Bottom and right rolling silk waves */}
      <path d="M40 820C280 715 510 660 760 666C975 671 1170 595 1440 492V820H40Z" fill="url(#hero-wave-br-1)" />
      <path d="M495 820C740 698 1005 636 1235 552C1315 523 1384 498 1440 486V820H495Z" fill="url(#hero-wave-br-2)" />
      <path d="M775 820C990 742 1218 708 1440 668V820H775Z" fill="url(#hero-wave-br-3)" />
      <path d="M40 820C280 715 510 660 760 666C975 671 1170 595 1440 492" stroke="var(--wave-highlight)" strokeOpacity=".6" strokeWidth="1.4" />
    </svg>
  );
}

function OrbitalArtwork() {
  return (
    <div className="orbital-art" aria-hidden="true" data-reveal>
      <svg className="orbital-art__svg" viewBox="0 0 520 520" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="orbital-ground-shadow" cx="0" cy="0" r="1" gradientTransform="translate(260 448) scale(130 14)" gradientUnits="userSpaceOnUse">
            <stop style={{ stopColor: "var(--orbital-shadow)" }} stopOpacity=".24" />
            <stop offset="1" style={{ stopColor: "var(--orbital-shadow)" }} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="260" cy="448" rx="130" ry="14" fill="url(#orbital-ground-shadow)" />
        {/* Outer fine orbital frame */}
        <circle cx="260" cy="252" r="168" style={{ stroke: "var(--orbital-rim)" }} strokeWidth="1.25" />
        {/* Rotating delicate wireframe meridians & latitudes */}
        <g className="orbital-art__grid">
          <ellipse cx="260" cy="252" rx="164" ry="86" transform="rotate(-32 260 252)" style={{ stroke: "var(--orbital-grid)" }} strokeWidth="1" />
          <ellipse cx="260" cy="252" rx="166" ry="72" transform="rotate(24 260 252)" style={{ stroke: "var(--orbital-grid)" }} strokeWidth="1" />
          <ellipse cx="260" cy="252" rx="108" ry="166" transform="rotate(-18 260 252)" style={{ stroke: "var(--orbital-grid)" }} strokeWidth="0.95" opacity=".82" />
          <ellipse cx="260" cy="252" rx="84" ry="165" transform="rotate(36 260 252)" style={{ stroke: "var(--orbital-grid)" }} strokeWidth="0.95" opacity=".75" />
          <ellipse cx="260" cy="252" rx="154" ry="52" transform="rotate(42 260 252)" style={{ stroke: "var(--orbital-grid)" }} strokeWidth="0.9" opacity=".68" />
          <ellipse cx="260" cy="252" rx="146" ry="62" transform="rotate(-54 260 252)" style={{ stroke: "var(--orbital-grid)" }} strokeWidth="0.9" opacity=".62" />
        </g>
        {/* Signature rose-pink sweeping orbital arcs */}
        <path d="M126 155C180 94 268 78 342 108" style={{ stroke: "var(--orbital-arc)" }} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M98 258C152 332 292 346 392 252" style={{ stroke: "var(--orbital-arc)" }} strokeWidth="2.8" strokeLinecap="round" />
        {/* Orbital node dots */}
        <circle cx="378" cy="148" r="8" style={{ fill: "var(--orbital-arc)" }} />
        <circle cx="145" cy="316" r="4.8" style={{ fill: "var(--orbital-dot)" }} />
      </svg>
    </div>
  );
}

function ChessKnightArtwork() {
  return (
    <div className="project-card__art" data-chess-stage data-reveal>
      <div className="project-card__chessboard" aria-hidden="true" />
      <div className="chess-piece__light" aria-hidden="true" />
      <div className="chess-piece__float">
        <div className="chess-piece__model" data-chess-model>
          <svg className="chess-piece__svg" viewBox="0 0 300 380" fill="none" role="img" aria-labelledby="chess-knight-title">
            <title id="chess-knight-title">A three-dimensional chess knight</title>
            <ellipse cx="151" cy="335" rx="83" ry="19" style={{ fill: "var(--knight-shadow)" }} />
            <path d="M78 306c8-8 32-14 72-14 40 0 64 6 72 14l-10 31c-13 9-36 14-62 14s-49-5-62-14l-10-31Z" style={{ fill: "var(--knight-base)", stroke: "var(--knight-edge)" }} strokeWidth="1.2" />
            <ellipse cx="150" cy="306" rx="72" ry="16" style={{ fill: "var(--knight-side)", stroke: "var(--accent)" }} strokeOpacity=".75" />
            <ellipse cx="150" cy="305" rx="59" ry="10" style={{ fill: "var(--knight-base)", stroke: "var(--knight-edge)" }} strokeOpacity=".5" />
            <path d="M96 292c12-14 16-31 10-47-4-10-14-21-28-32-18-14-21-34-7-51l27-31-7-29 36-62 22 39c24-9 49 0 62 20 13 20 10 42-3 59l30 19-28 17c-18 11-29 29-31 51l-3 47H96Z" transform="translate(9 8)" style={{ fill: "var(--knight-side)" }} />
            <path d="M96 292c12-14 16-31 10-47-4-10-14-21-28-32-18-14-21-34-7-51l27-31-7-29 36-62 22 39c24-9 49 0 62 20 13 20 10 42-3 59l30 19-28 17c-18 11-29 29-31 51l-3 47H96Z" style={{ fill: "var(--knight-shell)", stroke: "var(--knight-edge)" }} strokeWidth="1.6" />
            <path d="m109 130 28-49 14 31-18 30m12-69-1 31c20-8 37-4 49 8 10 10 14 23 12 37l24 14-20 12c-17 10-28 25-33 44" style={{ stroke: "var(--knight-detail)" }} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M171 130c13-10 28-10 40-2 8 5 13 13 15 23l16 11-18 9c-9 5-17 11-23 18" style={{ fill: "var(--accent)" }} fillOpacity=".24" />
            <circle cx="204" cy="122" r="4.4" style={{ fill: "var(--accent)" }} />
            <circle cx="204" cy="122" r="1.8" style={{ fill: "var(--knight-eye)" }} />
            <path d="M195 138c8 4 16 4 23 0" style={{ stroke: "var(--knight-detail)" }} strokeWidth="2" strokeLinecap="round" />
            <path d="M91 310c20 10 53 14 85 11m-86-3 4 12m111-13-4 12" style={{ stroke: "var(--knight-detail)" }} strokeWidth="2" strokeLinecap="round" opacity=".7" />
          </svg>
        </div>
      </div>
      <span className="project-card__art-label" aria-hidden="true">A move at a time <i>·</i> KNIGHT</span>
    </div>
  );
}

export default function HomePage() {
  const { firstNames, lastName } = splitFullName(contact.name);
  const nameParts = contact.name.trim().split(/\s+/);
  const givenName = nameParts[0] ?? contact.name;
  const familyName = nameParts.slice(1).join(" ");

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <HeroBackdrop />
          <div className="hero__inner page-width">
            <div className="hero__copy">
              <p className="eyebrow">A human story, still in progress</p>
              <h1 id="hero-title" className="hero__name">
                <span className="hero__name-given">{givenName}</span>
                {familyName ? <em className="hero__name-family">{familyName}</em> : null}
              </h1>
              <p className="hero__tagline">
                <span className="hero__tagline-rule" aria-hidden="true" />
                Still <em>becoming.</em>
              </p>
              <p className="hero__summary">
                A Computer Science student learning to turn problems into practical software—grounded in Python, data structures, and an expanding front-end practice.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#story">Follow the journey <span aria-hidden="true">↓</span></a>
                <a className="button button--secondary" href={publicPath(contact.resume)} target="_blank" rel="noreferrer">Read my CV <span aria-hidden="true">↗</span></a>
              </div>
            </div>

            <OrbitalArtwork />

            <p className="hero__quote">“Small steps, built daily, become the craft.”</p>
          </div>
        </section>

        <div className="chapter-ribbon" aria-hidden="true">
          <div className="chapter-ribbon__track">
            <RibbonGroup />
            <RibbonGroup />
          </div>
        </div>

        <section className="story section-space" id="story" aria-labelledby="story-title">
          <div className="page-width">
            <SectionMarker number="01" label="THE PERSON" />
            <div className="story__grid">
              <h2 id="story-title" data-reveal>Curiosity is a<br /><em>good starting point.</em></h2>
              <div className="story__body" data-reveal>
                <p className="story__lead">I’m Sanjay—a Computer Science student who enjoys solving programming problems, learning new technologies, and understanding how software comes together.</p>
                <p>Right now, my focus is on strong fundamentals and steady practice: Python, data structures and algorithms, and growing my front-end skills. I work in a Linux-based environment and use GitHub as part of my development workflow.</p>
                <p>This portfolio is a record of that process: what I know today, what I’m learning next, and the practical work I’m building toward.</p>
                <a className="text-link" href="#roadmap">What I’m working on <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="story__footnote" data-reveal>
              <span className="mono-label">A NOTE ON PROGRESS</span>
              <p>Still learning is not a footnote. It’s the story.</p>
              <span className="story__asterisk" aria-hidden="true">✳</span>
            </div>
          </div>
        </section>

        <section className="roadmap section-space" id="roadmap" aria-labelledby="roadmap-title">
          <div className="page-width">
            <SectionMarker number="03" label="THE ROADMAP" />
            <div className="roadmap-preview">
              <div className="roadmap-preview__copy" data-reveal>
                <p className="eyebrow eyebrow--muted">A direction to grow into</p>
                <h2 id="roadmap-title">AI Engineering<br /><em>Journey.</em></h2>
                <p>Explore the learning path I’m following, from programming and computer science foundations through data, machine learning, deep learning, LLMs, AI agents, and deployment.</p>
                <Link className="button button--primary" href="/ai-engineering-journey/">
                  Explore roadmap <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="roadmap-preview__path" aria-label="Roadmap focus areas" data-reveal>
                <div className="roadmap-preview__path-heading">
                  <span>THE LEARNING ARC</span>
                  <span>04 STAGES</span>
                </div>
                <ol>
                  <li><span>01</span><b>Programming & computer science</b></li>
                  <li><span>02</span><b>Data & machine learning</b></li>
                  <li><span>03</span><b>Deep learning & generative AI</b></li>
                  <li><span>04</span><b>AI systems & deployment</b></li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="learning section-space" id="learning" aria-labelledby="learning-title">
          <div className="page-width">
            <SectionMarker number="04" label="EDUCATION" />
            <div className="learning__heading">
              <div>
                <p className="eyebrow eyebrow--muted">A foundation, in progress</p>
                <h2 id="learning-title" data-reveal>Every chapter<br /><em>adds a layer.</em></h2>
              </div>
              <p data-reveal>My formal education is the framework; consistent practice is how I keep filling it in.</p>
            </div>

            <div className="education-list">
              {education.map((entry, index) => (
                <article className="education-row" key={entry.period} data-reveal>
                  <span className="education-row__index">0{index + 1}</span>
                  <div className="education-row__period">{entry.period}</div>
                  <div className="education-row__detail">
                    <span className="mono-label">{entry.level}</span>
                    <h3>{entry.title}</h3>
                    <p>{entry.institution}{entry.location ? ` · ${entry.location}` : ""}</p>
                  </div>
                  <strong className="education-row__result">{entry.result}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-space" id="projects" aria-labelledby="projects-title">
          <div className="page-width projects__inner">
            <SectionMarker number="05" label="PROJECTS" />
            <div className="projects__intro">
              <div>
                <p className="eyebrow eyebrow--muted">Learning by building</p>
                <h2 id="projects-title" data-reveal>Make ideas<br /><em>real.</em></h2>
              </div>
              <p data-reveal>Projects give me a place to put what I’m learning into practice. Here’s the personal portfolio I built to share my journey.</p>
            </div>
            <article className="project-card" aria-labelledby="portfolio-project-title">
              <div className="project-card__content" data-reveal>
                <span className="mono-label">01 / PERSONAL PROJECT</span>
                <h3 id="portfolio-project-title">Personal portfolio</h3>
                <p>A responsive website for my education, learning progress, and the places where I share my work. Published with GitHub Pages.</p>
                <div className="project-card__stack" aria-label="Technologies used">
                  <span>Next.js</span><span>TypeScript</span><span>SCSS</span><span>GitHub Pages</span>
                </div>
                <a className="text-link project-card__source" href="https://github.com/Sanjaysinghbasera/Portfolio_Website" target="_blank" rel="noreferrer">View source code <span aria-hidden="true">↗</span></a>
              </div>
              <ChessKnightArtwork />
            </article>
          </div>
        </section>

        <section className="contact section-space" id="contact" aria-labelledby="contact-title">
          <div className="page-width">
            <SectionMarker number="06" label="LEARNING & SOCIALS" />
            <div className="contact__main">
              <div className="contact__intro" data-reveal>
                <p className="eyebrow eyebrow--muted">Email, LinkedIn & social profiles</p>
                <h2 id="contact-title">Let’s start<br /><em>with a hello.</em></h2>
                <p className="contact__copy">Reach me by email or connect on LinkedIn. Follow what I’m learning and building through my profiles.</p>
              </div>
              <div className="contact__channels" data-reveal>
                <a className="contact-channel" href={`mailto:${contact.email}`}>
                  <span className="contact-channel__number">01</span>
                  <span className="contact-channel__body"><span className="mono-label">EMAIL</span><strong>{contact.email}</strong><span className="contact-channel__note">Send me a message</span></span>
                  <span className="contact-channel__arrow" aria-hidden="true">↗</span>
                </a>
                <a className="contact-channel" href={contact.linkedin} target="_blank" rel="noreferrer">
                  <span className="contact-channel__number">02</span>
                  <span className="contact-channel__body"><span className="mono-label">LINKEDIN</span><strong>itzsanjaybasera</strong><span className="contact-channel__note">Professional profile & conversations</span></span>
                  <span className="contact-channel__arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="contact__socials" data-reveal>
              <span className="mono-label">LEARNING & SOCIAL PROFILES</span>
              <div className="contact__social-list">
                <a href={contact.github} target="_blank" rel="noreferrer">GitHub <span>@Sanjaysinghbasera</span><b aria-hidden="true">↗</b></a>
                <a href={contact.leetcode} target="_blank" rel="noreferrer">LeetCode <span>Problem-solving profile</span><b aria-hidden="true">↗</b></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner page-width">
          <a className="site-footer__brand" href="#top" aria-label={`${contact.name}, back to top`}>
            {firstNames}
            {lastName ? (
              <>
                {" "}
                <em>{lastName}</em>
              </>
            ) : null}{" "}
            <span aria-hidden="true">↑</span>
          </a>
          <span>Learning. Building. Becoming.</span>
          <span>© {new Date().getFullYear()} · Khatima, India</span>
        </div>
      </footer>
    </>
  );
}
