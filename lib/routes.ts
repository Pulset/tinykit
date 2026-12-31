import { ALL_LOCALES, getAbsoluteUrl, type AppLocale } from './seo';

export interface SiteRouteConfig {
  path: string;
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  lastModified: string;
  locales: readonly AppLocale[];
}

export const SITE_ROUTES: readonly SiteRouteConfig[] = [
  // Homepage
  {
    path: '',
    priority: 1.0,
    changeFrequency: 'daily',
    lastModified: '2026-12-31',
    locales: ALL_LOCALES,
  },
  // Product landing pages (all 9 locales)
  {
    path: '/toothtrail',
    priority: 0.9,
    changeFrequency: 'weekly',
    lastModified: '2026-12-31',
    locales: ALL_LOCALES,
  },
  {
    path: '/file-sortify',
    priority: 0.9,
    changeFrequency: 'weekly',
    lastModified: '2026-12-20',
    locales: ALL_LOCALES,
  },
  {
    path: '/ai-hairstyle-studio',
    priority: 0.9,
    changeFrequency: 'weekly',
    lastModified: '2026-12-21',
    locales: ALL_LOCALES,
  },
  {
    path: '/sleepflow',
    priority: 0.9,
    changeFrequency: 'weekly',
    lastModified: '2026-12-22',
    locales: ALL_LOCALES,
  },
  {
    path: '/tidytally',
    priority: 0.9,
    changeFrequency: 'weekly',
    lastModified: '2026-12-20',
    locales: ALL_LOCALES,
  },
  // Legal pages — only list locales with genuinely localized legal copy
  {
    path: '/file-sortify/privacy',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2025-10-28',
    locales: ['en'],
  },
  {
    path: '/file-sortify/terms',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-12-19',
    locales: ['en'],
  },
  {
    path: '/ai-hairstyle-studio/privacy',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2025-12-18',
    locales: ['en'],
  },
  {
    path: '/ai-hairstyle-studio/terms',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2025-12-27',
    locales: ['en'],
  },
  {
    path: '/sleepflow/privacy',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-06-22',
    locales: ['en', 'zh'],
  },
  {
    path: '/sleepflow/terms',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-06-22',
    locales: ['en', 'zh'],
  },
  {
    path: '/tidytally/privacy',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-12-08',
    locales: ['en'],
  },
  {
    path: '/tidytally/terms',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-12-08',
    locales: ['en'],
  },
  {
    path: '/toothtrail/privacy',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-12-31',
    locales: ['en', 'zh'],
  },
  {
    path: '/toothtrail/terms',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-12-31',
    locales: ['en', 'zh'],
  },
];

export function getAllIndexableUrls(): string[] {
  const urls: string[] = [];
  for (const route of SITE_ROUTES) {
    for (const locale of route.locales) {
      urls.push(getAbsoluteUrl(route.path, locale));
    }
  }
  return urls;
}
