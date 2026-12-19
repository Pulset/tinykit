export interface SiteConfig {
  title: string;
  url: string;
  author: string;
  email: string;
  logo: string;
  stats: {
    happyUsers: string;
    rating: number;
  };
}

export interface ProductConfig {
  appStoreUrl: string;
  demoVideoUrl: string;
  version: string;
  minMacOS: string;
  freeMonthlyQuota: number;
  proPriceUsd: string;
  pricing: {
    lifetime: {
      titleKey: string;
      price: string;
      periodKey: string;
      badgeKey: string;
      featureKeys: string[];
    };
  };
}

export const siteConfig: SiteConfig = {
  title: 'File Sortify',
  url: 'https://www.tinykit.app/file-sortify',
  author: 'TinyKit',
  email: 'support@tinykit.app',
  logo: '/fileSortify-logo-1.png',
  stats: {
    happyUsers: '10,000+',
    rating: 5,
  },
};

export const productConfig: ProductConfig = {
  appStoreUrl: '/api/app-store/file-sortify',
  demoVideoUrl: 'https://youtu.be/dDRc3kqf3N8',
  version: '1.1.0',
  minMacOS: 'macOS 13.0',
  freeMonthlyQuota: 20,
  proPriceUsd: '9.99',
  pricing: {
    lifetime: {
      titleKey: 'pro.name',
      price: '$9.99',
      periodKey: 'pro.period',
      badgeKey: 'pro.badge',
      featureKeys: ['0', '1', '2', '3', '4'],
    },
  },
};
