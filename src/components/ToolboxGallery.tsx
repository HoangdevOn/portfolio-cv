// Hộp công cụ + thư viện ảnh: 8 tool với logo SVG vẽ tay + 8 khung placeholder (không bịa số liệu).
import { Bot } from 'lucide-react';
import { APP_FRAMES } from '@/data/apps';
import { TOOLBOX } from '@/data/toolbox';
import Reveal from './Reveal';

// --- Logo SVG inline vẽ tay (không emoji, không chữ cái giả làm logo) ---

function MetaLogo() {
  return (
    <svg viewBox="0 0 36 24" className="h-6 w-9" aria-hidden>
      <path
        d="M9.5 3C5.5 3 2 7 2 12s3.5 9 7.5 9c3 0 5-1.8 6.6-4.2L18 13l1.9 3.8C21.5 19.2 23.5 21 26.5 21 30.5 21 34 17 34 12s-3.5-9-7.5-9c-3 0-5 1.8-6.6 4.2L18 11l-1.9-3.8C14.5 4.8 12.5 3 9.5 3Zm0 4.6c1.4 0 2.3.8 3.4 2.7L14.6 13l-1.7 2.7c-1.1 1.9-2 2.7-3.4 2.7-2 0-3.5-2.1-3.5-4.4s1.5-4.4 3.5-4.4Zm17 0c2 0 3.5 2.1 3.5 4.4s-1.5 4.4-3.5 4.4c-1.4 0-2.3-.8-3.4-2.7L21.4 13l1.7-2.7c1.1-1.9 2-2.7 3.4-2.7Z"
        fill="#0082FB"
      />
    </svg>
  );
}

// Logo Google Ads thật: thanh chéo xanh dương, thanh chéo vàng, hình tròn xanh lá.
// TUYỆT ĐỐI KHÔNG dùng chữ "G" 4 màu của Google Search.
function GoogleAdsLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
      <circle cx="8.5" cy="15.5" r="5" fill="#34A853" />
      <rect x="11.2" y="1.5" width="3.6" height="13" rx="1" fill="#4285F4" transform="rotate(32 13 8)" />
      <rect x="15.5" y="7.5" width="3.6" height="12" rx="1" fill="#FBBC04" transform="rotate(-32 17.3 13.5)" />
    </svg>
  );
}

function MusicNoteLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? 'h-7 w-7'} aria-hidden>
      <path
        d="M9 18.5A3.5 3.5 0 1 1 5.5 15c.54 0 1.06.13 1.5.36V4.5a1 1 0 0 1 .78-.97l6-1.3A1 1 0 0 1 15 3.2v9.65a3.5 3.5 0 1 1-2-3.15V6.1l-4 .87v11.53Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ShopeeBagLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
      <path
        d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"
        fill="#EE4D2D"
      />
      <path
        d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"
        fill="none"
        stroke="#EE4D2D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M9.5 11.5h5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ZaloWordmark() {
  return (
    <span className="font-display text-xl font-extrabold italic tracking-tight text-[#0068FF]">Zalo</span>
  );
}

function ExcelMark() {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#217346] font-display text-lg font-extrabold text-white">
      X
    </span>
  );
}

function ToolLogo({ name }: { name: string }) {
  switch (name) {
    case 'Meta Ads Manager':
      return <MetaLogo />;
    case 'Google Ads':
      return <GoogleAdsLogo />;
    case 'TikTok Ads Manager':
      return <MusicNoteLogo className="h-7 w-7 text-[#010101] dark:text-white" />;
    case 'Zalo OA':
      return <ZaloWordmark />;
    case 'Shopee Seller Centre':
      return <ShopeeBagLogo />;
    case 'TikTok Shop Seller':
      return <MusicNoteLogo className="h-7 w-7 text-[#25F4EE]" />;
    case 'Excel (MOS)':
      return <ExcelMark />;
    case 'AI Agent':
      return <Bot size={28} className="text-[var(--accent)]" aria-hidden />;
    default:
      return null;
  }
}

export default function ToolboxGallery() {
  return (
    <section id="toolbox" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
          {TOOLBOX.heading}
        </h2>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLBOX.tools.map((tool, index) => (
          <Reveal key={tool.name} delay={index * 0.05} className="h-full">
            <article className="flex h-full flex-col items-start gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <span className="flex h-12 items-center" aria-hidden>
                <ToolLogo name={tool.name} />
              </span>
              <h3 className="font-display text-base font-bold leading-snug text-[var(--text)]">{tool.name}</h3>
              {tool.note && <p className="font-mono text-xs uppercase tracking-wide text-[var(--text-muted)]">{tool.note}</p>}
            </article>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-12 font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
        Thư viện ảnh dự án
      </h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {APP_FRAMES.map((frame, index) => (
          <Reveal key={frame.title} delay={index * 0.04} className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-[var(--bg)]">
                <p className="px-3 text-center text-xs font-medium text-[var(--text-muted)]">
                  Đang chờ ảnh/video thật
                </p>
              </div>
              <h4 className="mt-4 font-display text-base font-bold leading-snug text-[var(--text)]">{frame.title}</h4>
              <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">{frame.tags}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
