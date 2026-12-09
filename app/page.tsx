import { contact, education, publicPath, skillGroups } from "./data";
import { SiteHeader } from "./site-header";

function SectionMarker({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-marker">
      <span>{number}</span>
      <span className="section-marker__line" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

function OrbitalArtwork() {
  return (
    <div className="orbital-art" aria-hidden="true" data-reveal>
      <span className="orbital-art__halo" />
      <svg className="orbital-art__svg" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="orbital-surface" cx="0" cy="0" r="1" gradientTransform="matrix(216 236 -226 207 202 158)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D7D8E3" stopOpacity=".9" />
            <stop offset=".2" stopColor="#7783AA" stopOpacity=".73" />
            <stop offset=".52" stopColor="#282D4B" stopOpacity=".92" />
            <stop offset=".79" stopColor="#111522" />
            <stop offset="1" stopColor="#080A11" />
          </radialGradient>
          <linearGradient id="orbital-edge" x1="160" y1="97" x2="458" y2="476" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F4F3F7" stopOpacity=".85" />
            <stop offset=".45" stopColor="#6B7CAC" stopOpacity=".08" />
            <stop offset=".75" stopColor="#D47C79" stopOpacity=".7" />
            <stop offset="1" stopColor="#E4A69C" stopOpacity=".08" />
          </linearGradient>
          <linearGradient id="orbital-ribbon" x1="111" y1="341" x2="474" y2="214" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C95E66" stopOpacity=".05" />
            <stop offset=".48" stopColor="#EAA3A0" stopOpacity=".85" />
            <stop offset="1" stopColor="#9DB7F4" stopOpacity=".05" />
          </linearGradient>
          <filter id="orbital-shadow" x="61" y="59" width="485" height="493" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="23" />
          </filter>
        </defs>
        <circle cx="308" cy="305" r="193" fill="#576897" fillOpacity=".22" filter="url(#orbital-shadow)" />
        <ellipse cx="302" cy="302" rx="185" ry="188" fill="url(#orbital-surface)" />
        <ellipse cx="302" cy="302" rx="184" ry="187" stroke="url(#orbital-edge)" strokeOpacity=".72" />
        <g className="orbital-art__grid">
          <ellipse cx="302" cy="302" rx="75" ry="187" stroke="#CAD2E6" strokeOpacity=".29" />
          <ellipse cx="302" cy="302" rx="132" ry="187" stroke="#CAD2E6" strokeOpacity=".2" />
          <ellipse cx="302" cy="302" rx="185" ry="67" stroke="#CAD2E6" strokeOpacity=".23" />
          <ellipse cx="302" cy="302" rx="185" ry="126" stroke="#CAD2E6" strokeOpacity=".16" />
          <path d="M119 302h366M302 115v374" stroke="#CAD2E6" strokeOpacity=".1" />
        </g>
        <path d="M118 332c61 53 108 77 178 74 61-2 106-37 183-89" stroke="url(#orbital-ribbon)" strokeWidth="2" />
        <path d="M153 179c69-52 157-67 222-35" stroke="#F3F2FA" strokeOpacity=".42" strokeWidth="1.2" />
        <circle cx="440" cy="190" r="3" fill="#EBA4A1" />
        <circle cx="154" cy="403" r="2.5" fill="#AFC1F5" />
      </svg>
      <span className="orbital-art__caption">A system in motion <i>·</i> 01</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section className="hero page-width" id="top" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow"><span className="eyebrow__dot" /> A human story, still in progress</p>
            <p className="hero__name">{contact.name}</p>
            <h1 id="hero-title">Still<br /><em>becoming.</em></h1>
            <p className="hero__summary">
              A Computer Science student learning to turn problems into practical software—grounded in Python, data structures, and an expanding front-end practice.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="#story">Follow the journey <span aria-hidden="true">↓</span></a>
              <a className="text-link" href={publicPath(contact.resume)} target="_blank" rel="noreferrer">Read my CV <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <OrbitalArtwork />

          <div className="hero__coordinates" aria-label={contact.location}>
            <span>KHATIMA</span><span>UTTARAKHAND</span><i />
          </div>

          <div className="hero__base">
            <span>CS UNDERGRADUATE <i>·</i> 2024—PRESENT</span>
            <a href="#story">Scroll to explore <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <div className="chapter-ribbon" aria-hidden="true">
          <div className="chapter-ribbon__track">
            <span>LEARN WITH INTENT</span><b>✳</b><span>BUILD WITH CARE</span><b>✳</b><span>STAY IN MOTION</span><b>✳</b><span>LEARN WITH INTENT</span><b>✳</b><span>BUILD WITH CARE</span><b>✳</b>
          </div>
        </div>

        <section className="story section-space page-width" id="story" aria-labelledby="story-title">
          <SectionMarker number="01" label="THE PERSON" />
          <div className="story__grid">
            <h2 id="story-title" data-reveal>Curiosity is a<br /><em>good starting point.</em></h2>
            <div className="story__body" data-reveal>
              <p className="story__lead">I’m Sanjay—a Computer Science student who enjoys solving programming problems, learning new technologies, and understanding how software comes together.</p>
              <p>Right now, my focus is on strong fundamentals and steady practice: Python, data structures and algorithms, and growing my front-end skills. I work in a Linux-based environment and use GitHub as part of my development workflow.</p>
              <p>This portfolio is a record of that process: what I know today, what I’m learning next, and the practical work I’m building toward.</p>
              <a className="text-link" href="#practice">What I’m working on <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="story__footnote" data-reveal>
            <span className="mono-label">A NOTE ON PROGRESS</span>
            <p>Still learning is not a footnote. It’s the story.</p>
            <span className="story__asterisk" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="practice section-space" id="practice" aria-labelledby="practice-title">
          <div className="page-width">
            <SectionMarker number="02" label="THE PRACTICE" />
            <div className="practice__intro">
              <div>
                <p className="eyebrow eyebrow--muted">Learning by doing</p>
                <h2 id="practice-title" data-reveal>Build the<br /><em>next proof.</em></h2>
              </div>
              <p className="practice__statement" data-reveal>I learn by building useful work. This portfolio is my first project—an evolving place to share my skills, progress, and future work.</p>
            </div>

            <div className="practice-path" aria-label="Current learning path">
              <article className="practice-step" data-reveal>
                <span className="practice-step__number">01 / FOUNDATION</span>
                <span className="practice-step__mark">{`{ }`}</span>
                <h3>Understand the<br />building blocks.</h3>
                <p>Python, data structures and algorithms.</p>
                <span className="practice-step__state"><i /> Current foundation</span>
              </article>
              <article className="practice-step" data-reveal>
                <span className="practice-step__number">02 / EXPLORATION</span>
                <span className="practice-step__mark practice-step__mark--lines"><i /><i /><i /></span>
                <h3>Shape the<br />interface.</h3>
                <p>Developing front-end skills through continued learning.</p>
                <span className="practice-step__state"><i /> In development</span>
              </article>
              <article className="practice-step practice-step--future" data-reveal>
                <span className="practice-step__number">03 / APPLICATION</span>
                <span className="practice-step__mark practice-step__mark--arrow">↗</span>
                <h3>Make it<br />useful.</h3>
                <p>Building practical project experience for the next step.</p>
                <span className="practice-step__state"><i /> Next horizon</span>
              </article>
            </div>

            <div className="skill-area">
              <div className="skill-area__heading" data-reveal>
                <span className="mono-label">CURRENT TOOLKIT</span>
                <span className="skill-area__note">Skills in progress are marked clearly.</span>
              </div>
              <div className="skill-list">
                {skillGroups.map((group) => (
                  <article className="skill-row" key={group.number} data-reveal>
                    <span className="skill-row__number">{group.number}</span>
                    <h3>{group.title}</h3>
                    <div className="skill-row__items">
                      {group.items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}
                    </div>
                    <p>{group.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="learning section-space page-width" id="learning" aria-labelledby="learning-title">
          <SectionMarker number="00" label="THE LEARNING" />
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
        </section>

        <section className="projects section-space" id="projects" aria-labelledby="projects-title">
          <div className="page-width projects__inner">
            <SectionMarker number="04" label="PROJECTS" />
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
              <div className="project-card__art" data-chess-stage data-reveal>
                <div className="project-card__chessboard" aria-hidden="true" />
                <div className="chess-piece__light" aria-hidden="true" />
                <div className="chess-piece__float">
                  <div className="chess-piece__model" data-chess-model role="img" aria-label="Three-dimensional chess knight">♞</div>
                </div>
                <span className="project-card__art-label" aria-hidden="true">A move at a time <i>·</i> KNIGHT</span>
              </div>
            </article>
          </div>
        </section>
        <section className="contact section-space page-width" id="contact" aria-labelledby="contact-title">
          <SectionMarker number="05" label="LEARNING & SOCIALS" />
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
                <span className="contact-channel__body"><span className="mono-label">LINKEDIN</span><strong>Connect with me</strong><span className="contact-channel__note">Professional profile & conversations</span></span>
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
        </section>
      </main>

      <footer className="site-footer page-width">
        <a href="#top">{contact.name} <span>↑</span></a>
        <span>Learning. Building. Becoming.</span>
        <span>© {new Date().getFullYear()} · Khatima, India</span>
      </footer>
    </>
  );
}
