import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { getOgImageUrl } from './data/page-data';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-hs-sans',
  display: 'swap',
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AIHairstyle.meta' });

  const localeMap: Record<string, string> = {
    en: 'en_US',
    zh: 'zh_CN',
    ja: 'ja_JP',
    es: 'es_ES',
    pt: 'pt_PT',
    de: 'de_DE',
    ru: 'ru_RU',
    ko: 'ko_KR',
    fr: 'fr_FR',
  };

  const localizedPath =
    locale === 'en' ? '/ai-hairstyle-studio' : `/${locale}/ai-hairstyle-studio`;
  const ogImageUrl = getOgImageUrl(locale);

  return {
    title: t('title'),
    icons: {
      icon: '/hairstyle-icon.ico',
      apple: '/hairstyle-logo.png',
    },
    description: t('description'),
    keywords: [
      'AI hairstyle try on',
      'virtual hairstyle simulator',
      'hair color changer app',
      'try hairstyle before haircut',
      'AI hair makeover',
      'women hairstyle app',
      'men hairstyle app',
      'AI pick hairstyle',
      'hair dye simulator',
      'bangs filter app',
      'bob haircut try on',
      'wolf cut filter',
      'fade haircut preview',
    ],
    authors: [{ name: 'TinyKit Team', url: 'https://www.tinykit.app' }],
    creator: 'TinyKit',
    publisher: 'TinyKit',
    alternates: {
      canonical: localizedPath,
      languages: {
        en: '/ai-hairstyle-studio',
        zh: '/zh/ai-hairstyle-studio',
        ja: '/ja/ai-hairstyle-studio',
        es: '/es/ai-hairstyle-studio',
        pt: '/pt/ai-hairstyle-studio',
        de: '/de/ai-hairstyle-studio',
        ru: '/ru/ai-hairstyle-studio',
        ko: '/ko/ai-hairstyle-studio',
        fr: '/fr/ai-hairstyle-studio',
        'x-default': '/ai-hairstyle-studio',
      },
    },
    openGraph: {
      type: 'website',
      locale: localeMap[locale] || 'en_US',
      url: `https://www.tinykit.app${localizedPath}`,
      title: t('ogTitle'),
      description: t('ogDescription'),
      siteName: 'TinyKit',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: t('ogImageAlt'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('twitterTitle'),
      description: t('twitterDescription'),
      images: [ogImageUrl],
      creator: '@GeekfanBo',
      site: '@tinykitapp',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    other: {
      'apple-itunes-app': 'app-id=6756533779',
      'application-name': t('applicationName'),
      'product-type': t('productType'),
      'target-audience': t('targetAudience'),
      'key-features': t('keyFeatures'),
      'use-cases': t('useCases'),
      'mobile-app': 'ios',
      'app-category': 'lifestyle',
    },
  };
}

export default function HairstyleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${plusJakartaSans.variable} hs-page`}>
      <link
        rel='preconnect'
        href='https://cdn.tinykit.app'
        crossOrigin='anonymous'
      />
      <link rel='dns-prefetch' href='https://cdn.tinykit.app' />
      {children}
    </div>
  );
}
