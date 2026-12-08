"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function PortfolioMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("motion-ready");

    const context = gsap.context(() => {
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

      gsap.to(".orbital-art__grid", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 72,
        repeat: -1,
        ease: "none",
      });

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (trigger) => {
          gsap.set(".reading-progress__bar", { scaleX: trigger.progress });
        },
      });

      return () => {
        lenis.off("scroll", ScrollTrigger.update);
        lenis.destroy();
        gsap.ticker.remove(tick);
      };
    });

    return () => {
      context.revert();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return <div className="reading-progress" aria-hidden="true"><span className="reading-progress__bar" /></div>;
}
