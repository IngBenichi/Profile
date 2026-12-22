"use client";
// Sección horizontal con scroll controlado: en escritorio se fija la sección
// y el contenido avanza en horizontal con el scroll. En móvil es una columna normal.
import { Children, useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const w = wrap.current;
      const t = track.current;
      if (!w || !t) return;
      const distance = () => Math.max(0, t.scrollWidth - w.clientWidth);
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: w,
          start: "top 18%",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrap} data-pin className="relative overflow-hidden">
      <div ref={track} className="flex flex-col gap-6 py-2 lg:w-max lg:flex-row lg:gap-8 lg:py-6">
        {Children.map(children, (child) => (
          <div className="w-full lg:w-[440px] lg:shrink-0">{child}</div>
        ))}
      </div>
    </div>
  );
}
