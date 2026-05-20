import type { MetadataRoute } from 'next';
import { getNewsItems, getAllEvents } from '@/lib/monday/client';
import { SERVICES } from '@/lib/services';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.cherokee.org';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [news, events] = await Promise.all([getNewsItems(200), getAllEvents()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/news`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/events`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/government`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/government/executive`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/government/legislative`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/government/judicial`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/culture`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/visit`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/employment`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((svc) => ({
    url: `${BASE_URL}/services/${svc.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const newsRoutes: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${BASE_URL}/news/${item.id}`,
    lastModified: item.publishDate,
    changeFrequency: 'never' as const,
    priority: 0.5,
  }));

  const eventRoutes: MetadataRoute.Sitemap = events.map((event) => ({
    url: `${BASE_URL}/events/${event.id}`,
    lastModified: event.eventDate,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...serviceRoutes, ...newsRoutes, ...eventRoutes];
}
