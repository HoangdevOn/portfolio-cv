// Case studies — 3 case, mỗi case: Vấn đề / Cách giải / Kết quả + khối "AI làm thêm".
import { CASE_STUDIES } from '@/data/cases';
import Reveal from './Reveal';

export default function CaseStudies() {
  return (
    <section id="cases" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          {CASE_STUDIES.heading}
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {CASE_STUDIES.items.map((study, index) => (
          <Reveal key={study.id} delay={index * 0.08} className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <p className="font-mono text-xs font-bold uppercase tracking-wide text-[var(--accent)]">{study.tag}</p>
              <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[var(--text)]">{study.title}</h3>

              <div className="mt-5 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-[var(--text)]">Vấn đề</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">{study.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--text)]">Cách giải</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">{study.solution}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[var(--text)]">Kết quả</h4>
                  <ul className="mt-1 space-y-1.5">
                    {study.results.map((result) => (
                      <li key={result} className="flex gap-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-[var(--bg)] p-4">
                  <h4 className="text-sm font-bold text-[var(--text)]">AI làm thêm</h4>
                  <ul className="mt-2 space-y-1.5">
                    {study.aiExtra.map((extra) => (
                      <li key={extra} className="flex gap-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                        <span>{extra}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
