// Hồ sơ dự án: 4 tab + 2 mockup fanpage (banner CSS gradient + avatar thật, KHÔNG bịa ảnh bìa).
'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { FANPAGE_MOCKUPS, PROJECT_FOLDER } from '@/data/projects';
import Reveal from './Reveal';

// Gradient banner theo màu thương hiệu — chỉ là nền CSS, không phải ảnh bìa thật.
const BRAND_GRADIENT: Record<string, string> = {
  'Dream Sky': 'from-[#0b5ed7] via-[#2563eb] to-[#7dd3fc]',
  'Tiger Sugar': 'from-[#7c2d12] via-[#b45309] to-[#dc2626]',
};

export default function ProjectFolder() {
  const [activeId, setActiveId] = useState(PROJECT_FOLDER.tabs[0].id);
  const active = PROJECT_FOLDER.tabs.find((tab) => tab.id === activeId) ?? PROJECT_FOLDER.tabs[0];

  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          {PROJECT_FOLDER.heading}
        </h2>
      </Reveal>

      <div role="tablist" aria-label="Thư mục dự án" className="mt-8 flex flex-wrap gap-2">
        {PROJECT_FOLDER.tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeId === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => setActiveId(tab.id)}
            className={
              activeId === tab.id
                ? 'rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white'
                : 'rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:opacity-80'
            }
          >
            {tab.tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="glass-card mt-5 p-6 sm:p-8"
        >
          <h3 className="font-display text-2xl font-bold text-[var(--text)]">{active.title}</h3>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">{active.desc}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {FANPAGE_MOCKUPS.map((mockup) => (
          <article
            key={mockup.brand}
            className="overflow-hidden rounded-3xl border-2 border-black bg-[var(--surface)] shadow-lg dark:border-white"
          >
            <div
              className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${BRAND_GRADIENT[mockup.brand] ?? 'from-[#2563eb] to-[#7dd3fc]'} sm:h-36`}
              aria-label={`Banner minh họa bằng gradient theo màu thương hiệu ${mockup.brand} (không phải ảnh bìa thật)`}
            >
              <span className="px-4 text-center font-display text-2xl font-extrabold tracking-tight text-white drop-shadow sm:text-3xl">
                {mockup.pageName}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="relative -mt-12 h-16 w-16 shrink-0 overflow-hidden rounded-full border-4 border-[var(--surface)] bg-white shadow sm:h-20 sm:w-20">
                  <Image
                    src={mockup.avatar}
                    alt={`Avatar ${mockup.pageName}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 pt-1">
                  <h3 className="truncate font-display text-lg font-bold text-[var(--text)]">{mockup.pageName}</h3>
                  <p className="truncate text-sm text-[var(--text-muted)]">{mockup.followers}</p>
                </div>
              </div>
              <a
                href={`https://${mockup.handle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                {mockup.handle}
                <ExternalLink size={14} aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
