// Liên hệ — heading + body + nút mở LeadGate + intro + SĐT dạng che + phoneNote.
'use client';

import { ArrowRight, Phone } from 'lucide-react';
import { CONTACT_SECTION } from '@/data/contact';
import { SITE } from '@/data/site';
import Reveal from './Reveal';

function openLeadGate() {
  window.dispatchEvent(new CustomEvent('open-leadgate'));
}

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <div className="glass-card mx-auto max-w-4xl p-8 text-center sm:p-12">
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
            {CONTACT_SECTION.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            {CONTACT_SECTION.body}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
            {CONTACT_SECTION.intro}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={openLeadGate}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {CONTACT_SECTION.button}
              <ArrowRight size={16} aria-hidden />
            </button>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 font-mono text-sm font-semibold text-[var(--text)]">
              <Phone size={15} aria-hidden />
              {SITE.phoneMasked}
            </span>
          </div>
          <p className="mx-auto mt-5 max-w-xl text-xs leading-relaxed text-[var(--text-muted)]">
            {CONTACT_SECTION.phoneNote}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
