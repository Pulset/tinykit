import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { plusJakartaSans } from '@/app/fonts/plus-jakarta';
import { jetBrainsMono } from '@/app/fonts/jetbrains-mono';
import {
  buildLocaleAlternates,
  getAbsoluteUrl,
  getOgLocale,
  SITE_URL,
  TWITTER_CREATOR,
  TWITTER_SITE,
} from '@/lib/seo';
import { OG_IMAGE_URL } from './data/page-data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ToothTrail.meta' });

  return {
    title: t('title'),
    icons: {
      icon: '/toothtrail-icon.ico',
      apple: '/toothtrail-apple-icon.png',
    },
    description: t('description'),
    keywords: [
      'ToothTrail',
      'dental history app',
      'personal tooth chart iOS',
      '2.5D dental map',
      'dental record tracker',
      'tooth numbering FDI Universal',
      'dentist summary PDF',
      'root canal crown implant log',
      'orthodontic braces timeline',
      'private iCloud dental log',
      '电子牙历',
      '牙齿治疗记录本',
    ],
    authors: [{ name: 'TinyKit Team', url: SITE_URL }],
    creator: 'TinyKit',
    publisher: 'TinyKit',
    alternates: buildLocaleAlternates('/toothtrail', locale),
    openGraph: {
      type: 'website',
      locale: getOgLocale(locale),
      url: getAbsoluteUrl('/toothtrail', locale),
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
      'apple-itunes-app': 'app-id=6854523157',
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

export default function ToothTrailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} ttr-page`}
    >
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
