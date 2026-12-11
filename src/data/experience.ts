// Nội dung đã chốt — kinh nghiệm.

import type { ExperienceRole } from '../lib/types';

export const EXPERIENCE_NOTE =
  'Chỉ số hiệu quả kèm nhãn Sample là số liệu minh họa — số liệu chi tiết sẽ trao đổi trực tiếp.';

export const EXPERIENCE: {
  kicker: string;
  heading: string;
  roles: ExperienceRole[];
} = {
  kicker: 'Kinh nghiệm • 2023 — Nay',
  heading: 'Hành trình 4 năm, 6 vai trò — lật từng trang nhé',
  roles: [
    {
      period: '04/2025 — Hiện tại',
      role: 'Chuyên viên Marketing',
      company: 'Công ty CP Tư vấn & Đào tạo Giáo dục Dream Sky',
      points: [
        'Thiết lập & tối ưu Facebook/Zalo Ads tuyển sinh',
        'quản lý ngân sách đa kênh Google/Facebook/TikTok',
        'nghiên cứu phụ huynh/học viên',
        'ứng dụng AI Agent',
      ],
      badge: 'Sample • Estimated Impact',
    },
    {
      period: '08/2024 — 03/2025',
      role: 'Trưởng nhóm Marketing',
      company: 'Công ty CP Thời trang KG',
      points: [
        'Quản lý ngân sách đa kênh',
        'kéo traffic Shopee/TikTok Shop (Organic + Paid)',
        'phân tích cấu trúc data Zalo OA',
        'đo lường/tối ưu chi phí sau chiến dịch',
      ],
      badge: 'Sample • Estimated Impact',
    },
    {
      period: '04/2024 — 07/2024',
      role: 'Nhân viên Marketing',
      company: 'Công ty CP Thời trang TH.TR',
      points: [
        'Sáng tạo tài nguyên chiến dịch (hình ảnh, nội dung, concept)',
        'theo dõi và tối ưu quảng cáo tăng tương tác & khách hàng tiềm năng',
      ],
      badge: 'Sample • Estimated Impact',
    },
    {
      period: '08/2023 — 03/2024',
      role: 'Trợ lý Giám đốc',
      company: 'Công ty TNHH Thương mại & Đầu tư Tào Thị',
      points: [
        'Hoạch định chiến lược nội dung đa kênh',
        'thiết kế ấn phẩm & bao bì',
        'đo lường chỉ số sàn TMĐT',
        'phát triển nội dung đa định dạng (blog, video, hình ảnh)',
      ],
      badge: 'Sample • Estimated Impact',
    },
    {
      period: '03/2023 — 05/2024',
      role: 'Social Media Marketer',
      company: 'Tiger Sugar',
      points: [
        'Quản lý & sáng tạo hình ảnh thương hiệu F&B',
        'tương tác khách hàng',
        'xây dựng cộng đồng và quan hệ khách hàng thân thiết',
      ],
      badge: 'Sample • Estimated Impact',
    },
    {
      period: '04/2023 — Hiện tại',
      role: 'Digital Marketer (Freelance)',
      company: 'Khách hàng SME',
      points: [
        'Triển khai dự án Digital Marketing cho SME: Paid Ads, content, E-Commerce theo mục tiêu từng khách hàng',
      ],
      badge: 'Sample • Estimated Impact',
    },
  ],
};
