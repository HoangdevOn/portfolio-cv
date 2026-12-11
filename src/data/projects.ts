// Nội dung đã chốt — thư mục dự án & mockup fanpage.

import type { ProjectTab } from '../lib/types';

export const PROJECT_FOLDER: { heading: string; tabs: ProjectTab[] } = {
  heading: 'Mở từng thư mục xem Hoàng đã làm gì',
  tabs: [
    {
      id: 'dream-sky',
      tab: '01 Dream Sky — Giáo dục',
      title: 'Tuyển sinh giáo dục bằng Ads đa kênh',
      desc: 'Fanpage và quảng cáo cho hệ thống giáo dục Dream Sky: chạm đúng phụ huynh, đúng khu vực, đúng thời điểm tuyển sinh.',
    },
    {
      id: 'kg-fashion',
      tab: '02 KG Fashion — Sàn TMĐT',
      title: 'Kéo traffic Shopee & TikTok Shop',
      desc: 'Thời trang trên sàn TMĐT: traffic Organic + Paid đi cùng nhau, dữ liệu Zalo OA được cấu trúc để khách cũ quay lại mua.',
    },
    {
      id: 'design',
      tab: '03 Thiết kế & Bao bì',
      title: 'Thiết kế ấn phẩm, bao bì & creative quảng cáo',
      desc: 'Từ bao bì sản phẩm tại Tào Thị, hình ảnh thương hiệu F&B tại Tiger Sugar đến creative chạy Ads cho thời trang và giáo dục — đẹp thôi chưa đủ, phải đo được hiệu quả.',
    },
    {
      id: 'fanpage',
      tab: '04 Fanpage & Social',
      title: 'Fanpage & cộng đồng khách hàng',
      desc: 'Quản lý fanpage không chỉ đăng bài: lên lịch nội dung, bắt trend đúng lúc, trả lời khách nhanh và biến người theo dõi thành khách quen.',
    },
  ],
};

export const FANPAGE_MOCKUPS: {
  brand: string;
  pageName: string;
  handle: string;
  avatar: string;
  followers: string;
}[] = [
  {
    brand: 'Dream Sky',
    pageName: 'Dream Sky English',
    handle: 'facebook.com/Dreamskyenglish',
    avatar: '/dreamsky-avatar.jpg',
    followers: '~12K người theo dõi',
  },
  {
    brand: 'Tiger Sugar',
    pageName: 'Tiger Sugar Vietnam',
    handle: 'facebook.com/tigersugarvietnam',
    avatar: '/tiger-sugar-avatar.jpg',
    followers: 'F&B • Trà sữa',
  },
];
