export interface SiteConfig {
  title: string;
  url: string;
  author: string;
  email: string;
  logo: string;
}

export interface ProductConfig {
  appStoreUrl: string;
  version: string;
}

export const siteConfig: SiteConfig = {
  title: 'SleepFlow',
  url: 'https://www.tinykit.app/sleepflow',
  author: 'TinyKit Team',
  email: 'support@tinykit.app',
  logo: 'https://cdn.tinykit.app/sleepflow/images/logo.png',
};

export const productConfig: ProductConfig = {
  appStoreUrl: '/api/app-store/sleepflow',
  version: '1.0.1',
};
