"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/site-content";
import { gsap } from "@/lib/motion";

export default function Projects() {
  const pin = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)", () => {
      const v = view.current!;
      const t = track.current!;
      const distance = () => Math.max(0, t.scrollWidth - v.clientWidth);
      gsap.set(v, { overflow: "hidden" });
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (count.current) count.current.textContent = String(Math.round(self.progress * (projects.length - 1)) + 1).padStart(2, "0");
          },
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="proyectos">
      <div ref={pin} className="flex flex-col justify-center py-16 lg:min-h-screen lg:pb-8 lg:pt-20">
        <div className="shell flex items-end justify-between gap-4">
          <h2 className="title">Proyectos destacados</h2>
          <p className="hidden font-mono text-sm text-muted-foreground lg:block">
            <span ref={count} className="text-2xl font-bold text-foreground">01</span> / {String(projects.length).padStart(2, "0")}
          </p>
        </div>
        <div ref={view} className="mt-8 lg:overflow-x-auto">
          <ol ref={track} className="flex flex-col gap-6 px-5 sm:px-8 lg:w-max lg:flex-row lg:px-[max(2rem,calc((100vw-76rem)/2))] lg:pb-3">
            {projects.map((p, i) => (
              <li key={p.title} className="grid overflow-hidden rounded-3xl border border-border bg-card lg:h-[min(34rem,calc(100vh-13rem))] lg:w-[min(62rem,82vw)] lg:shrink-0 lg:grid-cols-[1.15fr_1fr]">
                <div className={`relative min-h-[13rem] p-4 ${["bg-primary", "bg-spark", "bg-volt"][i % 3]}`}>
                  <div className="relative h-full min-h-[11rem] w-full overflow-hidden rounded-xl bg-background">
                    <Image src={p.image} alt={`Captura de ${p.title}`} fill sizes="(min-width: 1024px) 34rem, 100vw" className="object-cover object-top" />
                  </div>
                </div>
                <div className="flex min-h-0 flex-col p-6 lg:overflow-y-auto lg:p-8">
                  <p className="font-mono text-sm text-muted-foreground">{p.role}</p>
                  <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-muted-foreground">{p.description}</p>
                  <ul className="mt-4 space-y-1 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2"><span aria-hidden className="text-primary">→</span>{f}</li>
                    ))}
                  </ul>
                  <ul aria-label="Tecnologías" className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full bg-muted px-3 py-1 font-mono text-xs">{t}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:opacity-85">
                        <ExternalLink className="size-4" /> Ver demo
                      </a>
                    )}
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold hover:bg-muted">
                      <Github className="size-4" /> Código
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
