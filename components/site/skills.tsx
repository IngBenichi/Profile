"use client";
import { useState } from "react";
import { skillGroups, skillsIntro } from "@/lib/site-content";
import { withViewTransition } from "@/lib/motion";

const bars = { Básico: 1, Intermedio: 2, Avanzado: 3 } as const;

export default function Skills() {
  const [active, setActive] = useState(skillGroups[0].id);
  const group = skillGroups.find((g) => g.id === active)!;

  return (
    <section id="habilidades" className="border-y border-border bg-muted">
      <div className="shell section grid grid-cols-1 gap-10 lg:grid-cols-[22rem_1fr]">
        <div>
          <h2 className="title">Habilidades técnicas</h2>
          <p className="mt-5 text-muted-foreground">{skillsIntro}</p>
          <div role="group" aria-label="Categoría" className="mt-8 flex gap-2 overflow-x-auto pb-1 lg:flex-col">
            {skillGroups.map((g) => (
              <button key={g.id} type="button" aria-pressed={g.id === active} onClick={() => withViewTransition(() => setActive(g.id))}
                className={`flex h-12 shrink-0 items-center justify-between gap-4 rounded-full px-5 font-semibold ${g.id === active ? "bg-primary text-primary-foreground" : "bg-card hover:bg-background"}`}>
                {g.label}
                <span className="font-mono text-xs">{g.skills.length}</span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ viewTransitionName: "skills" }}>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {group.skills.map((skill) => (
              <li key={skill.name} className="flex items-center gap-4 bg-card p-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={skill.icon} alt="" className="size-9" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl font-bold">{skill.name}</p>
                  <p className="text-sm text-muted-foreground">{skill.level} · {skill.years}</p>
                </div>
                <span aria-hidden className="flex items-end gap-1">
                  {[1, 2, 3].map((n) => (
                    <span key={n} className={`w-1.5 rounded-full ${n <= bars[skill.level] ? "bg-spark" : "bg-border"}`} style={{ height: 8 + n * 7 }} />
                  ))}
                </span>
              </li>
            ))}
            {group.skills.length % 2 === 1 && <li aria-hidden className="hidden bg-card sm:block" />}
          </ul>
          {group.note && <p className="mt-5 text-muted-foreground">{group.note}</p>}
        </div>
      </div>
    </section>
  );
}
