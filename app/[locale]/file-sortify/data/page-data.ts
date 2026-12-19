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

export function resolveScreenshotLocale(locale: string): ScreenshotLocale {
  return (SUPPORTED_SCREENSHOT_LOCALES as readonly string[]).includes(locale)
    ? (locale as ScreenshotLocale)
    : 'en';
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
  size: string;
  category: DemoCategoryKey;
  addedJustNow?: boolean;
}

export type DemoFolderId = 'downloads' | 'desktop';

export const demoFolderFiles: Record<DemoFolderId, DemoFile[]> = {
  downloads: [
    {
      id: 'dl-1',
      name: 'Q4_Invoice_2026.pdf',
      ext: '.pdf',
      size: '428 KB',
      category: 'documents',
    },
    {
      id: 'dl-2',
      name: 'Screenshot_2026-12-19.png',
      ext: '.png',
      size: '1.8 MB',
      category: 'images',
    },
    {
      id: 'dl-3',
      name: 'Client_Assets_Pack.zip',
      ext: '.zip',
      size: '42.6 MB',
      category: 'archives',
    },
    {
      id: 'dl-4',
      name: 'Product_Demo_4K.mov',
      ext: '.mov',
      size: '128 MB',
      category: 'media',
    },
    {
      id: 'dl-5',
      name: 'Landing_Redesign.fig',
      ext: '.fig',
      size: '9.4 MB',
      category: 'designCode',
    },
    {
      id: 'dl-6',
      name: 'IMG_4821.heic',
      ext: '.heic',
      size: '3.2 MB',
      category: 'images',
    },
    {
      id: 'dl-7',
      name: 'Contract_Signed.docx',
      ext: '.docx',
      size: '215 KB',
      category: 'documents',
    },
    {
      id: 'dl-8',
      name: 'Homebrew_Tools.dmg',
      ext: '.dmg',
      size: '64.1 MB',
      category: 'archives',
    },
    {
      id: 'dl-9',
      name: 'Podcast_Episode_12.mp3',
      ext: '.mp3',
      size: '24.8 MB',
      category: 'media',
    },
    {
      id: 'dl-10',
      name: 'sort_rules.json',
      ext: '.json',
      size: '14 KB',
      category: 'designCode',
    },
  ],
  desktop: [
    {
      id: 'dk-1',
      name: 'Screen_Shot_10.42.png',
      ext: '.png',
      size: '2.1 MB',
      category: 'images',
    },
    {
      id: 'dk-2',
      name: 'Tax_Summary_2026.pdf',
      ext: '.pdf',
      size: '612 KB',
      category: 'documents',
    },
    {
      id: 'dk-3',
      name: 'Keynote_Slides_Final.pptx',
      ext: '.pptx',
      size: '18.3 MB',
      category: 'documents',
    },
    {
      id: 'dk-4',
      name: 'Backup_Dec.tar.gz',
      ext: '.tar.gz',
      size: '84.0 MB',
      category: 'archives',
    },
    {
      id: 'dk-5',
      name: 'Hero_Banner_v3.svg',
      ext: '.svg',
      size: '186 KB',
      category: 'images',
    },
    {
      id: 'dk-6',
      name: 'AppRouter.tsx',
      ext: '.tsx',
      size: '8 KB',
      category: 'designCode',
    },
  ],
};

export const demoIncomingDownloads: DemoFile[] = [
  {
    id: 'inc-1',
    name: 'Flight_Receipt_SFO.pdf',
    ext: '.pdf',
    size: '192 KB',
    category: 'documents',
    addedJustNow: true,
  },
  {
    id: 'inc-2',
    name: 'Studio_Photo_Raw.png',
    ext: '.png',
    size: '4.6 MB',
    category: 'images',
    addedJustNow: true,
  },
  {
    id: 'inc-3',
    name: 'Release_v1.1.0.zip',
    ext: '.zip',
    size: '16.2 MB',
    category: 'archives',
    addedJustNow: true,
  },
  {
    id: 'inc-4',
    name: 'UI_Icon_Set.fig',
    ext: '.fig',
    size: '5.1 MB',
    category: 'designCode',
    addedJustNow: true,
  },
];

export const DEMO_CATEGORY_ORDER: DemoCategoryKey[] = [
  'documents',
  'images',
  'archives',
  'media',
  'designCode',
];
