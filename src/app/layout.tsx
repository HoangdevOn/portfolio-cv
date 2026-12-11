// Root layout: 4 font tự host (next/font/local, woff2 OFL từ google/fonts),
// metadata đầy đủ, geo meta thủ công,
// JSON-LD entity graph (schema-dts Graph), script chống FOUC, Analytics + SpeedInsights.
// LƯU Ý: KHÔNG dùng next/font/google — Google Fonts thỉnh thoảng trả URL
// `fonts.gstatic.com/l/font?kit=...` (không có đuôi .woff2) cho Playfair Display
// italic khiến loader của Next 14.2.18 crash (regex lấy extension trả null).
// Self-host khử hoàn toàn phụ thuộc mạng lúc build, font giữ nguyên bản gốc.
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import type {
  BreadcrumbList,
  FAQPage,
  Graph,
  HowTo,
  Person,
  ProfilePage,
  WebSite,
} from 'schema-dts';
import { FAQ } from '@/data/faq';
import { PROCESS } from '@/data/process';
import { SAME_AS } from '@/data/site';
import './globals.css';

const jakarta = localFont({
  src: '../fonts/plus-jakarta-sans.woff2',
  weight: '400 800',
  variable: '--font-jakarta',
  display: 'swap',
});

const beVn = localFont({
  src: [
    { path: '../fonts/be-vietnam-pro-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/be-vietnam-pro-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/be-vietnam-pro-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/be-vietnam-pro-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-be-vn',
  display: 'swap',
});

const playfair = localFont({
  src: '../fonts/playfair-display-italic.woff2',
  weight: '500 600',
  style: 'italic',
  variable: '--font-playfair',
  display: 'swap',
});

const jbMono = localFont({
  src: '../fonts/jetbrains-mono.woff2',
  weight: '400 700',
  variable: '--font-jbmono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Vũ Đình Hoàng — Digital Marketing • Tăng trưởng bằng Data + AI',
    template: '%s | Vũ Đình Hoàng',
  },
  description:
    'Digital Marketer 4 năm kinh nghiệm tại Hà Nội — Paid Ads đa kênh, Shopee / TikTok Shop, Zalo OA và AI Agent. Tăng trưởng bằng Data + AI.',
  keywords: [
    'Vũ Đình Hoàng',
    'Digital Marketing',
    'Growth Marketer',
    'Paid Ads',
    'Shopee',
    'TikTok Shop',
    'Zalo OA',
    'AI Agent',
    'Hà Nội',
  ],
  metadataBase: new URL('https://vudinhhoang.cv'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://vudinhhoang.cv',
    siteName: 'Vũ Đình Hoàng — Portfolio',
    images: [
      {
        url: '/og-cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Vũ Đình Hoàng — Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      'max-image-preview': 'large',
    },
  },
  verification: {
    // TODO: gắn mã Search Console / Bing sau khi có mã xác minh.
    google: '',
    other: {},
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eaf6ff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a1628' },
  ],
};

// ------------------------------------------------------------------
// JSON-LD entity graph — @id neo thống nhất:
//   #person / #website / #profilepage / #faq / #howto / #breadcrumbs
// FAQ dùng NGUYÊN VĂN 6 đáp án từ src/data/faq.ts (import trực tiếp).
// HowTo dùng 5 bước từ src/data/process.ts.
// ------------------------------------------------------------------
const person: Person = {
  '@type': 'Person',
  '@id': 'https://vudinhhoang.cv/#person',
  name: 'Vũ Đình Hoàng',
  jobTitle: 'Digital Marketing / Growth & AI-Augmented Marketer',
  worksFor: {
    '@type': 'Organization',
    name: 'Công ty CP Tư vấn & Đào tạo Giáo dục Dream Sky',
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'Đại học Lâm Nghiệp',
  },
  knowsAbout: ['Paid Ads', 'Shopee', 'TikTok Shop', 'Zalo OA', 'AI Agent', 'E-Commerce'],
  image: 'https://vudinhhoang.cv/avatar-hoang.png',
  url: 'https://vudinhhoang.cv',
  // TODO: cần anh cung cấp link LinkedIn/Behance/Facebook cá nhân — xem SAME_AS trong src/data/site.ts.
  sameAs: SAME_AS,
};

const profilePage: ProfilePage = {
  '@type': 'ProfilePage',
  '@id': 'https://vudinhhoang.cv/#profilepage',
  mainEntity: { '@id': 'https://vudinhhoang.cv/#person' },
};

const website: WebSite = {
  '@type': 'WebSite',
  '@id': 'https://vudinhhoang.cv/#website',
  name: 'Vũ Đình Hoàng — Portfolio',
  url: 'https://vudinhhoang.cv',
  inLanguage: 'vi',
};

const faqPage: FAQPage = {
  '@type': 'FAQPage',
  '@id': 'https://vudinhhoang.cv/#faq',
  mainEntity: FAQ.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

const breadcrumbs: BreadcrumbList = {
  '@type': 'BreadcrumbList',
  '@id': 'https://vudinhhoang.cv/#breadcrumbs',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://vudinhhoang.cv/',
    },
  ],
};

const howTo: HowTo = {
  '@type': 'HowTo',
  '@id': 'https://vudinhhoang.cv/#howto',
  name: 'Cách làm việc — 5 bước, không làm mò',
  step: PROCESS.steps.map((step) => ({
    '@type': 'HowToStep',
    name: step.title,
    text: `${step.title} — Đầu ra: ${step.output}`,
  })),
};

const jsonLd: Graph = {
  '@context': 'https://schema.org',
  '@graph': [profilePage, person, website, faqPage, breadcrumbs, howTo],
};

// Script chống FOUC: đọc localStorage key "portfolio-theme", nếu không có thì
// dùng prefers-color-scheme, set data-theme trước khi paint.
const themeScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="vi"
      data-theme="light"
      suppressHydrationWarning
      className={`${jakarta.variable} ${beVn.variable} ${playfair.variable} ${jbMono.variable}`}
    >
      <head>
        <meta name="geo.region" content="VN-HN" />
        <meta name="geo.placename" content="Hà Nội" />
        <meta name="ICBM" content="21.0278, 105.8342" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-screen font-sans">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
