"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";

type ViewTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransition;
};

const STORAGE_KEY = "theme";
const TRANSITION_DURATION_MS = 940;
const SPLASH_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const SPLASH_POINTS = 144;
const THEME_META: Record<Theme, { color: string; accent: string; label: string }> = {
  dark: { color: "#0F1B3D", accent: "#FF3D8B", label: "Navy" },
  light: { color: "#F3EEE3", accent: "#D9541E", label: "Cream" },
};

function getStoredTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function syncThemeMeta(theme: Theme) {
  const color = THEME_META[theme].color;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", color);
    meta.removeAttribute("media");
  });
}

function inkFactor(angle: number, phase: number): number {
  const lobe =
    0.15 * Math.sin(4 * angle + phase) +
    0.12 * Math.cos(6 * angle - phase * 0.7 + 0.8) +
    0.085 * Math.sin(9 * angle + phase * 1.15 - 0.5) +
    0.05 * Math.cos(13 * angle - 1.4);
  const fingerA = 0.22 * Math.pow((Math.sin(5 * angle + 0.65 + phase) + 1) / 2, 2.6);
  const fingerB = 0.14 * Math.pow((Math.cos(8 * angle - 1.15 - phase * 0.5) + 1) / 2, 3.2);
  return 0.76 + lobe + fingerA + fingerB;
}

function rimFactor(angle: number, phase: number): number {
  const wave =
    0.11 * Math.pow((Math.sin(5 * angle + 0.65 + phase) + 1) / 2, 2.1) +
    0.09 * Math.pow((Math.cos(7 * angle - 0.4 + phase * 0.6) + 1) / 2, 2.8) +
    0.06 * Math.sin(11 * angle + 1.3);
  return Math.max(0.11, 0.14 + wave);
}

function buildPolygon(cx: number, cy: number, radius: number, phase: number): { polygon: string; minFactor: number } {
  const coords: string[] = [];
  let minFactor = Infinity;

  for (let i = 0; i < SPLASH_POINTS; i += 1) {
    const angle = (i / SPLASH_POINTS) * Math.PI * 2;
    const factor = inkFactor(angle, phase);
    if (factor < minFactor) minFactor = factor;
    const r = radius * factor;
    coords.push(`${(cx + Math.cos(angle) * r).toFixed(1)}px ${(cy + Math.sin(angle) * r).toFixed(1)}px`);
  }

  return { polygon: `polygon(${coords.join(", ")})`, minFactor };
}

function buildSvgSubpath(cx: number, cy: number, radius: number, phase: number, extraRim = false): string {
  const pts: Array<[number, number]> = [];
  const count = 96;

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const base = inkFactor(angle, phase);
    const factor = extraRim ? base + rimFactor(angle, phase) : base * 0.96;
    const r = radius * factor;
    pts.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]);
  }

  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < count; i += 1) {
    const curr = pts[i];
    const next = pts[(i + 1) % count];
    const mx = ((curr[0] + next[0]) / 2).toFixed(1);
    const my = ((curr[1] + next[1]) / 2).toFixed(1);
    d += ` Q ${curr[0].toFixed(1)} ${curr[1].toFixed(1)} ${mx} ${my}`;
  }
  return `${d} Z`;
}

function buildDropletsMarkup(cx: number, cy: number, baseRadius: number, phase: number, accent: string): string {
  const count = 18;
  const shapes: string[] = [];

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + 0.14 * Math.sin(i * 2.7 + phase);
    const base = inkFactor(angle, phase) + rimFactor(angle, phase);
    const dist = baseRadius * (base + 0.08 + ((i * 37) % 100) / 360);
    const dx = cx + Math.cos(angle) * dist;
    const dy = cy + Math.sin(angle) * dist;
    const rx = Math.max(4, baseRadius * (0.022 + ((i * 19) % 10) * 0.0042));
    const ry = rx * (0.68 + ((i * 13) % 5) * 0.14);
    const deg = (angle * 180) / Math.PI;
    shapes.push(
      `<ellipse cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${deg.toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)})" fill="${accent}" />`,
    );
  }

  return shapes.join("");
}

function createSplashOverlay(
  cx: number,
  cy: number,
  vw: number,
  vh: number,
  baseRadius: number,
  phase: number,
  accent: string,
  hollow: boolean,
  forViewTransition: boolean,
): HTMLDivElement {
  const el = document.createElement("div");
  el.className = "theme-splash-overlay";
  el.setAttribute("aria-hidden", "true");
  if (forViewTransition) {
    el.style.viewTransitionName = "theme-splash-wave";
  }

  const outerPath = buildSvgSubpath(cx, cy, baseRadius, phase, true);
  const pathData = hollow ? `${outerPath} ${buildSvgSubpath(cx, cy, baseRadius, phase, false)}` : outerPath;
  const droplets = buildDropletsMarkup(cx, cy, baseRadius, phase, accent);

  el.innerHTML = `<svg viewBox="0 0 ${vw} ${vh}" width="${vw}" height="${vh}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><path d="${pathData}" fill="${accent}" fill-rule="evenodd" />${droplets}</svg>`;
  return el;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const isAnimatingRef = useRef(false);
  const dropRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const initial: Theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(initial);
    syncThemeMeta(initial);

    if (!window.matchMedia) return;
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (getStoredTheme() !== null) return;
      const next: Theme = event.matches ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      syncThemeMeta(next);
      setTheme(next);
    };

    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    if (isAnimatingRef.current) return;

    const root = document.documentElement;
    const current: Theme = root.dataset.theme === "light" ? "light" : "dark";
    const next: Theme = current === "dark" ? "light" : "dark";
    const accent = THEME_META[next].accent;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const applyTheme = () => {
      root.dataset.theme = next;
      root.style.colorScheme = next;
      syncThemeMeta(next);
      setTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
    };

    if (prefersReduced) {
      applyTheme();
      return;
    }

    const originEl = dropRef.current ?? event.currentTarget;
    const rect = originEl.getBoundingClientRect();
    const x = event.detail === 0 ? rect.left + rect.width / 2 : event.clientX || rect.left + rect.width / 2;
    const y = event.detail === 0 ? rect.top + rect.height / 2 : event.clientY || rect.top + rect.height / 2;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const endRadius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));
    const phase = next === "light" ? 0.35 : 1.75;
    const doc = document as ViewTransitionDocument;

    // Fallback liquid splash animation when View Transitions API is unavailable.
    if (typeof doc.startViewTransition !== "function") {
      isAnimatingRef.current = true;
      const baseRadius = Math.max(220, Math.min(vw, vh) * 0.42);
      const overlay = createSplashOverlay(x, y, vw, vh, baseRadius, phase, accent, false, false);
      overlay.style.transformOrigin = `${x}px ${y}px`;
      document.body.appendChild(overlay);

      const { minFactor } = buildPolygon(x, y, 1, phase);
      const finalScale = (endRadius / (baseRadius * minFactor)) * 1.12;
      const anim = overlay.animate(
        [
          { transform: "scale(0.02) rotate(-8deg)", opacity: 0.95, offset: 0 },
          { transform: `scale(${(finalScale * 0.52).toFixed(3)}) rotate(3deg)`, opacity: 1, offset: 0.42 },
          { transform: `scale(${finalScale.toFixed(3)}) rotate(8deg)`, opacity: 1, offset: 0.52 },
          { transform: `scale(${(finalScale * 1.08).toFixed(3)}) rotate(10deg)`, opacity: 0, offset: 1 },
        ],
        { duration: TRANSITION_DURATION_MS, easing: SPLASH_EASING, fill: "forwards" },
      );

      window.setTimeout(() => {
        applyTheme();
      }, Math.round(TRANSITION_DURATION_MS * 0.48));

      anim.finished
        .catch(() => {})
        .finally(() => {
          overlay.remove();
          isAnimatingRef.current = false;
        });
      return;
    }

    isAnimatingRef.current = true;
    const baseRadius = Math.max(200, Math.min(vw, vh) * 0.4);
    const startShape = buildPolygon(x, y, 0, phase);
    const popRadius = endRadius * 0.1;
    const midRadius = endRadius * 0.78;
    const coverRadius = (endRadius / startShape.minFactor) * 1.08;
    const nearEndRadius = midRadius + (coverRadius - midRadius) * ((0.84 - 0.58) / (1 - 0.58));

    const popShape = buildPolygon(x, y, popRadius, phase);
    const midShape = buildPolygon(x, y, midRadius, phase);
    const nearEndShape = buildPolygon(x, y, nearEndRadius, phase);
    const endShape = buildPolygon(x, y, coverRadius, phase);

    const splashOverlay = createSplashOverlay(x, y, vw, vh, baseRadius, phase, accent, true, true);
    splashOverlay.style.opacity = "0";
    document.body.appendChild(splashOverlay);

    const popScale = popRadius / baseRadius;
    const midScale = midRadius / baseRadius;
    const nearEndScale = nearEndRadius / baseRadius;
    const endScale = coverRadius / baseRadius;

    root.style.setProperty("--splash-x", `${x}px`);
    root.style.setProperty("--splash-y", `${y}px`);
    root.dataset.themeTransition = next;

    const transition = doc.startViewTransition(() => {
      flushSync(applyTheme);
      splashOverlay.style.opacity = "1";
    });

    transition.ready
      .then(() => {
        root.animate(
          [
            { clipPath: startShape.polygon, offset: 0 },
            { clipPath: popShape.polygon, offset: 0.14 },
            { clipPath: midShape.polygon, offset: 0.58 },
            { clipPath: nearEndShape.polygon, offset: 0.84 },
            { clipPath: endShape.polygon, offset: 1 },
          ],
          {
            duration: TRANSITION_DURATION_MS,
            easing: SPLASH_EASING,
            fill: "forwards",
            pseudoElement: "::view-transition-new(root)",
          },
        );

        root.animate(
          [
            { transform: "scale(0.01)", opacity: 1, offset: 0 },
            { transform: `scale(${popScale.toFixed(3)})`, opacity: 1, offset: 0.14 },
            { transform: `scale(${midScale.toFixed(3)})`, opacity: 0.96, offset: 0.58 },
            { transform: `scale(${nearEndScale.toFixed(3)})`, opacity: 0.42, offset: 0.84 },
            { transform: `scale(${endScale.toFixed(3)})`, opacity: 0, offset: 1 },
          ],
          {
            duration: TRANSITION_DURATION_MS,
            easing: SPLASH_EASING,
            fill: "forwards",
            pseudoElement: "::view-transition-new(theme-splash-wave)",
          },
        );
      })
      .catch(() => {});

    transition.finished
      .catch(() => {})
      .finally(() => {
        delete root.dataset.themeTransition;
        root.style.removeProperty("--splash-x");
        root.style.removeProperty("--splash-y");
        splashOverlay.remove();
        isAnimatingRef.current = false;
      });
  };

  const nextTheme: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="theme-splash-btn"
      onClick={handleToggle}
      aria-label={`Switch to ${nextTheme} theme (${THEME_META[nextTheme].label})`}
      title={`Switch to ${nextTheme} theme`}
    >
      <span ref={dropRef} className="theme-splash-btn__drop" aria-hidden="true">
        <span className="theme-splash-btn__core" />
      </span>
      <span className="theme-splash-btn__label" aria-hidden="true">
        <span className="theme-splash-btn__text theme-splash-btn__text--to-light">Cream</span>
        <span className="theme-splash-btn__text theme-splash-btn__text--to-dark">Navy</span>
      </span>
    </button>
  );
}
