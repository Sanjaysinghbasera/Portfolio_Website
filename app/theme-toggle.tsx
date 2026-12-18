"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
  };
};

const WIPE_POINTS = 144;

function buildInkPolygon(cx: number, cy: number, radius: number): { polygon: string; minFactor: number } {
  const coords: string[] = [];
  let minFactor = Infinity;

  for (let i = 0; i < WIPE_POINTS; i += 1) {
    const angle = (i / WIPE_POINTS) * Math.PI * 2;
    const wave =
      0.16 * Math.sin(5 * angle + 0.4) +
      0.12 * Math.cos(9 * angle - 1.1) +
      0.09 * Math.sin(14 * angle + 2.0);
    const splash = 0.26 * Math.pow((Math.sin(7 * angle + 0.9) + 1) / 2, 3);
    const factor = 0.72 + wave + splash;
    if (factor < minFactor) minFactor = factor;

    const r = radius * factor;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    coords.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
  }

  return { polygon: `polygon(${coords.join(", ")})`, minFactor };
}

function SunIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a8.6 8.6 0 1 0 11.2 11.2Z" />
    </svg>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const current: Theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const current: Theme = root.dataset.theme === "light" ? "light" : "dark";
    const next: Theme = current === "dark" ? "light" : "dark";
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTheme = () => {
      root.dataset.theme = next;
      root.style.colorScheme = next;
      setTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
    };

    const doc = document as ViewTransitionDocument;
    if (prefersReduced || typeof doc.startViewTransition !== "function") {
      applyTheme();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const startShape = buildInkPolygon(x, y, 0);
    const midShape = buildInkPolygon(x, y, endRadius * 0.92);
    const endShape = buildInkPolygon(x, y, (endRadius / startShape.minFactor) * 1.06);

    const transition = doc.startViewTransition(() => {
      flushSync(applyTheme);
    });

    transition.ready
      .then(() => {
        root.animate(
          [
            { clipPath: startShape.polygon, offset: 0 },
            { clipPath: midShape.polygon, offset: 0.68 },
            { clipPath: endShape.polygon, offset: 1 },
          ],
          {
            duration: 720,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      className="theme-switch"
      onClick={handleToggle}
      aria-label="Toggle light and dark theme"
    >
      <span className="theme-switch__thumb" aria-hidden="true">
        <span className="theme-switch__icon theme-switch__icon--sun">
          <SunIcon />
        </span>
        <span className="theme-switch__icon theme-switch__icon--moon">
          <MoonIcon />
        </span>
      </span>
    </button>
  );
}
