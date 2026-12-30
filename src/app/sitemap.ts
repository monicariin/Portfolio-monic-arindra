import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/portfolio';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date('2026-12-30'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
