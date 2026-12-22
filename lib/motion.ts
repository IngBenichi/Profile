"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { flushSync } from "react-dom";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

type VTDocument = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

// Cambios de vista (pestañas) con View Transition API; sin soporte, cambia al instante.
export function withViewTransition(update: () => void) {
  const doc = document as VTDocument;
  if (!doc.startViewTransition || !window.matchMedia(MOTION_OK).matches) return update();
  doc.startViewTransition(() => flushSync(update));
}

// Cambio de tema: el tema nuevo se abre en círculo desde el punto del clic.
export function themeTransition(update: () => void, x: number, y: number) {
  const doc = document as VTDocument;
  if (!doc.startViewTransition || !window.matchMedia(MOTION_OK).matches) return update();
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  // Con .theme-vt toda la página es una sola capa y entra completa en el círculo.
  const html = document.documentElement;
  html.classList.add("theme-vt");
  const transition = doc.startViewTransition(() => flushSync(update));
  transition.finished.finally(() => html.classList.remove("theme-vt"));
  transition.ready.then(() => {
    html.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
}
