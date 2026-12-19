import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { resolveScreenshotLocale } from './data/page-data';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-fs-sans',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-fs-mono',
  display: 'swap',
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'FileSortify.meta' });
  const imgLocale = resolveScreenshotLocale(locale);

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
  const ogImageUrl = `https://www.tinykit.app/file-sortify/screenshots/${imgLocale}/01-auto-sort-downloads.webp`;

  return {
    title: t('title'),
    icons: {
      icon: '/file-sortify-icon.ico',
      apple: '/fileSortify-logo-1.png',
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
          width: 1600,
          height: 1000,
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
