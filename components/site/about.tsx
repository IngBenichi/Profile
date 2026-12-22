"use client";
import { useEffect, useRef } from "react";
import { about, certificates, experience, projects } from "@/lib/site-content";
import { gsap, MOTION_OK } from "@/lib/motion";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo("[data-lit]", { opacity: 0.18 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: "[data-lead]", start: "top 85%", end: "bottom 50%", scrub: true } });
    }, root);
    return () => mm.revert();
  }, []);

  const facts = [
    [experience.length, "roles activos hoy"],
    [projects.length, "proyectos publicados"],
    [certificates.length, "certificados"],
  ] as const;

  return (
    <section id="sobre-mi" ref={root} className="shell section">
      <h2 className="title">Sobre mí</h2>
      <p data-lead className="mt-8 max-w-[34ch] font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-[1.2] tracking-tight sm:max-w-[40ch]">
        {about.lead.split(" ").map((w, i) => (
          <span key={i} data-lit>{w} </span>
        ))}
      </p>
      <div className="mt-14 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
        {about.paragraphs.map((p) => (
          <p key={p} data-reveal className="text-muted-foreground">{p}</p>
        ))}
      </div>
      <dl className="mt-12 grid grid-cols-3 divide-x divide-border border-y border-border">
        {facts.map(([n, label]) => (
          <div key={label} data-reveal className="flex flex-col-reverse px-4 py-6">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="font-display text-4xl font-extrabold text-primary">{n}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
