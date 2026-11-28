import type { MetadataRoute } from 'next';
import { soins } from '@/lib/soins';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', 'soins/', 'technologies/', 'le-cabinet/', 'contact/'];
  return [
    ...pages.map((p) => ({ url: `${site.url}/${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.8 })),
    ...soins.map((s) => ({ url: `${site.url}/soins/${s.slug}/`, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
