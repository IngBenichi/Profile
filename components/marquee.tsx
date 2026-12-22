// Franja de tecnologías en movimiento continuo (CSS).
const skills = ["Python", "Django", "PostgreSQL", "Docker", "AWS", "CI/CD", "Next.js", "Linux", "Git", "Redis"];

export default function Marquee() {
  const row = [...skills, ...skills];
  return (
    <div aria-hidden className="marquee-pause overflow-hidden border-y border-border/60 bg-muted/40 py-4">
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((name, i) => (
          <span key={`${name}-${i}`} className="font-display text-lg font-semibold tracking-tight text-muted-foreground sm:text-xl">
            {name}
            <span className="ml-10 text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
