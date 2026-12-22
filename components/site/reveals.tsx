"use client";
import { useEffect } from "react";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/motion";

// Entrada suave de bloques marcados con data-reveal (nunca sobre elementos fijados).
export default function Reveals() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.set("[data-reveal]", { y: 36, autoAlpha: 0 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out", stagger: 0.1, overwrite: true }),
      });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
  return null;
}
