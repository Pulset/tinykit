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
  title: 'AI Hairstyle Studio',
  url: 'https://www.tinykit.app/ai-hairstyle-studio',
  author: 'TinyKit Team',
  email: 'geek.bo@hotmail.com',
  logo: 'https://cdn.tinykit.app/hairstyle/images/logo.png',
};

export const productConfig: ProductConfig = {
  appStoreUrl: '/api/app-store/ai-hairstyle-studio',
  version: '1.1.0',
};
