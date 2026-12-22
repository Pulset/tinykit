import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { plusJakartaSans } from '@/app/fonts/plus-jakarta';
import {
  buildLocaleAlternates,
  getAbsoluteUrl,
  getOgLocale,
  SITE_URL,
  TWITTER_CREATOR,
  TWITTER_SITE,
} from '@/lib/seo';
import { getOgImageUrl } from './data/page-data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'AIHairstyle.meta' });
  const ogImageUrl = getOgImageUrl(locale);

  return {
    title: t('title'),
    icons: {
      icon: '/hairstyle-icon.ico',
      apple: '/hairstyle-apple-icon.png',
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
    authors: [{ name: 'TinyKit Team', url: SITE_URL }],
    creator: 'TinyKit',
    publisher: 'TinyKit',
    alternates: buildLocaleAlternates('/ai-hairstyle-studio', locale),
    openGraph: {
      type: 'website',
      locale: getOgLocale(locale),
      url: getAbsoluteUrl('/ai-hairstyle-studio', locale),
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
      creator: TWITTER_CREATOR,
      site: TWITTER_SITE,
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
