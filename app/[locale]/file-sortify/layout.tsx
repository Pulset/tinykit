import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { plusJakartaSans } from '@/app/fonts/plus-jakarta';
import { jetBrainsMono } from '@/app/fonts/jetbrains-mono';
import { getScreenshotUrl } from './data/page-data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'FileSortify.meta' });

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
    locale === 'en' ? '/file-sortify' : `/${locale}/file-sortify`;
  const ogImageUrl = getScreenshotUrl(locale, '01-auto-sort-downloads.webp');

  return {
    title: t('title'),
    icons: {
      icon: '/file-sortify-icon.ico',
      apple: '/file-sortify-apple-icon.png',
    },
    description: t('description'),
    keywords: [
      'messy downloads folder mac',
      'how to organize files on mac automatically',
      'mac auto sort files',
      'clean up downloads folder mac',
      'automatic file organizer mac',
      'downloads folder organizer app',
      'mac file management software',
      'auto sort files by type mac',
      'free mac file organizer',
      'file sortify',
    ],
    alternates: {
      canonical: localizedPath,
      languages: {
        en: '/file-sortify',
        zh: '/zh/file-sortify',
        ja: '/ja/file-sortify',
        es: '/es/file-sortify',
        pt: '/pt/file-sortify',
        de: '/de/file-sortify',
        ru: '/ru/file-sortify',
        ko: '/ko/file-sortify',
        fr: '/fr/file-sortify',
        'x-default': '/file-sortify',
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
          width: 2880,
          height: 1800,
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
    },
    other: {
      'application-name': t('applicationName'),
      'product-type': t('productType'),
      'target-audience': t('targetAudience'),
      'key-features': t('keyFeatures'),
      'use-cases': t('useCases'),
    },
  };
}

export default function FileSortifyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} fs-page`}
    >
      {children}
    </div>
  );
}
