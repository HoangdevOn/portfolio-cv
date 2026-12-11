// Nội dung đã chốt — thông tin site & điều hướng.

export const SITE = {
  name: 'Vũ Đình Hoàng',
  role: 'Digital Marketing / Growth & AI-Augmented Marketer',
  domain: 'https://vudinhhoang.cv',
  location: 'Hà Đông / Thanh Xuân / Chương Mỹ, Hà Nội',
  phoneMasked: '0349 ••• 065',
  tagline: 'Tăng trưởng bằng Data + AI.',
} as const;

export const NAV_LINKS: { label: string; href: string }[] = [
  { label: 'Về tôi', href: '#about' },
  { label: 'Kinh nghiệm', href: '#experience' },
  { label: 'Dự án', href: '#projects' },
  { label: 'Cách làm việc', href: '#process' },
  { label: 'Hộp công cụ', href: '#toolbox' },
  { label: 'AI Agent', href: '#agent' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Liên hệ', href: '#contact' },
];

// TODO: cần anh cung cấp link LinkedIn/Behance/Facebook cá nhân —
// KHÔNG tự bịa link, KHÔNG dùng link fanpage thương hiệu.
export const SAME_AS: string[] = [];
