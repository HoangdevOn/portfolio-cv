// Học vấn + lộ trình 30 ngày (3 tuần). KHÔNG có dòng NCKH.
import { EDUCATION } from '@/data/education';
import Reveal from './Reveal';

export default function EducationPlan() {
  return (
    <section id="education" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{EDUCATION.kicker}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          {EDUCATION.heading}
        </h2>
      </Reveal>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {EDUCATION.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08} className="h-full">
            <article className="h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 className="font-display text-lg font-bold leading-snug text-[var(--text)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="glass-card mt-10 p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold text-[var(--text)]">{EDUCATION.plan30.title}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {EDUCATION.plan30.weeks.map((week) => (
              <article key={week.week} className="rounded-2xl bg-[var(--surface)] p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wide text-[var(--accent)]">{week.week}</p>
                <h4 className="mt-2 font-display text-lg font-bold text-[var(--text)]">{week.title}</h4>
                <ul className="mt-3 space-y-2">
                  {week.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
