// FAQ — 6 câu hỏi NGUYÊN VĂN từ src/data/faq.ts, accordion chỉ mở 1 câu tại 1 thời điểm.
'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ } from '@/data/faq';
import Reveal from './Reveal';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          {FAQ.heading}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">{FAQ.intro}</p>
      </Reveal>

      <div className="mx-auto mt-8 max-w-4xl space-y-3">
        {FAQ.items.map((item, index) => {
          const open = openIndex === index;
          return (
            <Reveal key={item.q} delay={index * 0.04}>
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[var(--text)] sm:text-lg"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-[var(--text-muted)] transition-transform ${open ? 'rotate-180' : ''}`}
                      aria-hidden
                    />
                  </button>
                </h3>
                {open && (
                  <p
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className="px-5 pb-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
                  >
                    {item.a}
                  </p>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
