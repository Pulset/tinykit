import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_ROUTES } from '@/lib/routes';
import { getAbsoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultLocale = routing.defaultLocale;
  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const { path, priority, changeFrequency, lastModified, locales } of SITE_ROUTES) {
    const languages: Record<string, string> | undefined =
      locales.length > 1
        ? {
            'x-default': getAbsoluteUrl(path, defaultLocale),
            ...Object.fromEntries(
              locales.map((loc) => [loc, getAbsoluteUrl(path, loc)]),
            ),
          }
        : undefined;

    for (const locale of locales) {
      sitemapEntries.push({
        url: getAbsoluteUrl(path, locale),
        lastModified: new Date(lastModified),
        changeFrequency,
        priority,
        ...(languages ? { alternates: { languages } } : {}),
      });
    }
  }

  return sitemapEntries;
}
