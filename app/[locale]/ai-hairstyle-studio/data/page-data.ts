export const CDN_BASE = 'https://cdn.tinykit.app/hairstyle/v1.1';

export const SUPPORTED_SCREENSHOT_LOCALES = [
  'en',
  'zh',
  'ja',
  'ko',
  'es',
  'pt',
  'de',
  'ru',
  'fr',
] as const;

export type ScreenshotLocale = (typeof SUPPORTED_SCREENSHOT_LOCALES)[number];
export type PortraitRegion = 'east' | 'west';

const EAST_ASIA_LOCALES = new Set(['zh', 'ja', 'ko']);

export function resolveScreenshotLocale(locale: string): ScreenshotLocale {
  return (SUPPORTED_SCREENSHOT_LOCALES as readonly string[]).includes(locale)
    ? (locale as ScreenshotLocale)
    : 'en';
}

export function getRegionForLocale(locale: string): PortraitRegion {
  return EAST_ASIA_LOCALES.has(locale) ? 'east' : 'west';
}

export function getScreenshotUrl(locale: string, slug: string): string {
  const imgLocale = resolveScreenshotLocale(locale);
  return `${CDN_BASE}/screenshots/${imgLocale}/${slug}`;
}

export function getPortraitUrl(name: string): string {
  return `${CDN_BASE}/portraits/${name}.webp`;
}

export function getOgImageUrl(locale: string): string {
  return `${CDN_BASE}/${
    getRegionForLocale(locale) === 'east' ? 'og-east-asia.jpg' : 'og-global.jpg'
  }`;
}

export interface ScreenshotItem {
  id: string;
  slug: string;
  tabKey: string;
  titleKey: string;
  descKey: string;
}

export const screenshots: ScreenshotItem[] = [
  {
    id: 'try-on',
    slug: 'screen-1.webp',
    tabKey: 'items.0.tab',
    titleKey: 'items.0.title',
    descKey: 'items.0.desc',
  },
  {
    id: 'ai-pick',
    slug: 'screen-2.webp',
    tabKey: 'items.1.tab',
    titleKey: 'items.1.title',
    descKey: 'items.1.desc',
  },
  {
    id: 'catalog',
    slug: 'screen-3.webp',
    tabKey: 'items.2.tab',
    titleKey: 'items.2.title',
    descKey: 'items.2.desc',
  },
  {
    id: 'men',
    slug: 'screen-4.webp',
    tabKey: 'items.3.tab',
    titleKey: 'items.3.title',
    descKey: 'items.3.desc',
  },
  {
    id: 'compare-save',
    slug: 'screen-5.webp',
    tabKey: 'items.4.tab',
    titleKey: 'items.4.title',
    descKey: 'items.4.desc',
  },
];

export interface LookPreset {
  id: string;
  imageName: string;
  swatch: string;
  labelKey: string;
}

export interface RegionPortraitSet {
  before: string;
  presets: LookPreset[];
}

export const WOMEN_PORTRAITS: Record<PortraitRegion, RegionPortraitSet> = {
  west: {
    before: 'west_female_before',
    presets: [
      {
        id: 'waves',
        imageName: 'west_female_waves',
        swatch: '#D3A16A',
        labelKey: 'presets.westWomen.waves',
      },
      {
        id: 'bob',
        imageName: 'west_female_bob',
        swatch: '#4B3228',
        labelKey: 'presets.westWomen.bob',
      },
      {
        id: 'rosegold',
        imageName: 'west_female_rosegold',
        swatch: '#D49A93',
        labelKey: 'presets.westWomen.rosegold',
      },
      {
        id: 'pixie',
        imageName: 'west_female_pixie',
        swatch: '#E8DCB8',
        labelKey: 'presets.westWomen.pixie',
      },
    ],
  },
  east: {
    before: 'east_female_before',
    presets: [
      {
        id: 'waves',
        imageName: 'east_female_waves',
        swatch: '#9F745B',
        labelKey: 'presets.eastWomen.waves',
      },
      {
        id: 'bob',
        imageName: 'east_female_bob',
        swatch: '#3F2B22',
        labelKey: 'presets.eastWomen.bob',
      },
      {
        id: 'rosegold',
        imageName: 'east_female_rosegold',
        swatch: '#C98A82',
        labelKey: 'presets.eastWomen.rosegold',
      },
      {
        id: 'wolf',
        imageName: 'east_female_wolf',
        swatch: '#5A463C',
        labelKey: 'presets.eastWomen.wolf',
      },
    ],
  },
};

export const MEN_PORTRAITS: Record<PortraitRegion, RegionPortraitSet> = {
  west: {
    before: 'west_male_before',
    presets: [
      {
        id: 'fade',
        imageName: 'west_male_fade',
        swatch: '#6E503F',
        labelKey: 'presets.westMen.fade',
      },
      {
        id: 'slick',
        imageName: 'west_male_slick',
        swatch: '#4B362C',
        labelKey: 'presets.westMen.slick',
      },
      {
        id: 'ash',
        imageName: 'west_male_ash',
        swatch: '#C5C3C0',
        labelKey: 'presets.westMen.ash',
      },
    ],
  },
  east: {
    before: 'east_male_before',
    presets: [
      {
        id: 'comma',
        imageName: 'east_male_comma',
        swatch: '#382B25',
        labelKey: 'presets.eastMen.comma',
      },
      {
        id: 'wolf',
        imageName: 'east_male_wolf',
        swatch: '#5C4D43',
        labelKey: 'presets.eastMen.wolf',
      },
      {
        id: 'buzz',
        imageName: 'east_male_buzz',
        swatch: '#2B2421',
        labelKey: 'presets.eastMen.buzz',
      },
    ],
  },
};

// Real hair color swatches sampled from hairStyle/constants/index.ts
export const HAIR_COLOR_SWATCHES = [
  '#0a0a0a',
  '#4a3728',
  '#a0522d',
  '#e6b88a',
  '#faf0be',
  '#e0bfb8',
  '#ffb6c1',
  '#800020',
  '#dda0dd',
  '#c0c0c0',
] as const;

export const navItems = [
  { labelKey: 'items.0.label', href: '#screenshots' },
  { labelKey: 'items.1.label', href: '#men' },
  { labelKey: 'items.2.label', href: '#features' },
  { labelKey: 'items.3.label', href: '#pricing' },
  { labelKey: 'items.4.label', href: '#faq' },
];
