// Nội dung đã chốt — học vấn & lộ trình 30 ngày.
// Không có dòng NCKH.

import type { EducationItem, PlanWeek } from '../lib/types';

export const EDUCATION: {
  kicker: string;
  heading: string;
  items: EducationItem[];
  plan30: { title: string; weeks: PlanWeek[] };
} = {
  kicker: 'Học vấn • Chứng chỉ • Lộ trình',
  heading: 'Nền tảng vững, vào việc nhanh',
  items: [
    {
      title: 'Cử nhân Hệ thống Thông tin',
      detail:
        'Khoa Kinh tế & Quản trị Kinh doanh, Đại học Lâm Nghiệp — Tốt nghiệp 05/2024',
    },
    {
      title: 'Đội tuyển trường thi MOS World Championship',
      detail: 'Chứng chỉ MOS Excel & Word',
    },
    {
      title: 'Phó ban Truyền thông',
      detail:
        'Chi hội Thanh niên vận động hiến máu 14/6, chiến dịch "Trung thu cho em" 2021–2022',
    },
  ],
  plan30: {
    title: '30 ngày đầu nếu Hoàng về đội của bạn',
    weeks: [
      {
        week: 'Tuần 1',
        title: 'Audit & hiểu dữ liệu',
        points: [
          'Rà soát tài khoản Ads, Zalo OA, Shopee/TikTok Shop',
          'Kiểm tra tracking, cấu trúc báo cáo hiện tại',
          'Chốt KPI gốc: CPL, ROAS, tỉ lệ chuyển đổi',
        ],
      },
      {
        week: 'Tuần 2',
        title: 'Tối ưu nhanh',
        points: [
          'Tối ưu targeting, creative, phân bổ ngân sách',
          'Tắt/mở quảng cáo theo quy tắc số liệu',
          'Chuẩn hóa template báo cáo tuần',
        ],
      },
      {
        week: 'Tuần 3–4',
        title: 'Automation & Scale',
        points: [
          'Dựng AI Agent: báo cáo tự động, chấm điểm lead',
          'Quy trình test creative có đo lường',
          'Đề xuất kế hoạch scale quý tiếp theo',
        ],
      },
    ],
  },
};
