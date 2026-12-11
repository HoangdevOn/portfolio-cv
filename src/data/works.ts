// Nội dung đã chốt — selected works.

import type { WorkItem } from '../lib/types';

export const SELECTED_WORKS: { heading: string; items: WorkItem[] } = {
  heading: 'Selected works ✦',
  items: [
    {
      index: '/01/',
      title: 'Dream Sky — Giáo dục',
      tags: 'Facebook • Zalo • Google Ads',
      desc: 'Fanpage và quảng cáo tuyển sinh: chạm đúng phụ huynh, đúng khu vực, đúng thời điểm — kèm AI chấm điểm lead.',
    },
    {
      index: '/02/',
      title: 'KG Fashion — Sàn TMĐT',
      tags: 'Shopee • TikTok Shop • Zalo OA',
      desc: 'Traffic Organic + Paid đi cùng nhau, dữ liệu Zalo OA được cấu trúc để khách cũ quay lại mua.',
    },
    {
      index: '/03/',
      title: 'Fanpage & Social',
      tags: 'Content • Trend • Cộng đồng',
      desc: 'Lên lịch nội dung, bắt trend đúng lúc, trả lời khách nhanh và biến người theo dõi thành khách quen.',
    },
  ],
};
