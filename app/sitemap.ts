import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Served at /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date('2026-12-22'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
