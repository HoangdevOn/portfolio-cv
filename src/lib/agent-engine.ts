// Engine cho AI Agent: xuất text phân tích, tải .txt, copy.

import type { AgentAnalysis } from './types';

/** Tổng thời gian quét mô phỏng (ms). */
export const scanDurationMs = 2600;

/** Ghép 3 lớp phân tích thành text có tiêu đề lớp + bullet, dùng cho copy và tải .txt. */
export function buildAnalysisText(analysis: AgentAnalysis): string {
  const section = (title: string, items: string[]): string =>
    `${title}\n${items.map((item) => `• ${item}`).join('\n')}`;

  return [
    analysis.context,
    '',
    section('1. Điểm sáng thực thi', analysis.strengths),
    '',
    section('2. Dư địa phát triển', analysis.growth),
    '',
    section('3. Workflow AI — 30 ngày đầu', analysis.workflow),
  ].join('\n');
}

/** Tạo Blob text/plain và tải xuống file .txt. */
export function downloadTxt(filename: string, text: string): void {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** Copy text qua navigator.clipboard, fallback textarea khi clipboard không khả dụng. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}
