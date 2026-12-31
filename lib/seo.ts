import { routing } from '../i18n/routing';

export const SITE_HOST = 'www.tinykit.app';
export const SITE_URL = `https://${SITE_HOST}`;
export const ORG_SCHEMA_ID = `${SITE_URL}/#organization`;
export const WEBSITE_SCHEMA_ID = `${SITE_URL}/#website`;
export const TWITTER_SITE = '@tinykitapp';
export const TWITTER_CREATOR = '@GeekfanBo';
export const TWITTER_URL = 'https://x.com/tinykitapp';
export const SUPPORT_EMAIL = 'support@tinykit.app';

export const APP_STORE_IDS = {
  'file-sortify': '6754158420',
  'ai-hairstyle-studio': '6756533779',
  sleepflow: '6777714786',
  tidytally: '6844449822',
  toothtrail: '6854523157',
} as const;

export type AppStoreProductSlug = keyof typeof APP_STORE_IDS;

export function getAppStoreUrl(
  product: AppStoreProductSlug,
  storefront?: string,
): string {
  const id = APP_STORE_IDS[product];
  return storefront
    ? `https://apps.apple.com/${storefront}/app/id${id}`
    : `https://apps.apple.com/app/id${id}`;
}

export type AppLocale = (typeof routing.locales)[number];

export const ALL_LOCALES: readonly AppLocale[] = routing.locales;

export const OG_LOCALE_MAP: Record<AppLocale, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
  es: 'es_ES',
  pt: 'pt_BR',
  de: 'de_DE',
  ru: 'ru_RU',
  ko: 'ko_KR',
  fr: 'fr_FR',
};

export function getOgLocale(locale: string): string {
  return OG_LOCALE_MAP[locale as AppLocale] ?? 'en_US';
}

export function getLocalizedPath(path: string, locale: string): string {
  const normalized = path === '/' ? '' : path;
  if (locale === routing.defaultLocale) {
    return normalized || '/';
  }
  return `/${locale}${normalized}`;
}

export function getAbsoluteUrl(path: string, locale: string): string {
  const localized = getLocalizedPath(path, locale);
  return `${SITE_URL}${localized === '/' ? '' : localized}`;
}

/**
 * Builds canonical + hreflang alternates.
 * When a page is only translated for a subset of locales (e.g. legal pages),
 * untranslated locales canonicalize to the default English page to avoid
 * duplicate-content penalties while still remaining accessible.
 */
export function buildLocaleAlternates(
  path: string,
  currentLocale: string,
  availableLocales: readonly AppLocale[] = ALL_LOCALES,
): { canonical: string; languages: Record<string, string> } {
  const effectiveLocale = availableLocales.includes(currentLocale as AppLocale)
    ? currentLocale
    : routing.defaultLocale;

  const languages: Record<string, string> = {
    'x-default': getLocalizedPath(path, routing.defaultLocale),
  };

  for (const loc of availableLocales) {
    languages[loc] = getLocalizedPath(path, loc);
  }

  return {
    canonical: getLocalizedPath(path, effectiveLocale),
    languages,
  };
}
