"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { certificates } from "@/lib/site-content";
import { gsap, MOTION_OK } from "@/lib/motion";

const rows = [certificates.slice(0, 5), certificates.slice(5)];

export default function Certificates() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    // En escritorio las dos cintas avanzan en sentidos opuestos con el scroll.
    mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
      gsap.utils.toArray<HTMLElement>("[data-row]", root.current).forEach((row, i) => {
        const distance = () => Math.max(0, row.scrollWidth - row.parentElement!.clientWidth);
        gsap.fromTo(row, { x: () => (i ? -distance() : 0) }, {
          x: () => (i ? 0 : -distance()),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 45%", scrub: 0.6, invalidateOnRefresh: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="certificados" ref={root} className="section border-y border-border bg-muted">
      <h2 className="title shell">Certificados <span className="font-mono text-lg text-muted-foreground">({certificates.length})</span></h2>
      <div className="mt-10 space-y-5">
        {rows.map((row, i) => (
          <div key={i} className="overflow-x-auto">
            <ul data-row className="flex w-max gap-5 px-5 py-1 sm:px-8">
              {row.map((c) => (
                <li key={c.name} className="w-[17rem] shrink-0 sm:w-[22rem]">
                  <Dialog>
                    <DialogTrigger className="group block w-full rounded-2xl border border-border bg-card p-3 text-left hover:border-primary">
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-white">
                        <Image src={c.image} alt="" fill sizes="22rem" className="object-contain transition-transform duration-500 group-hover:scale-105" />
                      </span>
                      <span className="mt-3 block px-1 font-display text-lg font-bold">{c.name}</span>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <DialogTitle className="font-display text-2xl">{c.name}</DialogTitle>
                      <Image src={c.image} alt={`Certificado ${c.name}`} width={900} height={600} className="h-auto max-h-[75vh] w-full object-contain" />
                    </DialogContent>
                  </Dialog>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
