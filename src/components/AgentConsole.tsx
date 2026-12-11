// AI Growth & Case-Study Agent — console copilot: quét mô phỏng + reveal 3 lớp kiểu streaming.
// Mặc định khi load trang chưa chạy phân tích nào. Đủ 10 dataset trong AGENT.analyses.
'use client';

import { Bot, Check, Copy, Download, Loader2, Play, RotateCcw, Sparkles, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AGENT } from '@/data/agent';
import type { AgentAnalysis } from '@/lib/types';
import { buildAnalysisText, copyText, downloadTxt, scanDurationMs } from '@/lib/agent-engine';
import Reveal from './Reveal';

type GroupTab = 'experience' | 'channel';
type Phase = 'idle' | 'scanning' | 'revealing' | 'done';

// Ánh xạ chip "Thử nhanh" sang dataset id (nhãn chip khác nhãn dataset ở 2 mục).
const QUICK_TRY_IDS: Record<string, string> = {
  'KG Fashion': 'kg-fashion',
  'Paid Ads': 'paid-ads',
  'Shopee / TikTok Shop': 'ecommerce',
  'Zalo OA Data': 'zalo-oa',
};

const GROUP_LABELS: Record<GroupTab, string> = {
  experience: 'Kinh nghiệm',
  channel: 'Theo kênh',
};

export default function AgentConsole() {
  const [groupTab, setGroupTab] = useState<GroupTab>('experience');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(0);
  const [copied, setCopied] = useState(false);

  const scanTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const revealTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const analysis: AgentAnalysis | null = selectedId ? (AGENT.analyses[selectedId] ?? null) : null;
  const totalBullets = analysis
    ? analysis.strengths.length + analysis.growth.length + analysis.workflow.length
    : 0;

  const clearTimers = () => {
    if (scanTimer.current) {
      clearInterval(scanTimer.current);
      scanTimer.current = null;
    }
    if (revealTimer.current) {
      clearInterval(revealTimer.current);
      revealTimer.current = null;
    }
  };

  useEffect(() => clearTimers, []);
  useEffect(
    () => () => {
      clearTimers();
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const runAnalysis = (datasetId: string) => {
    const target = AGENT.analyses[datasetId];
    if (!target) return;
    clearTimers();
    setSelectedId(datasetId);
    setPhase('scanning');
    setProgress(0);
    setRevealed(0);
    setCopied(false);

    const total = target.strengths.length + target.growth.length + target.workflow.length;
    const startedAt = Date.now();
    scanTimer.current = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const p = Math.min(100, (elapsed / scanDurationMs) * 100);
      setProgress(p);
      if (p >= 100) {
        if (scanTimer.current) {
          clearInterval(scanTimer.current);
          scanTimer.current = null;
        }
        setPhase('revealing');
        let count = 0;
        revealTimer.current = setInterval(() => {
          count += 1;
          setRevealed(count);
          if (count >= total) {
            if (revealTimer.current) {
              clearInterval(revealTimer.current);
              revealTimer.current = null;
            }
            setPhase('done');
          }
        }, 120);
      }
    }, 65);
  };

  const skipReveal = () => {
    clearTimers();
    setRevealed(totalBullets);
    setProgress(100);
    setPhase('done');
  };

  const handleCopy = async () => {
    if (!analysis) return;
    const ok = await copyText(buildAnalysisText(analysis));
    if (ok) {
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!analysis) return;
    downloadTxt(`phan-tich-${analysis.id}.txt`, buildAnalysisText(analysis));
  };

  const statusText =
    phase === 'idle'
      ? AGENT.consoleHeader.status
      : phase === 'done'
        ? AGENT.scanDone
        : 'Đang quét...';

  const datasets = AGENT.datasets.filter((d) => d.group === groupTab);
  const scanStepIndex = Math.min(AGENT.scanSteps.length - 1, Math.floor(progress / 25));
  const layerStarts = analysis
    ? [0, analysis.strengths.length, analysis.strengths.length + analysis.growth.length]
    : [0, 0, 0];
  const layerItems = analysis
    ? [analysis.strengths, analysis.growth, analysis.workflow]
    : [[], [], []];

  const missingAnalyses = AGENT.datasets.filter((d) => !AGENT.analyses[d.id]);

  return (
    <section id="agent" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{AGENT.heading}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
            {AGENT.h2}
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {AGENT.badge}
          </span>
        </div>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          {AGENT.intro}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {AGENT.stats.map((stat) => (
            <li
              key={stat}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-semibold text-[var(--text)] sm:text-sm"
            >
              {stat}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-sm text-[var(--text-muted)]">{AGENT.note}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="glass-card mt-8 overflow-hidden">
          {/* Header console */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-white">
                <Bot size={20} aria-hidden />
              </span>
              <div>
                <p className="font-mono text-sm font-bold text-[var(--text)]">{AGENT.consoleHeader.title}</p>
                <p className="text-xs text-[var(--text-muted)]">{AGENT.consoleHeader.sub}</p>
              </div>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]"
            >
              {phase === 'scanning' || phase === 'revealing' ? (
                <Loader2 size={13} className="animate-spin" aria-hidden />
              ) : phase === 'done' ? (
                <Check size={13} className="text-emerald-500" aria-hidden />
              ) : (
                <Sparkles size={13} aria-hidden />
              )}
              {statusText}
            </span>
          </div>

          <div className="p-5 sm:p-6">
            {/* Selector 2 tab */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Nhóm dữ liệu phân tích">
              {(Object.keys(GROUP_LABELS) as GroupTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={groupTab === tab}
                  onClick={() => setGroupTab(tab)}
                  className={
                    groupTab === tab
                      ? 'rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white'
                      : 'rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)]'
                  }
                >
                  {GROUP_LABELS[tab]}
                </button>
              ))}
            </div>

            {/* Dataset buttons */}
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {datasets.map((dataset) => (
                <button
                  key={dataset.id}
                  type="button"
                  onClick={() => runAnalysis(dataset.id)}
                  aria-pressed={selectedId === dataset.id}
                  className={
                    selectedId === dataset.id
                      ? 'rounded-2xl border-2 border-[var(--accent)] bg-[var(--surface)] p-4 text-left'
                      : 'rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition hover:border-[var(--accent)]'
                  }
                >
                  <span className="block font-display text-base font-bold text-[var(--text)]">{dataset.label}</span>
                  <span className="mt-0.5 block text-xs text-[var(--text-muted)]">{dataset.sub}</span>
                </button>
              ))}
            </div>

            {/* Câu hỏi mẫu */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">Câu hỏi mẫu</p>
              <button
                type="button"
                onClick={() => runAnalysis('dream-sky')}
                className="mt-2 flex w-full items-start gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left text-sm leading-relaxed text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <Play size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden />
                <span>{AGENT.sampleQuestion}</span>
              </button>
            </div>

            {/* Chip thử nhanh */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">Thử nhanh</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {AGENT.quickTries.map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      const id = QUICK_TRY_IDS[label];
                      if (!id) return;
                      const dataset = AGENT.datasets.find((d) => d.id === id);
                      if (dataset) setGroupTab(dataset.group);
                      runAnalysis(id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]"
                  >
                    <Zap size={14} className="text-[var(--accent)]" aria-hidden />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trạng thái quét */}
            {phase === 'scanning' && (
              <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5" role="status">
                <p className="text-sm font-semibold text-[var(--text)]">Đang quét dữ liệu CV...</p>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--bg)]"
                  role="progressbar"
                  aria-valuenow={Math.round(progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">{Math.round(progress)}%</p>
                <ol className="mt-4 space-y-2">
                  {AGENT.scanSteps.map((step, index) => {
                    const done = index < scanStepIndex || progress >= 100;
                    const active = index === scanStepIndex && progress < 100;
                    return (
                      <li key={step} className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                        {done ? (
                          <Check size={15} className="text-emerald-500" aria-hidden />
                        ) : active ? (
                          <Loader2 size={15} className="animate-spin text-[var(--accent)]" aria-hidden />
                        ) : (
                          <span className="h-3.5 w-3.5 rounded-full border border-[var(--border)]" aria-hidden />
                        )}
                        <span className={done || active ? 'font-medium text-[var(--text)]' : ''}>{step}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}

            {/* Kết quả 3 lớp */}
            {analysis && (phase === 'revealing' || phase === 'done') && (
              <div className="mt-6">
                <p className="font-display text-lg font-bold text-[var(--text)]">{analysis.context}</p>
                <div className="mt-4 space-y-4">
                  {layerItems.map((items, layerIndex) => {
                    const start = layerStarts[layerIndex];
                    const visibleCount = Math.max(0, Math.min(items.length, revealed - start));
                    if (visibleCount <= 0 && phase !== 'done') return null;
                    if (visibleCount <= 0) return null;
                    return (
                      <article key={AGENT.layerTitles[layerIndex]} className="glass-card p-5">
                        <h3 className="font-display text-base font-bold text-[var(--text)]">
                          {AGENT.layerTitles[layerIndex]}
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                          {items.slice(0, visibleCount).map((bullet) => (
                            <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-[var(--text-muted)]">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>

                {phase === 'revealing' && (
                  <button
                    type="button"
                    onClick={skipReveal}
                    className="mt-4 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:opacity-80"
                  >
                    Bỏ qua hiệu ứng
                  </button>
                )}

                {phase === 'done' && (
                  <div className="mt-5">
                    <p className="text-sm text-[var(--text-muted)]">
                      {analysis.context} — {AGENT.resultFooter}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                      >
                        <Copy size={15} aria-hidden />
                        {copied ? 'Đã copy' : 'Copy phân tích'}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownload}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:opacity-80"
                      >
                        <Download size={15} aria-hidden />
                        Tải .txt
                      </button>
                      <button
                        type="button"
                        onClick={() => runAnalysis(analysis.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:opacity-80"
                      >
                        <RotateCcw size={15} aria-hidden />
                        Chạy lại
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Trạng thái chờ */}
            {phase === 'idle' && (
              <p className="mt-6 rounded-2xl border border-dashed border-[var(--border)] p-5 text-center text-sm leading-relaxed text-[var(--text-muted)]">
                Chưa chạy phân tích nào — bấm một câu hỏi mẫu hoặc chọn một bộ dữ liệu ở trên để bắt đầu.
              </p>
            )}

            {missingAnalyses.length > 0 && (
              <p className="mt-4 text-sm text-amber-600">
                TODO: thiếu phân tích cho dataset: {missingAnalyses.map((d) => d.id).join(', ')}.
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
