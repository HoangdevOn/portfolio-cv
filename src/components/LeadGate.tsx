// LeadGate — modal "Mở khóa Gmail của Hoàng": form validate, decode Gmail khi submit hợp lệ,
// lưu trạng thái đã mở khóa vào sessionStorage (mở lại trong cùng phiên thì hiện email luôn).
// Khi submit hợp lệ còn mở mailto tới Gmail của Hoàng (subject/body điền sẵn tên, SĐT,
// công ty) qua anchor tạm thời — site không có backend nên người điền bấm Gửi trong
// app mail của họ để hoàn tất. KHÔNG log email ra console.
'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { copyText } from '@/lib/agent-engine';
import { decodeGmail, validateName, validatePhone } from '@/lib/email';

const UNLOCKED_KEY = 'leadgate-unlocked';

export default function LeadGate() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => {
      if (window.sessionStorage.getItem(UNLOCKED_KEY) === '1') {
        setEmail(decodeGmail());
      }
      setOpen(true);
    };
    window.addEventListener('open-leadgate', onOpen);
    return () => window.removeEventListener('open-leadgate', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (!email) {
      firstFieldRef.current?.focus();
    }
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, input, a[href], [tabindex]:not([tabindex="-1"])',
        );
        const list = Array.from(focusables).filter((el) => !el.hasAttribute('disabled'));
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, email, close]);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nameErr = validateName(name);
    const phoneErr = validatePhone(phone);
    setNameError(nameErr);
    setPhoneError(phoneErr);
    if (nameErr || phoneErr) return;
    const decoded = decodeGmail();
    setEmail(decoded);
    window.sessionStorage.setItem(UNLOCKED_KEY, '1');
    // Site không có backend: mở app mail của người điền với thư gửi tới Hoàng,
    // subject/body điền sẵn. Anchor tạm thời nên không làm mất trạng thái mở khóa.
    const subject = `Lead mới từ portfolio — ${name.trim()}`;
    const body = [
      `Họ tên: ${name.trim()}`,
      `Số điện thoại: ${phone.trim()}`,
      `Công ty: ${company.trim() || '—'}`,
    ].join('\n');
    const mailto = `mailto:${decoded}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const link = document.createElement('a');
    link.href = mailto;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleCopy = async () => {
    if (!email) return;
    const ok = await copyText(email);
    if (ok) {
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleBackdropKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') close();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
          onClick={close}
          onKeyDown={handleBackdropKeyDown}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mở khóa Gmail của Hoàng"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent)] text-white">
                  <Mail size={20} aria-hidden />
                </span>
                <h2 className="font-display text-xl font-bold leading-snug text-[var(--text)]">
                  Mở khóa Gmail của Hoàng
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Đóng"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] transition hover:opacity-80"
              >
                <X size={17} aria-hidden />
              </button>
            </div>

            {email ? (
              <div className="mt-6">
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  Gmail của Hoàng đã được mở khóa — bấm để copy hoặc gửi mail trực tiếp.
                </p>
                <p className="mt-4 break-all rounded-2xl bg-[var(--bg)] px-4 py-3 font-mono text-base font-bold text-[var(--text)]">
                  {email}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
                    {copied ? 'Đã copy' : 'Copy Email'}
                  </button>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:opacity-80"
                  >
                    <Mail size={15} aria-hidden />
                    Gửi mail ngay
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="leadgate-name" className="text-sm font-semibold text-[var(--text)]">
                    Họ và tên *
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="leadgate-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    aria-invalid={nameError !== null}
                    aria-describedby={nameError ? 'leadgate-name-error' : undefined}
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
                    placeholder="Ví dụ: Nguyễn Văn A"
                  />
                  {nameError && (
                    <p id="leadgate-name-error" role="alert" className="mt-1.5 text-sm text-red-600">
                      {nameError}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="leadgate-phone" className="text-sm font-semibold text-[var(--text)]">
                    Số điện thoại *
                  </label>
                  <input
                    id="leadgate-phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    aria-invalid={phoneError !== null}
                    aria-describedby={phoneError ? 'leadgate-phone-error' : undefined}
                    autoComplete="tel"
                    inputMode="numeric"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
                    placeholder="Ví dụ: 09xx xxx xxx"
                  />
                  {phoneError && (
                    <p id="leadgate-phone-error" role="alert" className="mt-1.5 text-sm text-red-600">
                      {phoneError}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="leadgate-company" className="text-sm font-semibold text-[var(--text)]">
                    Công ty / Tổ chức
                  </label>
                  <input
                    id="leadgate-company"
                    type="text"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    autoComplete="organization"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
                    placeholder="Không bắt buộc"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[var(--accent)] px-5 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Mở khóa Email
                </button>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  Bấm “Mở khóa Email” sẽ mở app mail của bạn với thư gửi tới Hoàng (điền sẵn
                  tên, SĐT, công ty) — bạn bấm Gửi trong app mail để hoàn tất.
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
