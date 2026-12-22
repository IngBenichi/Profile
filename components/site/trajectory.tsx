"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { education, experience } from "@/lib/site-content";
import { gsap, ScrollTrigger } from "@/lib/motion";

const [domotes, arc4m] = experience;

// Orden cronológico: la línea avanza de izquierda a derecha.
const steps = [
  { id: "cuc", year: "2023", title: education.school, subtitle: education.degree, period: education.period, logo: null },
  { id: "arc4m", year: "2024", title: arc4m.company, subtitle: arc4m.position, period: arc4m.period, logo: arc4m.logo, job: arc4m },
  { id: "domotes", year: "Dic 2024", title: domotes.company, subtitle: domotes.position, period: domotes.period, logo: domotes.logo, job: domotes },
];

export default function Trajectory() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)", () => {
      const el = root.current!;
      el.dataset.pinned = "true";
      trigger.current = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${window.innerHeight * steps.length * 0.8}`,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => {
          setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
          gsap.set(line.current, { scaleX: progress });
        },
      });
      return () => {
        trigger.current = null;
        delete el.dataset.pinned;
      };
    });
    return () => mm.revert();
  }, []);

  const goTo = (i: number) => {
    const st = trigger.current;
    if (!st) return document.getElementById(`paso-${steps[i].id}`)?.scrollIntoView({ block: "start" });
    window.scrollTo({ top: st.start + ((i + 0.5) / steps.length) * (st.end - st.start), behavior: "smooth" });
  };

  return (
    <section id="trayectoria">
      <section ref={root} aria-label="Línea de tiempo" className="group/tl py-20 data-[pinned=true]:flex data-[pinned=true]:h-screen data-[pinned=true]:flex-col data-[pinned=true]:pb-6 data-[pinned=true]:pt-24">
        <div className="shell">
          <h2 className="title">Trayectoria</h2>
          <div className="relative mt-6 hidden group-data-[pinned=true]/tl:block">
            <div aria-hidden className="absolute inset-x-0 top-[0.6875rem] h-0.5 bg-border" />
            <div ref={line} aria-hidden className="absolute inset-x-0 top-[0.6875rem] h-0.5 origin-left scale-x-0 bg-spark" />
            <ol className="relative grid grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.id}>
                  <button type="button" onClick={() => goTo(i)} aria-current={i === active ? "step" : undefined} className="flex flex-col items-start gap-2 pr-4 text-left">
                    <span aria-hidden className={`size-6 rounded-full border-4 transition-transform ${i <= active ? "border-spark" : "border-border"} ${i === active ? "scale-125 bg-spark" : "bg-background"}`} />
                    <span className={`font-mono text-sm ${i === active ? "font-bold text-foreground" : "text-muted-foreground"}`}>{s.year} · {s.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ol className="shell mt-8 flex flex-col gap-4 group-data-[pinned=true]/tl:mt-5 group-data-[pinned=true]/tl:min-h-0 group-data-[pinned=true]/tl:flex-1 group-data-[pinned=true]/tl:flex-row">
          {steps.map((s, i) => {
            const open = i === active;
            return (
              <li
                key={s.id}
                id={`paso-${s.id}`}
                data-open={open}
                className={`relative overflow-hidden rounded-3xl border border-border transition-[flex-grow] duration-700 ease-out group-data-[pinned=true]/tl:min-w-[6rem] group-data-[pinned=true]/tl:basis-0 group-data-[pinned=true]/tl:grow data-[open=true]:group-data-[pinned=true]/tl:grow-[12] ${s.job ? "bg-card" : "bg-volt text-volt-foreground"}`}
              >
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  tabIndex={open ? -1 : 0}
                  className={`absolute inset-0 z-10 hidden flex-col items-center justify-between py-6 transition-opacity group-data-[pinned=true]/tl:flex ${open ? "pointer-events-none opacity-0" : "opacity-100 delay-300"}`}
                >
                  <span className="font-mono text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rotate-180 whitespace-nowrap font-display text-2xl font-extrabold [writing-mode:vertical-rl]">{s.title}</span>
                  <span className="text-xs">{s.year}</span>
                </button>

                <article className={`p-6 transition-[opacity,transform] duration-500 sm:px-8 sm:py-6 group-data-[pinned=true]/tl:h-full group-data-[pinned=true]/tl:overflow-y-auto ${open ? "group-data-[pinned=true]/tl:delay-300" : "group-data-[pinned=true]/tl:invisible group-data-[pinned=true]/tl:translate-x-8 group-data-[pinned=true]/tl:opacity-0"}`}>
                  <header className="flex items-center gap-4">
                    {s.logo ? (
                      <Image src={s.logo} alt="" width={56} height={56} className="size-14 shrink-0 rounded-xl border border-border bg-white object-contain" />
                    ) : (
                      <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-current"><GraduationCap className="size-7" /></span>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{s.title}</h3>
                      <p className={`font-semibold ${s.job ? "text-primary" : ""}`}>{s.subtitle}</p>
                    </div>
                  </header>
                  <p className="mt-3 font-mono text-sm">{s.period}{s.job ? ` · ${s.job.location}` : ""}</p>

                  {s.job ? (
                    <div className="mt-6 grid gap-6 lg:grid-cols-2">
                      <p className="text-muted-foreground">{s.job.description}</p>
                      <ul className="space-y-2 text-sm">
                        {s.job.achievements.map((a) => (
                          <li key={a} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 bg-spark" />{a}</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="mt-6 grid gap-6 lg:grid-cols-2">
                      <div className="space-y-3 text-sm">
                        <p>{education.intro}</p>
                        <p>{education.description}</p>
                      </div>
                      <div>
                        <h4 className="font-display text-lg font-bold">Cursos relevantes</h4>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {education.courses.map((c) => (
                            <li key={c} className="rounded-full border border-current px-3 py-0.5 text-[0.8125rem]">{c}</li>
                          ))}
                        </ul>
                        <h4 className="mt-3 font-display text-lg font-bold">Logros y actividades</h4>
                        <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[0.8125rem]">
                          {education.activities.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </section>
  );
}
