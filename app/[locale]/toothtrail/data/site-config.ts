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
  minIOS: string;
}

export const siteConfig: SiteConfig = {
  title: 'ToothTrail',
  url: 'https://www.tinykit.app/toothtrail',
  author: 'TinyKit',
  email: 'support@tinykit.app',
  logo: 'https://cdn.tinykit.app/toothtrail/images/logo.png',
};

export const productConfig: ProductConfig = {
  appStoreUrl: '/api/app-store/toothtrail',
  version: '1.0.0',
  minIOS: 'iOS 17.0',
};
