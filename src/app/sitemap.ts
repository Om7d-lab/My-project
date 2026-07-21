import type { MetadataRoute } from 'next';
import { allDishes } from '@/data/menu';
import { locations } from '@/data/locations';
import { posts } from '@/data/journal';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();

  const staticPaths = [
    '',
    '/menu',
    '/our-story',
    '/locations',
    '/reservations',
    '/events',
    '/private-dining',
    '/gift-cards',
    '/capri-circle',
    '/journal',
    '/careers',
    '/contact',
    '/faq',
    '/privacy-policy',
    '/terms',
    '/cookie-policy',
    '/refund-delivery',
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: p === '' ? 1 : 0.7,
  }));

  const dishPaths = allDishes.map((d) => ({
    url: `${base}/menu/${d.id}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const locationPaths = locations.map((l) => ({
    url: `${base}/locations/${l.id}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const postPaths = posts.map((p) => ({
    url: `${base}/journal/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }));

  return [...staticPaths, ...dishPaths, ...locationPaths, ...postPaths];
}
