// Nội dung đã chốt — case studies.
// Ghi chú: mọi con số kết quả đều đã gắn nhãn Sample • Estimated.

import type { CaseStudy } from '../lib/types';

export const CASE_STUDIES: { heading: string; items: CaseStudy[] } = {
  heading: 'Ba bài toán, ba cách giải',
  items: [
    {
      id: 'dream-sky',
      tag: 'CASE 01 — GIÁO DỤC',
      title: 'Dream Sky — Tuyển sinh bằng Ads đa kênh',
      problem:
        'Lead tuyển sinh phụ thuộc mùa vụ, chi phí mỗi lead biến động mạnh theo từng đợt chạy Facebook/Zalo Ads.',
      solution:
        'Thiết lập & tối ưu FB/Zalo Ads, quản lý ngân sách Google/FB/TikTok, nghiên cứu thị hiếu phụ huynh/học viên, dùng AI Agent cập nhật thuật toán nền tảng.',
      results: [
        'CPL giảm 28–35% sau tối ưu targeting + creative (Sample • Estimated)',
        'Tỉ lệ lead đủ điều kiện tăng (Sample • Estimated)',
      ],
      aiExtra: [
        'Chấm điểm lead tự động theo nguồn/khu vực',
        'Báo cáo sáng hằng ngày',
        'Gợi ý ngân sách theo hiệu suất 7 ngày',
      ],
    },
    {
      id: 'kg-fashion',
      tag: 'CASE 02 — THỜI TRANG E-COMMERCE',
      title: 'KG Fashion — Kéo traffic sàn TMĐT',
      problem:
        'Traffic Shopee/TikTok Shop phụ thuộc quảng cáo trả phí, dữ liệu Zalo OA chưa được cấu trúc để chăm sóc lại.',
      solution:
        'Quản lý ngân sách Google/FB/IG/TikTok/E-Com Ads, xây traffic Organic + Paid cho sàn, lập kế hoạch & phân tích cấu trúc data Zalo OA, đo lường sau chiến dịch.',
      results: [
        'Traffic sàn tăng 55–70% trong chiến dịch (Sample • Estimated)',
        'Chi phí/đơn cải thiện sau chuẩn hóa báo cáo (Sample • Estimated)',
      ],
      aiExtra: [
        'Dashboard traffic → đơn hàng một màn hình',
        'Phân đoạn OA tự động theo hành vi mua',
      ],
    },
    {
      id: 'branding',
      tag: 'CASE 03 — BRANDING & CONTENT',
      title: 'Tiger Sugar / Tào Thị — Thương hiệu & nội dung',
      problem:
        'Hình ảnh thương hiệu thiếu đồng bộ giữa ấn phẩm, bao bì và kênh social; nội dung chưa gắn với chỉ số bán hàng.',
      solution:
        'Hoạch định chiến lược nội dung, thiết kế ấn phẩm & bao bì, đo lường chỉ số sàn TMĐT, phát triển nội dung blog/video/hình ảnh, tương tác khách hàng F&B.',
      results: [
        'Hệ thống ấn phẩm/bao bì đồng bộ cho danh mục chủ lực (Sample • Estimated)',
        'Tương tác tự nhiên trên social tăng (Sample • Estimated)',
      ],
      aiExtra: [
        'Creative testing có số liệu — AI tạo biến thể nhanh, đo tương tác thật rồi mới nhân bản mẫu thắng',
      ],
    },
  ],
};
