"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, Github, List, Map } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import CityMap, { type Place } from "@/components/site/city/city-map";
import { Building } from "@/components/site/city/buildings";
import { projects } from "@/lib/site-content";
import { ScrollTrigger, withViewTransition } from "@/lib/motion";

const site = {
  name: "Tumba mi servidor",
  role: "En construcción",
  building: "site" as const,
  description: "El próximo edificio: un sistema en vivo que podrás intentar tumbar para ver cómo se recupera.",
};
const places: Place[] = [...projects.map((p) => ({ name: p.title, role: p.role, building: p.building, image: p.image, size: p.size })), site];

type Project = (typeof projects)[number];

function Details({ p }: { p: Project }) {
  return (
    <>
      <ul className="space-y-1 text-sm">
        {p.features.map((f) => (
          <li key={f} className="flex gap-2"><span aria-hidden className="text-primary">→</span>{f}</li>
        ))}
      </ul>
      <ul aria-label="Tecnologías" className="flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <li key={t} className="rounded-full bg-muted px-3 py-1 font-mono text-xs">{t}</li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:opacity-85">
            <ExternalLink className="size-4" /> Ver demo
          </a>
        )}
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold hover:bg-muted">
          <Github className="size-4" /> Código
        </a>
      </div>
    </>
  );
}

export default function Projects() {
  const [list, setList] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const project = open === null ? undefined : projects[open];

  // Al cambiar de vista cambia el alto de la página: recalcular los scrolls fijados de abajo.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [list]);

  return (
    <section id="proyectos" className="pt-16 lg:pt-24">
      <div className="shell flex flex-wrap items-end justify-between gap-4">
        <h2 className="title">Proyectos destacados</h2>
        <button type="button" onClick={() => withViewTransition(() => setList(!list))} className="flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold hover:bg-muted">
          {list ? <Map className="size-4" /> : <List className="size-4" />}
          {list ? "Ver la ciudad" : "Ver como lista"}
        </button>
      </div>

      {list ? (
        <ul className="shell mt-8 grid grid-cols-1 items-start gap-6 pb-16 lg:grid-cols-2">
          {projects.map((p) => (
            <li key={p.title} className="overflow-hidden rounded-3xl border border-border bg-card">
              <Image src={p.image} alt={`Captura de ${p.title}`} width={p.size[0]} height={p.size[1]} className="block h-auto w-full border-b border-border" />
              <div className="space-y-4 p-6">
                <div>
                  <p className="font-mono text-xs text-muted-foreground">{p.role}</p>
                  <h3 className="font-display text-2xl font-extrabold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                </div>
                <Details p={p} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <div className="hidden lg:block">
            <CityMap places={places} onOpen={setOpen} />
          </div>
          {/* En pantallas pequeñas la ciudad es una calle que se recorre hacia abajo. */}
          <ol className="shell mt-8 space-y-4 pb-16 lg:hidden">
            {places.map((p, i) => (
              <li key={p.name}>
                <button type="button" onClick={() => setOpen(i)} className="block w-full overflow-hidden rounded-3xl border border-border text-left" style={{ background: "hsl(var(--city-sky))" }}>
                  <svg viewBox="-130 -200 260 280" aria-hidden className="mx-auto h-56">
                    <Building kind={p.building} />
                  </svg>
                  <span className="block border-t border-border bg-card px-5 py-4">
                    <span className="block font-display text-xl font-extrabold">{p.name}</span>
                    <span className="block text-sm text-muted-foreground">{p.role} · Toca para ver</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </>
      )}

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogTitle className="pr-8 font-display text-3xl font-extrabold">{project?.title ?? site.name}</DialogTitle>
          <DialogDescription>{project?.role ?? site.role}</DialogDescription>
          {project ? (
            <>
              <Image src={project.image} alt={`Captura de ${project.title}`} width={project.size[0]} height={project.size[1]} className="mx-auto h-auto max-h-[45vh] w-auto max-w-full rounded-xl border border-border" />
              <p className="text-muted-foreground">{project.description}</p>
              <Details p={project} />
            </>
          ) : (
            <p className="text-muted-foreground">{site.description}</p>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
