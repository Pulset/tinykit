export const navItems = [
  { labelKey: 'items.0.label', href: '#workspace' },
  { labelKey: 'items.1.label', href: '#features' },
  { labelKey: 'items.2.label', href: '#screenshots' },
  { labelKey: 'items.3.label', href: '#privacy' },
  { labelKey: 'items.4.label', href: '#pricing' },
  { labelKey: 'items.5.label', href: '#faq' },
] as const;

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

export const SCREENSHOT_CDN_BASE =
  'https://cdn.tinykit.app/file-sortify/v1.1/screenshots';

export function resolveScreenshotLocale(locale: string): ScreenshotLocale {
  return (SUPPORTED_SCREENSHOT_LOCALES as readonly string[]).includes(locale)
    ? (locale as ScreenshotLocale)
    : 'en';
}

export function getScreenshotUrl(locale: string, slug: string): string {
  const imgLocale = resolveScreenshotLocale(locale);
  return `${SCREENSHOT_CDN_BASE}/${imgLocale}/${slug}`;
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
    id: 'auto-sort',
    slug: '01-auto-sort-downloads.webp',
    tabKey: 'items.0.tab',
    titleKey: 'items.0.title',
    descKey: 'items.0.description',
  },
  {
    id: 'monitoring',
    slug: '02-realtime-monitoring.webp',
    tabKey: 'items.1.tab',
    titleKey: 'items.1.title',
    descKey: 'items.1.description',
  },
  {
    id: 'rules',
    slug: '03-custom-rules.webp',
    tabKey: 'items.2.tab',
    titleKey: 'items.2.title',
    descKey: 'items.2.description',
  },
  {
    id: 'undo',
    slug: '04-undo-history.webp',
    tabKey: 'items.3.tab',
    titleKey: 'items.3.title',
    descKey: 'items.3.description',
  },
  {
    id: 'dashboard',
    slug: '05-local-privacy-dashboard.webp',
    tabKey: 'items.4.tab',
    titleKey: 'items.4.title',
    descKey: 'items.4.description',
  },
];

export type DemoCategoryKey =
  | 'images'
  | 'documents'
  | 'archives'
  | 'media'
  | 'designCode';

export interface DemoFile {
  id: string;
  name: string;
  ext: string;
  category: DemoCategoryKey;
  folderNameEn: string;
}

export const demoDownloadsQueue: DemoFile[] = [
  {
    id: 'dl-1',
    name: 'Q4_Invoice_2026.pdf',
    ext: '.pdf',
    category: 'documents',
    folderNameEn: 'Documents',
  },
  {
    id: 'dl-2',
    name: 'Screenshot_2026-12-19.png',
    ext: '.png',
    category: 'images',
    folderNameEn: 'Images',
  },
  {
    id: 'dl-3',
    name: 'Client_Assets_Pack.zip',
    ext: '.zip',
    category: 'archives',
    folderNameEn: 'Archives',
  },
  {
    id: 'dl-4',
    name: 'Product_Demo_4K.mov',
    ext: '.mov',
    category: 'media',
    folderNameEn: 'Video',
  },
  {
    id: 'dl-5',
    name: 'Landing_Redesign.fig',
    ext: '.fig',
    category: 'designCode',
    folderNameEn: 'Design',
  },
  {
    id: 'dl-6',
    name: 'IMG_4821.heic',
    ext: '.heic',
    category: 'images',
    folderNameEn: 'Images',
  },
  {
    id: 'dl-7',
    name: 'Contract_Signed.docx',
    ext: '.docx',
    category: 'documents',
    folderNameEn: 'Documents',
  },
  {
    id: 'dl-8',
    name: 'Homebrew_Tools.dmg',
    ext: '.dmg',
    category: 'archives',
    folderNameEn: 'Archives',
  },
  {
    id: 'dl-9',
    name: 'Podcast_Episode_12.mp3',
    ext: '.mp3',
    category: 'media',
    folderNameEn: 'Audio',
  },
  {
    id: 'dl-10',
    name: 'sort_rules.json',
    ext: '.json',
    category: 'designCode',
    folderNameEn: 'Code',
  },
];

export const demoIncomingDownloads: DemoFile[] = [
  {
    id: 'inc-1',
    name: 'Flight_Receipt_SFO.pdf',
    ext: '.pdf',
    category: 'documents',
    folderNameEn: 'Documents',
  },
  {
    id: 'inc-2',
    name: 'Studio_Photo_Raw.png',
    ext: '.png',
    category: 'images',
    folderNameEn: 'Images',
  },
  {
    id: 'inc-3',
    name: 'Release_v1.1.0.zip',
    ext: '.zip',
    category: 'archives',
    folderNameEn: 'Archives',
  },
  {
    id: 'inc-4',
    name: 'UI_Icon_Set.fig',
    ext: '.fig',
    category: 'designCode',
    folderNameEn: 'Design',
  },
];

export const DEMO_CATEGORY_ORDER: DemoCategoryKey[] = [
  'documents',
  'images',
  'archives',
  'media',
  'designCode',
];

export interface DemoRuleCard {
  id: DemoCategoryKey;
  extensions: string[];
}

export const defaultDemoRules: DemoRuleCard[] = [
  {
    id: 'images',
    extensions: ['.jpg', '.jpeg', '.png', '.heic', '.webp', '.svg', '.gif'],
  },
  {
    id: 'documents',
    extensions: ['.pdf', '.docx', '.doc', '.txt', '.md', '.pages', '.xlsx'],
  },
  {
    id: 'media',
    extensions: ['.mp4', '.mov', '.mkv', '.mp3', '.wav', '.m4a'],
  },
  {
    id: 'archives',
    extensions: ['.zip', '.rar', '.7z', '.tar', '.gz', '.dmg'],
  },
  {
    id: 'designCode',
    extensions: ['.fig', '.sketch', '.psd', '.ts', '.tsx', '.py', '.json'],
  },
];
