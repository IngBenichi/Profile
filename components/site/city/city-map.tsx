"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion";
import { Box, Building, Car, color, iso, pts, type BuildingKind } from "./buildings";

export type Place = { name: string; role: string; building: BuildingKind; image?: string; size?: readonly [number, number] };

// Los lotes avanzan hacia la derecha, alternando a un lado y otro de la avenida.
const lots = (n: number) => Array.from({ length: n }, (_, i) => {
  const side = i % 2 ? 2.4 : -2.4;
  return { x: i * 3 + side, y: -i * 3 + side, road: i * 3 };
});

type View = { x: number; y: number; w: number; h: number };
const box = (v: View) => `${v.x} ${v.y} ${v.w} ${v.h}`;

// Valla a la derecha de cada edificio, con la captura en su proporción real.
const billboard = (size: readonly [number, number]) => {
  const k = Math.min(190 / size[0], 120 / size[1]);
  return { w: size[0] * k, h: size[1] * k };
};

// El carrito va sobre la avenida: x en pantalla, a la altura de la calle.
// Se detiene un poco antes de cada lote para que el edificio no lo tape.
const carAt = (road: number) => iso(road - 1.6, -(road - 1.6));

export default function CityMap({ places, onOpen }: { places: Place[]; onOpen: (i: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(-1);

  const spots = lots(places.length);
  const centers = spots.map((s) => iso(s.x, s.y));
  const xs = centers.map((c) => c[0]);
  const overview: View = { x: Math.min(...xs) - 130, y: -330, w: Math.max(...xs) - Math.min(...xs) + 260, h: 520 };
  const focus = (i: number): View => ({ x: centers[i][0] - 270, y: centers[i][1] - 270, w: 680, h: 400 });
  const order = spots.map((s, i) => i).sort((a, b) => spots[a].x + spots[a].y - (spots[b].x + spots[b].y));
  const last = spots[spots.length - 1].road;
  const stops = places.length + 1;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    // El reloj de la casa de subastas marca la hora del visitante.
    const tick = () => {
      const now = new Date();
      const q = gsap.utils.selector(svg.current);
      q('[data-anim="hour"]').forEach((el) => gsap.set(el, { rotation: ((now.getHours() % 12) + now.getMinutes() / 60) * 30, svgOrigin: el.getAttribute("data-origin")! }));
      q('[data-anim="minute"]').forEach((el) => gsap.set(el, { rotation: now.getMinutes() * 6, svgOrigin: el.getAttribute("data-origin")! }));
    };
    tick();
    const clock = window.setInterval(tick, 20000);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(svg.current);
      q('[data-anim="blink"]').forEach((el, i) => gsap.to(el, { opacity: 0.2, duration: 0.35, delay: (i % 2) * 0.35, repeat: -1, yoyo: true }));
      q('[data-anim="sweep"]').forEach((el, i) => {
        const svgOrigin = el.getAttribute("data-origin")!;
        gsap.fromTo(el, { rotation: -24, svgOrigin }, { rotation: 24, svgOrigin, duration: 2.2 + (i % 3) * 0.5, delay: -i * 0.6, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
      gsap.fromTo(q('[data-anim="chart"]'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, ease: "power1.inOut", repeat: -1, repeatDelay: 1.2 });
      gsap.to(q('[data-anim="load"]'), { y: -34, duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true });
      gsap.to(q('[data-anim="cable"]'), { attr: { y2: "-=34" }, duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true });
      // Peticiones viajando por la avenida.
      gsap.utils.toArray<SVGCircleElement>("[data-packet]", svg.current).forEach((dot, i) => {
        const [x0, y0] = iso(-4, 4);
        const [x1, y1] = iso(last + 4, -last - 4);
        const reverse = i % 2 === 1;
        gsap.fromTo(dot, { attr: { cx: reverse ? x1 : x0, cy: (reverse ? y1 : y0) + (reverse ? 7 : -7) } }, {
          attr: { cx: reverse ? x0 : x1, cy: (reverse ? y0 : y1) + (reverse ? 7 : -7) },
          duration: 9 + (i % 3) * 3, delay: -i * 1.7, ease: "none", repeat: -1,
        });
      });
    });
    mm.add("(min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const view = { ...overview };
      const car = svg.current?.querySelector("[data-car]") ?? null;
      const [sx, sy] = carAt(-4);
      gsap.set(car, { x: sx, y: sy });
      const timeline = gsap.timeline({ paused: true });
      places.forEach((_, i) => {
        const [x, y] = carAt(spots[i].road);
        timeline.to(view, { ...focus(i), duration: 1, ease: "power1.inOut", onUpdate: () => svg.current?.setAttribute("viewBox", box(view)) }, i);
        timeline.to(car, { x, y, duration: 1, ease: "power1.inOut" }, i);
      });
      trigger.current = ScrollTrigger.create({
        trigger: stage.current,
        start: "top top",
        end: () => `+=${window.innerHeight * places.length * 0.55}`,
        pin: true,
        scrub: 0.5,
        // La cámara siempre termina centrada en un edificio.
        snap: { snapTo: 1 / places.length, duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut", inertia: false, directional: false },
        animation: timeline,
        refreshPriority: 1,
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => setActive(Math.round(progress * places.length) - 1),
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => {
        trigger.current = null;
        svg.current?.setAttribute("viewBox", box(overview));
      };
    });
    return () => {
      window.clearInterval(clock);
      mm.revert();
    };
  }, []);

  const visit = (i: number) => {
    const st = trigger.current;
    if (!st) return onOpen(i);
    window.scrollTo({ top: st.start + ((i + 1) / (stops - 1)) * (st.end - st.start), behavior: "smooth" });
  };

  const current = active >= 0 ? places[active] : null;

  return (
    <div ref={root}>
      <div ref={stage} className="flex h-screen min-h-[38rem] flex-col pb-4 pt-20">
        <div className="shell relative min-h-0 flex-1">
          <div className="relative h-full overflow-hidden rounded-3xl border border-border" style={{ background: "hsl(var(--city-sky))" }}>
            <svg ref={svg} viewBox={box(overview)} className="size-full" role="group" aria-label="Mapa de proyectos">
              <polygon points={pts([-14, 14], [-4, -14], [last + 14, -last - 14], [last + 4, -last + 14])} fill="hsl(var(--city-ground))" />
              <polygon points={pts([-9, 8.2], [-8.2, 9], [last + 9, -last - 8.2], [last + 8.2, -last - 9])} fill="hsl(var(--city-road))" />
              {spots.map((s, i) => (
                <line key={i} x1={iso(s.road, -s.road)[0]} y1={iso(s.road, -s.road)[1]} x2={centers[i][0]} y2={centers[i][1]} stroke="hsl(var(--city-road))" strokeWidth={14} />
              ))}
              <line x1={iso(-9, 9)[0]} y1={iso(-9, 9)[1]} x2={iso(last + 9, -last - 9)[0]} y2={iso(last + 9, -last - 9)[1]} stroke="hsl(var(--city-sky))" strokeWidth={1.5} strokeDasharray="10 12" />
              {Array.from({ length: 10 }, (_, i) => (
                <circle key={i} data-packet r={4.5} cx={-999} cy={0} fill={[color.orange, color.lime, color.blue][i % 3]} />
              ))}
              {spots.map((s, i) => (
                <g key={`tree-${i}`}>
                  {/* A media cuadra, a ambos lados de la avenida. */}
                  {[[2.25, -0.75], [0.75, -2.25]].map(([dx, dy]) => (
                    <g key={dx}>
                      <Box x={s.road + dx} y={-s.road + dy} w={0.12} d={0.12} h={0.35} fill={color.dark} />
                      <Box x={s.road + dx} y={-s.road + dy} z={0.35} w={0.45} d={0.45} h={0.45} fill={color.lime} />
                    </g>
                  ))}
                </g>
              ))}
              <g data-car transform={`translate(${carAt(-4).join(" ")})`}>
                <Car />
              </g>
              {order.map((i) => {
                const [cx, cy] = centers[i];
                const on = i === active;
                const label = places[i].name;
                const width = label.length * 8.6 + 24;
                const top = places[i].building === "bank" ? 215 : places[i].building === "site" ? 180 : 165;
                return (
                  <g key={label} transform={`translate(${cx} ${cy})`}>
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label={`Ver ${label}`}
                      onClick={() => onOpen(i)}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen(i))}
                      className="group cursor-pointer outline-none"
                    >
                      <polygon points={pts([-1.8, -1.7], [1.8, -1.7], [1.8, 1.7], [-1.8, 1.7])} fill={on ? color.lime : "hsl(var(--city-road))"} opacity={on ? 0.55 : 0.35} />
                      <g className="transition-transform duration-300 group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
                        <Building kind={places[i].building} />
                        <g transform={`translate(0 ${-top})`}>
                          <rect x={-width / 2} y={-17} width={width} height={28} rx={14} fill={on ? color.orange : "hsl(var(--foreground))"} className="group-focus-visible:stroke-[hsl(var(--spark))] group-focus-visible:stroke-[4px]" />
                          <text textAnchor="middle" y={2} fontSize={14} fontWeight={700} fill={on ? "#111" : "hsl(var(--background))"}>{label}</text>
                          <path d="M-5 11L0 18L5 11Z" fill={on ? color.orange : "hsl(var(--foreground))"} />
                        </g>
                      </g>
                    </g>
                    {places[i].image && places[i].size && (() => {
                      const { w, h } = billboard(places[i].size!);
                      return (
                        <g
                          aria-hidden
                          onClick={() => onOpen(i)}
                          className={`cursor-pointer transition-opacity duration-500 ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
                          transform={`translate(100 ${-70 - h})`}
                        >
                          <path d={`M24 ${h}V${h + 62}M${w - 24} ${h}V${h + 62}`} stroke={color.dark} strokeWidth={7} />
                          <rect x={-7} y={-7} width={w + 14} height={h + 14} rx={8} fill={color.dark} />
                          <image href={places[i].image} width={w} height={h} />
                        </g>
                      );
                    })()}
                  </g>
                );
              })}
            </svg>
            <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-border bg-background px-4 py-3">
              <p className="font-display text-xl font-extrabold leading-tight">{current ? current.name : "Benichi City"}</p>
              <p className="text-sm text-muted-foreground">{current ? current.role : "Haz clic en un edificio"}</p>
              {current && (
                <button type="button" onClick={() => onOpen(active)} className="pointer-events-auto mt-2 h-10 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground">
                  Ver detalles
                </button>
              )}
            </div>
          </div>
        </div>
        <nav aria-label="Ir a un proyecto" className="shell mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none]">
          {places.map((p, i) => (
            <button key={p.name} type="button" onClick={() => visit(i)} aria-current={i === active ? "true" : undefined}
              className={`h-10 shrink-0 rounded-full border px-3 text-sm font-semibold ${i === active ? "border-foreground bg-foreground text-background" : "border-border hover:bg-muted"}`}>
              {p.name}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
