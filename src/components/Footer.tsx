// Footer — footer line + disclaimer (Sample/Estimated) từ CONTACT_SECTION.
import { CONTACT_SECTION } from '@/data/contact';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <p className="text-sm font-medium text-[var(--text)]">{CONTACT_SECTION.footer}</p>
        <p className="max-w-xl text-xs leading-relaxed text-[var(--text-muted)]">{CONTACT_SECTION.disclaimer}</p>
      </div>
    </footer>
  );
}
