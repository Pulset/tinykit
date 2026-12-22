import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'zh', 'ja', 'es', 'pt', 'de', 'ru', 'ko', 'fr'],

  // Used when no locale matches
  defaultLocale: 'en',
  
  // Don't use a prefix for the default locale
  localePrefix: 'as-needed'
});

export const LOCALE_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
  { code: 'de', label: 'DE' },
  { code: 'ru', label: 'RU' },
  { code: 'fr', label: 'FR' },
] as const;

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
