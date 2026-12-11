// Quy trình 5 bước từ PROCESS — timeline nối bằng mũi tên.
import { ArrowRight } from 'lucide-react';
import { PROCESS } from '@/data/process';
import Reveal from './Reveal';

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          {PROCESS.heading}
        </h2>
      </Reveal>
      <ol className="mt-10 grid gap-5 md:grid-cols-5 md:gap-3">
        {PROCESS.steps.map((step, index) => (
          <li key={step.n} className="relative">
            <Reveal delay={index * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-[var(--accent)]">
                    {String(step.n).padStart(2, '0')}
                  </span>
                  {index < PROCESS.steps.length - 1 && (
                    <ArrowRight size={18} className="hidden text-[var(--text-muted)] md:block" aria-hidden />
                  )}
                </div>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-[var(--text)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Đầu ra: <span className="font-medium text-[var(--text)]">{step.output}</span>
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
