"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function PortfolioMotion() {
  const pathname = usePathname();
  const progressBarRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a[href^="#"]'));
    const sections = navLinks
      .map((link) => document.getElementById(link.getAttribute("href")?.slice(1) ?? ""))
      .filter((section): section is HTMLElement => section !== null);

    let observer: IntersectionObserver | null = null;
    if (sections.length > 0 && "IntersectionObserver" in window) {
      const setActive = (id: string) => {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("is-active", isMatch);
          if (isMatch) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };

      setActive(sections[0].id);

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target.id) {
            setActive(visible[0].target.id);
          }
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
      );

      sections.forEach((section) => observer?.observe(section));
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      return () => {
        observer?.disconnect();
      };
    }

    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("motion-ready");

    let removeChessListeners = () => {};

    const context = gsap.context(() => {
      const chessStage = document.querySelector<HTMLElement>("[data-chess-stage]");
      const chessModel = chessStage?.querySelector<HTMLElement>("[data-chess-model]");

      if (chessStage && chessModel && window.matchMedia("(pointer: fine)").matches) {
        gsap.set(chessModel, { transformPerspective: 1100, transformOrigin: "50% 62%", rotationX: -7, rotationY: -17 });
        const rotateX = gsap.quickTo(chessModel, "rotationX", { duration: 0.75, ease: "power3.out" });
        const rotateY = gsap.quickTo(chessModel, "rotationY", { duration: 0.75, ease: "power3.out" });
        const moveX = gsap.quickTo(chessModel, "x", { duration: 0.8, ease: "power3.out" });
        const moveY = gsap.quickTo(chessModel, "y", { duration: 0.8, ease: "power3.out" });
        const onPointerMove = (event: PointerEvent) => {
          const bounds = chessStage.getBoundingClientRect();
          const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
          const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
          rotateX(-7 + (0.5 - y) * 18);
          rotateY(-17 + (x - 0.5) * 34);
          moveX((x - 0.5) * 16);
          moveY((y - 0.5) * 12);
        };
        const onPointerLeave = () => {
          rotateX(-7);
          rotateY(-17);
          moveX(0);
          moveY(0);
        };

        chessStage.addEventListener("pointermove", onPointerMove);
        chessStage.addEventListener("pointerleave", onPointerLeave);
        removeChessListeners = () => {
          chessStage.removeEventListener("pointermove", onPointerMove);
          chessStage.removeEventListener("pointerleave", onPointerLeave);
        };
      }

      const lenis = new Lenis({
        duration: 1.05,
        anchors: true,
        smoothWheel: !window.matchMedia("(pointer: coarse)").matches,
      });

      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      if (document.querySelector(".orbital-art__grid")) {
        gsap.to(".orbital-art__grid", {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 72,
          repeat: -1,
          ease: "none",
        });
      }

      if (progressBarRef.current) {
        const setProgress = gsap.quickSetter(progressBarRef.current, "scaleX");
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (trigger) => {
            setProgress(trigger.progress);
          },
        });
      }

      return () => {
        removeChessListeners();
        lenis.off("scroll", ScrollTrigger.update);
        lenis.destroy();
        gsap.ticker.remove(tick);
      };
    });

    return () => {
      observer?.disconnect();
      context.revert();
      document.documentElement.classList.remove("motion-ready");
    };
  }, [pathname]);

  return <div className="reading-progress" aria-hidden="true"><span ref={progressBarRef} className="reading-progress__bar" /></div>;
}
