// Selected works — 3 thẻ kính mờ từ SELECTED_WORKS.
import { SELECTED_WORKS } from '@/data/works';
import Reveal from './Reveal';

export default function SelectedWorks() {
  return (
    <section id="works" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
          {SELECTED_WORKS.heading}
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {SELECTED_WORKS.items.map((work, index) => (
            <Reveal key={work.index} delay={index * 0.08} className="h-full">
              <article className="glass-card flex h-full flex-col p-6">
                <span className="font-mono text-sm font-bold text-[var(--accent)]">{work.index}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-[var(--text)]">{work.title}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wide text-[var(--text-muted)]">
                  {work.tags}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{work.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
