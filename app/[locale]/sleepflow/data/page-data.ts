import type { AccentName } from '../constants';

export const CDN_BASE = 'https://cdn.tinykit.app/sleepflow/v1.0.1';

// All 9 website locales now have dedicated localized WebP screenshots on R2.
export const SUPPORTED_SCREENSHOT_LOCALES = [
  'en',
  'zh',
  'ja',
  'ko',
  'es',
  'pt',
  'de',
  'fr',
  'ru',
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

export const HERO_BACKDROP_URL = `${CDN_BASE}/hero-backdrop.webp`;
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
    id: 'ai',
    slug: '01_ai.webp',
    tabKey: 'items.0.tab',
    titleKey: 'items.0.title',
    descKey: 'items.0.desc',
  },
  {
    id: 'sounds',
    slug: '02_sounds.webp',
    tabKey: 'items.1.tab',
    titleKey: 'items.1.title',
    descKey: 'items.1.desc',
  },
  {
    id: 'mixer',
    slug: '03_mixer.webp',
    tabKey: 'items.2.tab',
    titleKey: 'items.2.title',
    descKey: 'items.2.desc',
  },
  {
    id: 'timer',
    slug: '04_timer.webp',
    tabKey: 'items.3.tab',
    titleKey: 'items.3.title',
    descKey: 'items.3.desc',
  },
  {
    id: 'saved',
    slug: '05_saved.webp',
    tabKey: 'items.4.tab',
    titleKey: 'items.4.title',
    descKey: 'items.4.desc',
  },
];

export const ipadScreenshots: ScreenshotItem[] = [
  {
    id: 'ipad-sounds',
    slug: '01_sounds.webp',
    tabKey: 'ipadItems.0.tab',
    titleKey: 'ipadItems.0.title',
    descKey: 'ipadItems.0.desc',
  },
  {
    id: 'ipad-ai',
    slug: '02_ai.webp',
    tabKey: 'ipadItems.1.tab',
    titleKey: 'ipadItems.1.title',
    descKey: 'ipadItems.1.desc',
  },
  {
    id: 'ipad-mixer',
    slug: '03_mixer.webp',
    tabKey: 'ipadItems.2.tab',
    titleKey: 'ipadItems.2.title',
    descKey: 'ipadItems.2.desc',
  },
];

export const HERO_PREVIEW_SCREENS = [
  { id: 'mixer', slug: '03_mixer.webp', labelKey: 'previewTabs.mixer' },
  { id: 'ai', slug: '01_ai.webp', labelKey: 'previewTabs.ai' },
  { id: 'sounds', slug: '02_sounds.webp', labelKey: 'previewTabs.sounds' },
] as const;

export interface FeatureItem {
  id: string;
  titleKey: string;
  descKey: string;
  accent: AccentName;
}

export const features: FeatureItem[] = [
  {
    id: 'ai',
    titleKey: '0.title',
    descKey: '0.description',
    accent: 'violet',
  },
  {
    id: 'mixer',
    titleKey: '1.title',
    descKey: '1.description',
    accent: 'indigo',
  },
  {
    id: 'timer',
    titleKey: '2.title',
    descKey: '2.description',
    accent: 'blue',
  },
  {
    id: 'saved',
    titleKey: '3.title',
    descKey: '3.description',
    accent: 'teal',
  },
  {
    id: 'baby',
    titleKey: '4.title',
    descKey: '4.description',
    accent: 'amber',
  },
  {
    id: 'pure',
    titleKey: '5.title',
    descKey: '5.description',
    accent: 'rose',
  },
];

export type SoundCategoryId =
  | 'all'
  | 'noise'
  | 'nature'
  | 'indoor'
  | 'travel'
  | 'baby'
  | 'music';

export interface SoundCatalogItem {
  id: string;
  category: Exclude<SoundCategoryId, 'all'>;
  requiresVIP?: boolean;
}

// Mirrors Sound.swift in the shipped iOS v1.0.1 app (21 sounds: 16 free, 5 Pro).
export const SOUND_CATALOG: SoundCatalogItem[] = [
  { id: 'white_noise', category: 'noise' },
  { id: 'pink_noise', category: 'noise' },
  { id: 'brown_noise', category: 'noise' },
  { id: 'gentle_rain', category: 'nature' },
  { id: 'light_rain', category: 'nature' },
  { id: 'heavy_rain', category: 'nature', requiresVIP: true },
  { id: 'thunder', category: 'nature' },
  { id: 'waves', category: 'nature', requiresVIP: true },
  { id: 'forest', category: 'nature', requiresVIP: true },
  { id: 'wind', category: 'nature' },
  { id: 'wind_in_trees', category: 'nature' },
  { id: 'birds', category: 'nature' },
  { id: 'crickets', category: 'nature' },
  { id: 'trickling_stream', category: 'nature' },
  { id: 'fan_low', category: 'indoor' },
  { id: 'fire', category: 'indoor', requiresVIP: true },
  { id: 'airplane_cabin', category: 'travel' },
  { id: 'train_distant', category: 'travel' },
  { id: 'hush_shh', category: 'baby' },
  { id: 'lullaby_basic', category: 'baby' },
  { id: 'soft_piano_loop', category: 'music', requiresVIP: true },
];

export const SOUND_CATEGORIES: SoundCategoryId[] = [
  'all',
  'noise',
  'nature',
  'indoor',
  'travel',
  'baby',
  'music',
];

export interface AIPresetConfig {
  id: string;
  index: number;
  audioTracks: [string, string, string];
  defaultVolumes: [number, number, number];
  waveform: number[];
}

export const AI_PRESETS: AIPresetConfig[] = [
  {
    id: 'tent-rain',
    index: 0,
    audioTracks: ['ai_tent_rain', 'gentle_rain', 'fire'],
    defaultVolumes: [74, 84, 48],
    waveform: [
      0.38, 0.62, 0.78, 0.55, 0.92, 0.48, 0.74, 0.96, 0.64, 0.52, 0.86, 0.42,
      0.7, 0.88, 0.58, 0.76, 0.62, 0.9, 0.5, 0.72,
    ],
  },
  {
    id: 'cabin-snowstorm',
    index: 1,
    audioTracks: ['ai_snow_cabin', 'wind_in_trees', 'soft_piano_loop'],
    defaultVolumes: [80, 62, 42],
    waveform: [
      0.48, 0.44, 0.68, 0.82, 0.54, 0.72, 0.88, 0.6, 0.46, 0.78, 0.94, 0.56,
      0.66, 0.8, 0.48, 0.7, 0.84, 0.52, 0.64, 0.44,
    ],
  },
  {
    id: 'sleeper-train',
    index: 2,
    audioTracks: ['train_distant', 'light_rain', 'brown_noise'],
    defaultVolumes: [78, 66, 36],
    waveform: [
      0.52, 0.6, 0.56, 0.72, 0.64, 0.58, 0.76, 0.68, 0.6, 0.74, 0.66, 0.58,
      0.78, 0.7, 0.62, 0.72, 0.64, 0.56, 0.7, 0.6,
    ],
  },
];

export const navItems = [
  { labelKey: 'items.0.label', href: '#screenshots' },
  { labelKey: 'items.1.label', href: '#ai' },
  { labelKey: 'items.2.label', href: '#features' },
  { labelKey: 'items.3.label', href: '#pricing' },
  { labelKey: 'items.4.label', href: '#faq' },
] as const;
