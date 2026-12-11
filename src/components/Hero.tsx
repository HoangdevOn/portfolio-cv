// Hero: tên lớn, chữ PORTFOLIO trộn sans+serif, ảnh chân dung khung editorial.
'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Bot, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import type { MouseEvent } from 'react';
import { HERO } from '@/data/hero';

function openLeadGate() {
  window.dispatchEvent(new CustomEvent('open-leadgate'));
}

export default function Hero() {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="top" className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] sm:text-sm">
            {HERO.roleLine}
          </p>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl">
            {HERO.name}
          </h1>
          <p className="portfolio-word mt-3 text-2xl font-bold uppercase text-[var(--text-muted)] sm:text-3xl">
            Port<em>folio</em>
          </p>
          <p className="mt-4 font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
            {HERO.roleLine2}
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {HERO.intro}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--text-muted)]">
            {HERO.subLines.map((line, index) => (
              <li key={line} className="flex items-center gap-1.5">
                {index === 0 && <MapPin size={15} aria-hidden />}
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={openLeadGate}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {HERO.buttons[0]}
              <ArrowRight size={16} aria-hidden />
            </button>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:opacity-80"
            >
              {HERO.buttons[1]}
            </a>
            <a
              href="#agent"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:opacity-80"
            >
              <Bot size={16} aria-hidden />
              {HERO.buttons[2]}
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {HERO.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-mono text-2xl font-bold text-[var(--text)]">{stat.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-[var(--text-muted)]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          ref={frameRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative mx-auto w-full max-w-md"
          style={{ perspective: 1000 }}
        >
          <div className="orbit-ring absolute -inset-4 sm:-inset-6" aria-hidden />
          <div className="star-4 absolute -left-3 -top-3 h-8 w-8 sm:h-10 sm:w-10" aria-hidden />
          <div className="star-4 absolute -bottom-2 -right-2 h-6 w-6 opacity-70 sm:h-8 sm:w-8" aria-hidden />
          <motion.div
            style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="ice-silk relative overflow-hidden rounded-[2rem] border border-[var(--border)] p-4 shadow-xl sm:p-5"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/avatar-hoang.png"
                alt="Chân dung Vũ Đình Hoàng"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-4 flex items-end justify-between gap-3 px-1 pb-1">
              <div>
                <p className="font-serif text-2xl italic text-[var(--text)]">{HERO.name}</p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">Digital Marketing • Hà Nội</p>
              </div>
              <span className="rounded-full bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-bold text-white">
                4+ năm kinh nghiệm
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
