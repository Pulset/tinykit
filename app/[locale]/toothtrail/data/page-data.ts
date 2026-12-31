export const CDN_BASE = 'https://cdn.tinykit.app/toothtrail/v1.0.0';

export const SUPPORTED_SCREENSHOT_LOCALES = [
  'en',
  'zh',
  'ja',
  'ko',
  'de',
  'fr',
  'es',
  'pt',
] as const;

export type ScreenshotLocale = (typeof SUPPORTED_SCREENSHOT_LOCALES)[number];

export function resolveScreenshotLocale(locale: string): ScreenshotLocale {
  return (SUPPORTED_SCREENSHOT_LOCALES as readonly string[]).includes(locale)
    ? (locale as ScreenshotLocale)
    : 'en';
}

export function getScreenshotUrl(locale: string, slug: string): string {
  const imgLocale = resolveScreenshotLocale(locale);
  return `${CDN_BASE}/screenshots/${imgLocale}/${slug}`;
}

export function getRawScreenUrl(locale: string, slug: string): string {
  const imgLocale = resolveScreenshotLocale(locale);
  return `${CDN_BASE}/raw/${imgLocale}/${slug}`;
}

export function getIpadScreenshotUrl(locale: string, slug: string): string {
  const ipadLocale = locale === 'zh' ? 'zh' : 'en';
  return `${CDN_BASE}/ipad/${ipadLocale}/${slug}`;
}

export const OG_IMAGE_URL = `${CDN_BASE}/og-image.jpg`;

export interface ScreenshotItem {
  id: string;
  slug: string;
  tabKey: string;
  titleKey: string;
  descKey: string;
}

export const screenshots: ScreenshotItem[] = [
  {
    id: 'map',
    slug: '01_dental_map.webp',
    tabKey: 'items.0.tab',
    titleKey: 'items.0.title',
    descKey: 'items.0.desc',
  },
  {
    id: 'timemachine',
    slug: '02_time_machine.webp',
    tabKey: 'items.1.tab',
    titleKey: 'items.1.title',
    descKey: 'items.1.desc',
  },
  {
    id: 'detail',
    slug: '03_tooth_detail.webp',
    tabKey: 'items.2.tab',
    titleKey: 'items.2.title',
    descKey: 'items.2.desc',
  },
  {
    id: 'pdf',
    slug: '04_dentist_pdf.webp',
    tabKey: 'items.3.tab',
    titleKey: 'items.3.title',
    descKey: 'items.3.desc',
  },
  {
    id: 'privacy',
    slug: '05_privacy_global.webp',
    tabKey: 'items.4.tab',
    titleKey: 'items.4.title',
    descKey: 'items.4.desc',
  },
];

export const HERO_PREVIEW_SCREENS = [
  { id: 'map', slug: '01_dental_map.webp', labelKey: 'previewTabs.map' },
  { id: 'detail', slug: '03_tooth_detail.webp', labelKey: 'previewTabs.detail' },
  { id: 'pdf', slug: '04_dentist_pdf.webp', labelKey: 'previewTabs.pdf' },
] as const;

export interface TreatmentStateItem {
  id:
    | 'watch'
    | 'filling'
    | 'rootCanal'
    | 'crown'
    | 'missing'
    | 'implant'
    | 'bridge'
    | 'braces'
    | 'aligner';
  tint: string;
  softBg: string;
  borderTint: string;
  scope: 'tooth' | 'arch';
}

// Mirrors TreatmentType.swift tint colors in ToothTrail v1.0.0.
export const TREATMENT_STATES: readonly TreatmentStateItem[] = [
  {
    id: 'watch',
    tint: '#D98E1A',
    softBg: 'rgba(240, 166, 41, 0.12)',
    borderTint: 'rgba(240, 166, 41, 0.30)',
    scope: 'tooth',
  },
  {
    id: 'filling',
    tint: '#2C7ACC',
    softBg: 'rgba(77, 158, 235, 0.12)',
    borderTint: 'rgba(77, 158, 235, 0.30)',
    scope: 'tooth',
  },
  {
    id: 'rootCanal',
    tint: '#D96623',
    softBg: 'rgba(242, 115, 46, 0.12)',
    borderTint: 'rgba(242, 115, 46, 0.30)',
    scope: 'tooth',
  },
  {
    id: 'crown',
    tint: '#B58D2D',
    softBg: 'rgba(204, 168, 82, 0.14)',
    borderTint: 'rgba(204, 168, 82, 0.34)',
    scope: 'tooth',
  },
  {
    id: 'missing',
    tint: '#6B7280',
    softBg: 'rgba(143, 148, 163, 0.14)',
    borderTint: 'rgba(143, 148, 163, 0.30)',
    scope: 'tooth',
  },
  {
    id: 'implant',
    tint: '#4B6B8F',
    softBg: 'rgba(97, 133, 173, 0.14)',
    borderTint: 'rgba(97, 133, 173, 0.30)',
    scope: 'tooth',
  },
  {
    id: 'bridge',
    tint: '#6D68B2',
    softBg: 'rgba(138, 133, 199, 0.14)',
    borderTint: 'rgba(138, 133, 199, 0.30)',
    scope: 'tooth',
  },
  {
    id: 'braces',
    tint: '#52708F',
    softBg: 'rgba(107, 140, 173, 0.14)',
    borderTint: 'rgba(107, 140, 173, 0.30)',
    scope: 'arch',
  },
  {
    id: 'aligner',
    tint: '#2494B2',
    softBg: 'rgba(82, 194, 224, 0.14)',
    borderTint: 'rgba(82, 194, 224, 0.30)',
    scope: 'arch',
  },
] as const;

export interface NumberingSampleTooth {
  id: string;
  universal: string;
  fdi: string;
  stateKey: string;
  tint: string;
}

export const NUMBERING_SAMPLES: readonly NumberingSampleTooth[] = [
  {
    id: 'molar36',
    universal: '#19',
    fdi: '36',
    stateKey: 'rootCanalCrown',
    tint: '#D96623',
  },
  {
    id: 'molar16',
    universal: '#3',
    fdi: '16',
    stateKey: 'implant',
    tint: '#4B6B8F',
  },
  {
    id: 'premolar24',
    universal: '#12',
    fdi: '24',
    stateKey: 'bridge',
    tint: '#6D68B2',
  },
  {
    id: 'wisdom38',
    universal: '#17',
    fdi: '38',
    stateKey: 'missing',
    tint: '#6B7280',
  },
] as const;

export const navItems = [
  { labelKey: 'items.0.label', href: '#screenshots' },
  { labelKey: 'items.1.label', href: '#states' },
  { labelKey: 'items.2.label', href: '#features' },
  { labelKey: 'items.3.label', href: '#privacy' },
  { labelKey: 'items.4.label', href: '#pricing' },
  { labelKey: 'items.5.label', href: '#faq' },
] as const;
