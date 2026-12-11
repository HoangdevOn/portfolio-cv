// Table of Contents — thứ tự link GIỮ NGUYÊN theo brief (khác thứ tự section trên trang).
import Reveal from './Reveal';

const TOC_LINKS: { n: string; label: string; note: string; href: string }[] = [
  { n: '/01', label: 'Về tôi & kỹ năng', note: 'Paid Ads • E-Commerce • AI Agent', href: '#about' },
  { n: '/02', label: 'Kinh nghiệm 2023 — Nay', note: '6 vai trò: giáo dục, thời trang, F&B', href: '#experience' },
  { n: '/03', label: 'Hồ sơ dự án', note: 'Mở từng thư mục: fanpage, sàn, thiết kế', href: '#projects' },
  { n: '/04', label: 'Cách làm việc', note: 'Audit → Test → Đo → Scale bằng AI', href: '#process' },
  { n: '/05', label: 'Hộp công cụ & thư viện', note: 'Ads • Sàn • Fanpage • Thiết kế • Data', href: '#toolbox' },
  { n: '/06', label: 'AI Agent phân tích', note: 'Bấm thử: điểm mạnh, dư địa, workflow 30 ngày', href: '#agent' },
];

export default function TableOfContents() {
  return (
    <section aria-label="Mục lục" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
          Table of content ✦
        </h2>
        <ol className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {TOC_LINKS.map((item) => (
            <li key={item.n}>
              <a
                href={item.href}
                className="group flex h-full flex-col gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]"
              >
                <span className="font-mono text-xs font-bold text-[var(--accent)]">{item.n}</span>
                <span className="font-display text-lg font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                  {item.label}
                </span>
                <span className="text-sm text-[var(--text-muted)]">({item.note})</span>
              </a>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
