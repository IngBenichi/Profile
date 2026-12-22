"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, Pause, Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { certificates } from "@/lib/site-content";
import { gsap, MOTION_OK } from "@/lib/motion";

const SECONDS = 4;
// Todas las imágenes miden ~1055×813: con esa proporción llenan el visor sin recortes.
const RATIO = "aspect-[1055/813]";

export default function Certificates() {
  const [view, setView] = useState({ current: 0, previous: 0 });
  const [paused, setPaused] = useState(false);
  const [busy, setBusy] = useState({ hover: false, focus: false, open: false });
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);
  const root = useRef<HTMLElement>(null);
  const top = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const timer = useRef<gsap.core.Tween | null>(null);
  const { current, previous } = view;
  const running = motion && visible && !paused && !busy.hover && !busy.focus && !busy.open;

  const show = (i: number) => setView((v) => (i === v.current ? v : { current: i, previous: v.current }));

  useEffect(() => {
    setMotion(window.matchMedia(MOTION_OK).matches);
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  // Cada cambio: la nueva imagen barre sobre la anterior y arranca su barra de tiempo.
  useEffect(() => {
    if (!motion) return;
    const wipe = gsap.fromTo(top.current, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power3.inOut" });
    timer.current = gsap.fromTo(bar.current, { scaleX: 0 }, {
      scaleX: 1,
      duration: SECONDS,
      ease: "none",
      paused: true,
      onComplete: () => show((current + 1) % certificates.length),
    });
    return () => {
      wipe.kill();
      timer.current?.kill();
    };
  }, [current, motion]);

  useEffect(() => {
    timer.current?.paused(!running);
  }, [running, current]);

  const active = certificates[current];

  return (
    <section id="certificados" ref={root} className="shell section">
      <div className="flex items-end justify-between gap-4">
        <h2 className="title">Certificados <span className="font-mono text-lg text-muted-foreground">({certificates.length})</span></h2>
        {motion && (
          <button type="button" onClick={() => setPaused(!paused)} className="flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold hover:bg-muted">
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            {paused ? "Reproducir" : "Pausar"}
          </button>
        )}
      </div>

      <div
        className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10"
        onPointerEnter={(e) => e.pointerType === "mouse" && setBusy((b) => ({ ...b, hover: true }))}
        onPointerLeave={() => setBusy((b) => ({ ...b, hover: false }))}
        onFocus={(e) => e.target.matches(":focus-visible") && setBusy((b) => ({ ...b, focus: true }))}
        onBlur={() => setBusy((b) => ({ ...b, focus: false }))}
      >
        <Dialog onOpenChange={(open) => setBusy((b) => ({ ...b, open }))}>
          <DialogTrigger aria-label={`Ampliar certificado ${active.name}`} className={`group relative block w-full overflow-hidden rounded-3xl border border-border bg-white ${RATIO}`}>
            <Image src={certificates[previous].image} alt="" fill sizes="(min-width: 1024px) 46rem, 100vw" className="object-contain" />
            <span key={current} ref={top} className="absolute inset-0 bg-white">
              <Image src={active.image} alt={`Certificado ${active.name}`} fill sizes="(min-width: 1024px) 46rem, 100vw" className="object-contain" />
            </span>
            <span aria-hidden className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-black/80 text-white transition-transform group-hover:scale-110">
              <Maximize2 className="size-5" />
            </span>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogTitle className="font-display text-2xl">{active.name}</DialogTitle>
            <Image src={active.image} alt={`Certificado ${active.name}`} width={1055} height={813} className="h-auto max-h-[75vh] w-full object-contain" />
          </DialogContent>
        </Dialog>

        <ol className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-0 lg:self-stretch lg:[grid-auto-rows:1fr] lg:divide-y lg:divide-border lg:border-y lg:border-border">
          {certificates.map((c, i) => {
            const on = i === current;
            return (
              <li key={c.name} className="flex">
                <button type="button" aria-pressed={on} onClick={() => show(i)}
                  className={`relative flex min-h-11 w-full items-center gap-3 overflow-hidden rounded-xl border border-border px-3 text-left lg:rounded-none lg:border-0 ${on ? "bg-muted" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                  <span className={`font-mono text-xs ${on ? "font-bold text-primary" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={`font-display leading-tight ${on ? "font-extrabold" : "font-semibold"}`}>{c.name}</span>
                  {on && <span key={current} ref={bar} aria-hidden className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-spark ${motion ? "scale-x-0" : ""}`} />}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
