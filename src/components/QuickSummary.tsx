// Tóm tắt nhanh 30 giây — 3 mục Ai? / Mạnh gì? / Ở đâu? từ QUICK_SUMMARY.
import { QUICK_SUMMARY } from '@/data/summary';
import Reveal from './Reveal';

export default function QuickSummary() {
  return (
    <section id="summary" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
          {QUICK_SUMMARY.heading}
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {QUICK_SUMMARY.items.map((item, index) => (
            <Reveal key={item.n} delay={index * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] font-mono text-sm font-bold text-white">
                  {item.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text)]">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{item.a}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
