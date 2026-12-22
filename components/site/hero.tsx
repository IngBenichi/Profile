"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { contact } from "@/lib/site-content";
import { gsap, MOTION_OK, withViewTransition } from "@/lib/motion";

const endpoints: Record<string, [string, string][]> = {
  perfil: [["nombre", '"Camilo Benitez"'], ["rol", '"Ingeniero de Software Backend"'], ["ciudad", '"Barranquilla, CO"'], ["disponible", "true"]],
  stack: [["lenguajes", '["Python", "JavaScript", "PHP"]'], ["frameworks", '["Django", "Node.js", "FastAPI"]'], ["datos", '["PostgreSQL", "MySQL"]'], ["devops", '["Docker", "Azure", "AWS"]']],
  contacto: [["email", `"${contact.email}"`], ["github", '"IngBenichi"'], ["linkedin", '"benichidev"'], ["responde", '"lo antes posible"']],
};

const headline = "Diseño APIs y backends que crecen sin drama.".split(" ");

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [endpoint, setEndpoint] = useState("perfil");

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from("[data-word]", { yPercent: 115, duration: 0.9, stagger: 0.055 })
        .from("[data-intro]", { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "-=0.55")
        .from("[data-console]", { x: 60, rotate: 2.5, autoAlpha: 0, duration: 0.9 }, "-=0.8");
      gsap.to("[data-band]", { xPercent: -18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section id="inicio" ref={root} className="overflow-hidden pt-16">
      <div className="shell grid grid-cols-1 items-center gap-12 py-14 lg:min-h-[calc(100svh-10rem)] lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p data-intro className="font-mono text-sm text-muted-foreground">
            <span aria-hidden className="mr-2 inline-block size-2 rounded-full bg-spark" />
            Camilo Benitez, disponible para nuevas oportunidades
          </p>
          <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,4.8vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            {headline.map((word, i) => (
              <span key={i}>
                <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  <span data-word className={`inline-block ${word === "APIs" || word === "backends" ? "text-primary" : ""}`}>{word}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p data-intro className="mt-6 max-w-[52ch] text-lg text-muted-foreground">
            Python, Django, Laravel y microservicios, con Docker y CI/CD para llevarlos a la nube.
          </p>
          <div data-intro className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#proyectos" className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90">
              Ver proyectos <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contacto" className="inline-flex h-12 items-center rounded-full border border-foreground px-6 font-semibold hover:bg-foreground hover:text-background">
              Hablemos
            </a>
            {[
              { href: contact.github, label: "GitHub", Icon: Github },
              { href: contact.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: `mailto:${contact.email}`, label: "Correo", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="grid size-12 place-items-center rounded-full hover:bg-muted">
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div data-console className="relative min-w-0">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center gap-4 border-b border-border p-4">
              <Image src="/profile.png" alt="Retrato de Camilo Benitez" width={72} height={72} priority className="size-[72px] rounded-xl bg-volt object-cover" />
              <div className="min-w-0 font-mono text-sm">
                <p className="truncate"><span className="font-bold text-primary">GET</span> /api/camilo/{endpoint}</p>
                <p className="mt-1 text-muted-foreground">200 OK · application/json</p>
              </div>
            </div>
            <div role="group" aria-label="Elegir respuesta" className="flex gap-1 border-b border-border p-2">
              {Object.keys(endpoints).map((key) => (
                <button key={key} type="button" aria-pressed={endpoint === key} onClick={() => withViewTransition(() => setEndpoint(key))}
                  className={`h-11 flex-1 rounded-lg font-mono text-sm ${endpoint === key ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted"}`}>
                  /{key}
                </button>
              ))}
            </div>
            <div className="min-h-[15rem] p-5 font-mono text-[0.8125rem] leading-7" style={{ viewTransitionName: "console" }}>
              <p>{"{"}</p>
              {endpoints[endpoint].map(([k, v], i) => (
                <p key={k} className="break-words pl-4">
                  <span className="text-primary">&quot;{k}&quot;</span>: <span>{v}</span>{i < 3 ? "," : ""}
                </p>
              ))}
              <p>{"}"}</p>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden className="-rotate-1 border-y border-foreground bg-volt py-3 text-volt-foreground">
        <div data-band className="flex w-max gap-8 whitespace-nowrap font-display text-2xl font-bold">
          {Array.from({ length: 3 }).flatMap((_, n) =>
            ["APIs REST", "Microservicios", "Django", "PostgreSQL", "Docker", "CI/CD", "Laravel", "FastAPI"].map((t) => (
              <span key={`${n}-${t}`} className="flex items-center gap-8">{t}<span>/</span></span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
