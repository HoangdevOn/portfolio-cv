// Sitemap — homepage + các anchor section.
import type { MetadataRoute } from 'next';

const BASE_URL = 'https://vudinhhoang.cv';

const SECTION_ANCHORS = ['#about', '#experience', '#projects', '#process', '#toolbox', '#agent', '#faq', '#contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...SECTION_ANCHORS.map((anchor) => ({
      url: `${BASE_URL}/${anchor}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
