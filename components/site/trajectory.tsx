import Image from "next/image";
import { education, experience } from "@/lib/site-content";

export default function Trajectory() {
  return (
    <section id="trayectoria" className="shell section">
      <h2 className="title">Trayectoria</h2>
      <div className="mt-10 border-t border-foreground">
        {experience.map((job) => (
          <article key={job.company} className="grid gap-6 border-b border-border py-10 lg:grid-cols-[18rem_1fr_1fr] lg:gap-10">
            <header data-reveal>
              <Image src={job.logo} alt="" width={56} height={56} className="rounded-xl border border-border bg-white object-contain" />
              <h3 className="mt-4 font-display text-2xl font-bold">{job.company}</h3>
              <p className="font-semibold text-primary">{job.position}</p>
              <p className="mt-2 font-mono text-sm">{job.period}</p>
              <p className="text-sm text-muted-foreground">{job.location}</p>
            </header>
            <p data-reveal className="text-muted-foreground">{job.description}</p>
            <ul data-reveal className="space-y-2 text-sm">
              {job.achievements.map((a) => (
                <li key={a} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 bg-spark" />{a}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <article data-reveal className="mt-10 rounded-3xl bg-volt p-6 text-volt-foreground sm:p-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm">Educación · {education.period}</p>
            <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight">{education.degree}</h3>
            <p className="text-lg font-semibold">{education.school}</p>
            <p className="mt-4">{education.intro}</p>
            <p className="mt-3">{education.description}</p>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold">Cursos relevantes</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.courses.map((c) => (
                <li key={c} className="rounded-full border border-current px-3 py-1 text-sm">{c}</li>
              ))}
            </ul>
            <h4 className="mt-8 font-display text-lg font-bold">Logros y actividades</h4>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {education.activities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </section>
  );
}
