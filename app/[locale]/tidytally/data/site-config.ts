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
  minMacOS: string;
}

export const siteConfig: SiteConfig = {
  title: 'TidyTally',
  url: 'https://www.tinykit.app/tidytally',
  author: 'TinyKit',
  email: 'support@tinykit.app',
  logo: '/tidytally-logo.png',
};

export const productConfig: ProductConfig = {
  appStoreUrl: '/api/app-store/tidytally',
  version: '1.0',
  minMacOS: 'macOS 14.0',
};
