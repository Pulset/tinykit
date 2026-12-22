import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { OG_IMAGE_URL } from './data/page-data';
import { siteConfig } from './data/site-config';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sf-sans',
  display: 'swap',
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'SleepFlow.meta' });

  const localeMap: Record<string, string> = {
    en: 'en_US',
    zh: 'zh_CN',
    ja: 'ja_JP',
    es: 'es_ES',
    pt: 'pt_BR',
    de: 'de_DE',
    ru: 'ru_RU',
    ko: 'ko_KR',
    fr: 'fr_FR',
  };

  const localizedPath = locale === 'en' ? '/sleepflow' : `/${locale}/sleepflow`;

  return {
    title: t('title'),
    icons: {
      icon: siteConfig.logo,
      apple: siteConfig.logo,
    },
    description: t('description'),
    keywords: [
      'SleepFlow',
      'AI sleep sounds',
      'white noise app',
      'ambient soundscape generator',
      'sound mixer',
      'rain sounds for sleep',
      'brown noise',
      'pink noise',
      'fan sound sleep',
      'sleep timer fade out',
      'baby sleep sounds',
      'no ads white noise',
      'offline sleep sounds',
      'focus sounds',
    ],
    authors: [{ name: 'TinyKit Team', url: 'https://www.tinykit.app' }],
    creator: 'TinyKit',
    publisher: 'TinyKit',
    alternates: {
      canonical: localizedPath,
      languages: {
        en: '/sleepflow',
        zh: '/zh/sleepflow',
        ja: '/ja/sleepflow',
        es: '/es/sleepflow',
        pt: '/pt/sleepflow',
        de: '/de/sleepflow',
        ru: '/ru/sleepflow',
        ko: '/ko/sleepflow',
        fr: '/fr/sleepflow',
        'x-default': '/sleepflow',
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
          url: OG_IMAGE_URL,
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
      images: [OG_IMAGE_URL],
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
      'apple-itunes-app': 'app-id=6777714786',
      'application-name': t('applicationName'),
      'product-type': t('productType'),
      'target-audience': t('targetAudience'),
      'key-features': t('keyFeatures'),
      'use-cases': t('useCases'),
      'mobile-app': 'ios',
      'app-category': 'health-and-fitness',
    },
  };
}

export default function SleepFlowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${plusJakartaSans.variable} sf-page`}>
      <link
        rel='preconnect'
        href='https://cdn.tinykit.app'
        crossOrigin='anonymous'
      />
      <link rel='dns-prefetch' href='https://cdn.tinykit.app' />
      <link
        rel='preconnect'
        href='https://apps.apple.com'
        crossOrigin='anonymous'
      />
      {children}
    </div>
  );
}
