// Về tôi: kicker, heading, lead, quote serif italic, paragraph, 8 skill chip, 5 nhóm kỹ năng.
import { ABOUT } from '@/data/about';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{ABOUT.kicker}</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          {ABOUT.heading}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--text-muted)]">{ABOUT.lead}</p>
        <blockquote className="mt-6 max-w-3xl border-l-4 border-[var(--accent)] pl-5 font-serif text-xl italic leading-relaxed text-[var(--text)] sm:text-2xl">
          “{ABOUT.quote}”
        </blockquote>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">{ABOUT.paragraph}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Kỹ năng công cụ">
          {ABOUT.skillChips.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)]"
            >
              {chip}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ABOUT.skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.06} className="h-full">
            <article className="h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 className="font-display text-lg font-bold text-[var(--text)]">{group.title}</h3>
              <ul className="mt-3 space-y-2">
                {group.points.map((point) => (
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
