"use client";
// Orquesta el movimiento con GSAP: barra de progreso, intro del hero y
// revelado de cada sección al entrar en pantalla. Respeta reduced-motion.
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MotionProvider() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to("#scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      const words = gsap.utils.toArray<HTMLElement>("[data-hero-word]");
      if (words.length) {
        gsap.from(words, { yPercent: 110, opacity: 0, duration: 1.1, ease: "power4.out", stagger: 0.09, delay: 0.1 });
      }
      gsap.from("[data-hero-fade]", { y: 22, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.5 });

      gsap.utils.toArray<HTMLElement>("section[id]").forEach((section) => {
        const container = section.querySelector<HTMLElement>(".container");
        if (!container) return;
        // Excluye el bloque fijado (data-pin): el revelado le pondría transform y rompería el pin.
        const reveal = Array.from(container.children).filter(
          (el) => !el.hasAttribute("data-pin") && !el.querySelector("[data-pin]")
        );
        gsap.from(reveal, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: section, start: "top 80%", once: true },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="scroll-progress"
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-primary via-amber-200 to-accent"
    />
  );
}
