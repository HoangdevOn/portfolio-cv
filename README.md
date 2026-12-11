# Portfolio — Vũ Đình Hoàng

Portfolio cá nhân của **Vũ Đình Hoàng** — Digital Marketing / Growth &
AI-Augmented Marketer, Hà Nội.

- **Live:** https://vudinhhoang.cv
- **Stack:** Next.js 14 (App Router) + React 18 + TypeScript (strict) +
  Tailwind CSS 3.4 + Framer Motion + lucide-react
- **SEO:** không dùng thư viện SEO ngoài — metadata + JSON-LD viết tay,
  `public/llms.txt`, `public/llms-full.txt`, IndexNow.

## Chạy local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build production
npm start        # chạy bản production
npm run lint
```

## Cấu trúc

```
src/
  app/
    globals.css   # Tailwind + biến theme sáng/tối + class tiện ích
    layout.tsx    # next/font/local (font tự host), metadata, JSON-LD, verification meta
    page.tsx      # 16 section
  fonts/          # woff2 tự host (OFL, từ google/fonts): Plus Jakarta Sans,
                  # Be Vietnam Pro, Playfair Display italic, JetBrains Mono —
                  # KHÔNG dùng next/font/google (Google thỉnh thoảng trả URL
                  # l/font?kit=... khiến build Next 14.2.18 crash)
public/
  avatar-hoang.png        # chân dung 1024x1024
  tiger-sugar-avatar.jpg  # logo Tiger Sugar 512x512
  dreamsky-avatar.jpg     # logo Dream Sky 512x512
  og-cover.jpg            # ảnh OG 1200x630
  favicon.ico             # favicon 64x64
  manifest.json
  llms.txt / llms-full.txt
  indexnow-key.txt        # key IndexNow (public)
```

## Thay ảnh chân dung

Ghi đè file `public/avatar-hoang.png` bằng ảnh mới (khuyên dùng ảnh vuông,
tối thiểu 1024x1024). Sau đó làm lại các tài sản dẫn xuất:

```bash
# favicon + og-cover dùng lại script PIL ở /tmp/make_assets.py
# (hoặc crop vuông 1024x1024 bằng công cụ bất kỳ rồi chạy lại script)
```

Ảnh gốc: `~/workspace/user/media_library/image/415508063_3765836947036228_1745936115696259245_n.jpg`
— chỉ lấy ảnh từ thư mục này, không dùng ảnh AI, không lấy từ artifact tĩnh.

## Đẩy GitHub

```bash
git init
git add .
git commit -m "Portfolio — Vũ Đình Hoàng"
# Tạo repo mới (trống) trên GitHub, rồi:
git remote add origin https://github.com/<username>/<repo>.git
git branch -M main
git push -u origin main
```

## Deploy Vercel

1. Vào [vercel.com/new](https://vercel.com/new) → **Import** repo GitHub vừa push.
2. Framework Preset: **Next.js** (tự nhận). Không cần biến môi trường.
3. Deploy. Vercel cấp domain `*.vercel.app` tạm.

## Trỏ DNS vudinhhoang.cv

1. Trên Vercel: Project → **Settings → Domains** → thêm `vudinhhoang.cv`
   (và `www.vudinhhoang.cv` nếu muốn) → Vercel hiện bản ghi cần trỏ.
2. Tại nhà đăng ký tên miền, trỏ:
   - Apex `vudinhhoang.cv`: bản ghi **A** `76.76.21.21` (hoặc CNAME theo
     hướng dẫn Vercel hiển thị — làm đúng theo màn hình Domains).
   - `www`: bản ghi **CNAME** → `cname.vercel-dns.com`.
3. Đợi DNS lan truyền, Vercel tự cấp SSL.

## SEO — mã verification

Chưa có mã thật — đang để trống. Khi có mã:

- **Google Search Console:** lấy mã verification, gắn
  `<meta name="google-site-verification" content="MÃ" />` trong
  `src/app/layout.tsx` (metadata `verification.google`).
- **Bing Webmaster:** tương tự với
  `<meta name="msvalidate.01" content="MÃ" />`
  (metadata `verification.other['msvalidate.01']`).
- Ghi mã vào `.env.example` làm mẫu (không commit mã thật vào `.env`).

## Ping IndexNow lúc deploy

Key nằm ở `public/indexnow-key.txt` (hiện tại):
`c4ac73131d9c7891c96f302f502a3cd5`

Sau mỗi lần deploy / cập nhật nội dung, ping Bing + Yandex:

```bash
KEY=$(cat public/indexnow-key.txt)
curl "https://www.bing.com/indexnow?url=https://vudinhhoang.cv/&key=${KEY}"
curl "https://yandex.com/indexnow?url=https://vudinhhoang.cv/&key=${KEY}"
```

(Có thể ping thêm danh sách URL từng section, ví dụ
`https://vudinhhoang.cv/#kinh-nghiem` — IndexNow chấp nhận URL đầy đủ.)

## Ghi chú đang chờ

- **sameAs:** cần anh cung cấp link LinkedIn / Behance / Facebook cá nhân
  để gắn vào JSON-LD (Person) trong `layout.tsx`. Hiện chưa có link thật —
  không bịa.
- **Ảnh bìa fanpage:** 2 ảnh bìa (Dream Sky, KG Fashion) đang chờ file thật.
  Mockup hiện tại dùng CSS/gradient + logo thật (`tiger-sugar-avatar.jpg`,
  `dreamsky-avatar.jpg`). Khi có file ảnh bìa, thay vào `public/` và cập
  nhật component Works.
- **Gmail:** đang khóa sau lead-gate — không ghi Gmail thô trong
  `llms.txt` / `llms-full.txt` hay bất kỳ file public nào. Email chỉ hiện
  sau khi khách gửi form liên hệ. Gmail website lưu dạng Base64 trong
  `src/lib/email.ts` (không ghi thô trong code hay README).
- **Lead-gate gửi lead qua mailto (giới hạn đã biết):** khi form submit hợp
  lệ, site mở app mail của người điền với thư gửi tới Hoàng (subject
  `Lead mới từ portfolio — [Họ tên]`, body gồm tên / SĐT / công ty) — lead
  chỉ về inbox khi người điền bấm **Gửi** trong app mail của họ, vì site
  không có backend. Nếu muốn lead tự động về inbox mà không cần người điền
  bấm gửi, gắn **Formspree (miễn phí)** sau: tạo form trên formspree.io,
  thay `handleSubmit` trong `src/components/LeadGate.tsx` bằng `fetch`
  POST tới endpoint Formspree rồi mới mở khóa email.

## Phase 2 (đã hoãn)

- Blog và trang case-study chi tiết — chưa làm trong đợt này.
