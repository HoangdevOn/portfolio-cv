// Kinh nghiệm: ghi chú Sample hiển thị rõ + 6 thẻ vai trò, mỗi thẻ gắn badge Sample.
import { Info } from 'lucide-react';
import { EXPERIENCE, EXPERIENCE_NOTE } from '@/data/experience';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{EXPERIENCE.kicker}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          {EXPERIENCE.heading}
        </h2>
        <p className="mt-5 flex max-w-3xl gap-2.5 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm leading-relaxed text-[var(--text)]">
          <Info size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden />
          <span>{EXPERIENCE_NOTE}</span>
        </p>
      </Reveal>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {EXPERIENCE.roles.map((role, index) => (
          <Reveal key={`${role.company}-${role.period}`} delay={(index % 2) * 0.08} className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="font-mono text-sm font-bold text-[var(--accent)]">{role.period}</p>
                {role.badge && (
                  <span className="rounded-full border border-amber-500/50 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    {role.badge}
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[var(--text)]">{role.role}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">{role.company}</p>
              <ul className="mt-4 space-y-2">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
