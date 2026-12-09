"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function PortfolioMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const chessStage = document.querySelector<HTMLElement>("[data-chess-stage]");
    const chessModel = chessStage?.querySelector<HTMLElement>("[data-chess-model]");
    let removeChessListeners = () => {};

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

    if (reducedMotion) return removeChessListeners;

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

      gsap.to(".chess-piece__float", {
        y: -12,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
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
      removeChessListeners();
      context.revert();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return <div className="reading-progress" aria-hidden="true"><span className="reading-progress__bar" /></div>;
}
