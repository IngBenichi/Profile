"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import { contact, nav } from "@/lib/site-content";
import { gsap, MOTION_OK } from "@/lib/motion";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    });
    return () => mm.revert();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background">
      <div id="progress" aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-spark" />
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#inicio" className="font-display text-lg font-extrabold tracking-tight">
          camilo<span className="text-primary">.</span>benitez
        </a>
        <nav aria-label="Secciones" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={contact.cv} target="_blank" rel="noopener noreferrer" className="hidden h-11 items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:opacity-85 sm:inline-flex">
            Hoja de vida
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menú" className="grid size-11 place-items-center rounded-full border border-border lg:hidden">
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Secciones" className="shell grid gap-1 pb-4 lg:hidden">
          {[...nav, { href: contact.cv, label: "Hoja de vida" }].map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-display text-lg font-semibold hover:bg-muted">
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
