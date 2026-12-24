// Edificios isométricos de Benichi City, dibujados en SVG.
import type React from "react";

const U = 40;
const C = Math.cos(Math.PI / 6);

/** Coordenadas del mundo (x, y en el suelo, z hacia arriba) a pantalla. */
export const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * C * U, (x + y) * 0.5 * U - z * U];
export const pts = (...p: [number, number, number?][]) => p.map(([x, y, z]) => iso(x, y, z).join(",")).join(" ");

const hsl = (v: string) => `hsl(var(${v}))`;
export const color = { blue: hsl("--primary"), orange: hsl("--spark"), lime: hsl("--volt"), wall: hsl("--city-wall"), dark: hsl("--city-dark"), glass: hsl("--city-window") };

/** Caja centrada en (x, y): cara superior, izquierda y derecha con distinta luz. */
export function Box({ x = 0, y = 0, z = 0, w, d, h, fill }: { x?: number; y?: number; z?: number; w: number; d: number; h: number; fill: string }) {
  const [a, b, c, e] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2];
  const left = pts([a, e, z], [b, e, z], [b, e, z + h], [a, e, z + h]);
  const right = pts([b, c, z], [b, e, z], [b, e, z + h], [b, c, z + h]);
  const top = pts([a, c, z + h], [b, c, z + h], [b, e, z + h], [a, e, z + h]);
  return (
    <g stroke="rgb(0 0 0 / 0.25)" strokeWidth={0.6}>
      <polygon points={left} fill={fill} />
      <polygon points={left} fill="rgb(0 0 0 / 0.16)" />
      <polygon points={right} fill={fill} />
      <polygon points={right} fill="rgb(0 0 0 / 0.34)" />
      <polygon points={top} fill={fill} />
    </g>
  );
}

/** Ventanas sobre las dos caras visibles de una caja centrada en el origen. */
function Windows({ w, d, z = 0, h, cols, rows }: { w: number; d: number; z?: number; h: number; cols: number; rows: number }) {
  const out: React.ReactNode[] = [];
  const gh = h / rows;
  for (let r = 0; r < rows; r++) {
    const z0 = z + r * gh + gh * 0.28;
    const z1 = z0 + gh * 0.48;
    for (let i = 0; i < cols; i++) {
      const a = -w / 2 + (w / cols) * (i + 0.2);
      const b = a + (w / cols) * 0.6;
      out.push(<polygon key={`l${r}-${i}`} points={pts([a, d / 2, z0], [b, d / 2, z0], [b, d / 2, z1], [a, d / 2, z1])} />);
      const c = -d / 2 + (d / cols) * (i + 0.2);
      const e = c + (d / cols) * 0.6;
      out.push(<polygon key={`r${r}-${i}`} points={pts([w / 2, c, z0], [w / 2, e, z0], [w / 2, e, z1], [w / 2, c, z1])} />);
    }
  }
  return <g fill={color.glass}>{out}</g>;
}

export type BuildingKind = "library" | "cinema" | "bank" | "auction" | "studio" | "arena" | "site";

export function Building({ kind }: { kind: BuildingKind }) {
  switch (kind) {
    case "library":
      return (
        <g>
          <Box w={2.6} d={2.2} h={0.2} fill={color.wall} />
          <Box w={2.2} d={1.8} z={0.2} h={1.5} fill={color.blue} />
          <Windows w={2.2} d={1.8} z={0.35} h={1.2} cols={5} rows={1} />
          <Box w={2.4} d={2} z={1.7} h={0.18} fill={color.wall} />
          <polygon points={pts([-1.2, 1, 1.88], [1.2, 1, 1.88], [0, 1, 2.6])} fill={color.wall} />
          <polygon points={pts([1.2, -1, 1.88], [1.2, 1, 1.88], [0, 1, 2.6], [0, -1, 2.6])} fill={color.blue} />
        </g>
      );
    case "cinema":
      return (
        <g>
          <Box w={2.4} d={2} h={1.9} fill={color.orange} />
          <Box x={0} y={1.15} w={2} d={0.35} z={0.9} h={0.45} fill={color.wall} />
          {[-0.75, -0.25, 0.25, 0.75].map((x) => {
            const [cx, cy] = iso(x, 1.34, 1.12);
            return <circle key={x} cx={cx} cy={cy} r={3.2} fill={color.lime} />;
          })}
          <polygon points={pts([-0.4, 1, 0], [0.4, 1, 0], [0.4, 1, 0.75], [-0.4, 1, 0.75])} fill={color.glass} />
          <Box w={1.4} d={1.2} z={1.9} h={0.45} fill={color.dark} />
          <polygon points={pts([-0.25, 0.6, 1.98], [0.3, 0.6, 2.12], [-0.25, 0.6, 2.27])} fill={color.lime} />
        </g>
      );
    case "bank":
      return (
        <g>
          <Box w={1.9} d={1.9} h={3.2} fill={color.dark} />
          <Windows w={1.9} d={1.9} h={3.2} cols={3} rows={6} />
          <polyline points={pts([-0.8, 0.96, 0.7], [-0.4, 0.96, 1.3], [-0.05, 0.96, 1.05], [0.35, 0.96, 2.1], [0.8, 0.96, 2.7])} fill="none" stroke={color.lime} strokeWidth={4} strokeLinejoin="round" />
          <Box w={1.3} d={1.3} z={3.2} h={0.5} fill={color.lime} />
          <Box w={0.1} d={0.1} z={3.7} h={0.9} fill={color.wall} />
        </g>
      );
    case "auction": {
      const [cx, cy] = iso(0, 0.66, 2.35);
      return (
        <g>
          <Box w={2.4} d={2} h={1.3} fill={color.wall} />
          {[-0.85, -0.3, 0.3, 0.85].map((x) => (
            <Box key={x} x={x} y={1.1} w={0.16} d={0.16} h={1.3} fill={color.wall} />
          ))}
          <Box w={2.6} d={2.3} y={0.1} z={1.3} h={0.2} fill={color.orange} />
          <Box w={1.3} d={1.3} z={1.5} h={1.5} fill={color.wall} />
          <circle cx={cx} cy={cy} r={17} fill={color.lime} stroke={color.dark} strokeWidth={3} />
          <path d={`M${cx} ${cy - 11}V${cy}L${cx + 8} ${cy + 4}`} fill="none" stroke="hsl(var(--volt-foreground))" strokeWidth={3} strokeLinecap="round" />
          <Box w={1.5} d={1.5} z={3} h={0.25} fill={color.orange} />
        </g>
      );
    }
    case "studio":
      return (
        <g>
          <Box x={-0.35} w={1.7} d={1.8} h={1.4} fill={color.wall} />
          <Box x={0.45} y={0.3} w={1.3} d={1.3} h={2.2} fill={color.blue} />
          <polygon points={pts([-0.2, 0.96, 0.5], [0.95, 0.96, 0.5], [0.95, 0.96, 1.8], [-0.2, 0.96, 1.8])} fill={color.glass} />
          <text transform={`translate(${iso(0.15, 0.97, 0.95).join(" ")}) skewY(30)`} fontSize={20} fontWeight={800} fill={color.lime} fontFamily="var(--font-mono)">{"</>"}</text>
          <Box x={-0.6} y={-0.3} w={0.5} d={0.5} z={1.4} h={0.35} fill={color.orange} />
        </g>
      );
    case "arena":
      return (
        <g>
          <Box w={2.6} d={2.4} h={0.8} fill={color.dark} />
          <Box w={2.1} d={1.9} z={0.8} h={0.35} fill={color.orange} />
          <Box w={1.5} d={1.3} z={1.15} h={0.08} fill={color.lime} />
          {[[-1.2, -1.1], [1.2, -1.1], [-1.2, 1.1], [1.2, 1.1]].map(([x, y]) => {
            const [cx, cy] = iso(x, y, 2.45);
            return (
              <g key={`${x}${y}`}>
                <Box x={x} y={y} w={0.12} d={0.12} h={2.35} fill={color.wall} />
                <circle cx={cx} cy={cy} r={11} fill={color.lime} opacity={0.3} />
                <circle cx={cx} cy={cy} r={5} fill={color.lime} />
              </g>
            );
          })}
        </g>
      );
    case "site":
      return (
        <g>
          <polygon points={pts([-1.4, -1.3], [1.4, -1.3], [1.4, 1.3], [-1.4, 1.3])} fill="none" stroke={color.orange} strokeWidth={3} strokeDasharray="9 7" />
          <Box w={1.4} d={1.2} h={0.5} fill={color.wall} />
          <Box x={-0.3} y={-0.2} w={0.7} d={0.7} z={0.5} h={0.5} fill={color.blue} />
          <Box x={0.9} y={-0.8} w={0.18} d={0.18} h={3.4} fill={color.lime} />
          <Box x={0.1} y={-0.8} w={2.4} d={0.14} z={3.4} h={0.16} fill={color.lime} />
          <path d={`M${iso(-0.6, -0.8, 3.4).join(" ")}L${iso(-0.6, -0.8, 1.9).join(" ")}`} stroke={color.wall} strokeWidth={1.5} />
          <Box x={-0.6} y={-0.8} w={0.4} d={0.4} z={1.55} h={0.35} fill={color.orange} />
        </g>
      );
  }
}
