// Nội dung đã chốt — quy trình 5 bước.

export const PROCESS = {
  heading: 'Từ mục tiêu thành hệ thống chạy được — 5 bước, không làm mò',
  steps: [
    { n: 1, title: 'Audit dữ liệu', output: 'Bản đồ dữ liệu' },
    { n: 2, title: 'Chốt KPI & giả thuyết', output: 'KPI gốc' },
    { n: 3, title: 'Test nhỏ, nhanh', output: 'Mẫu thắng' },
    { n: 4, title: 'Đo & attribution', output: 'Quyết định ngân sách' },
    { n: 5, title: 'Scale + AI automation', output: 'Hệ thống tự chạy' },
  ],
} as const;
