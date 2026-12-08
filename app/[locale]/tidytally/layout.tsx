import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-tt-sans',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-tt-mono',
  display: 'swap',
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'TidyTally.meta' });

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
    locale === 'en' ? '/tidytally' : `/${locale}/tidytally`;

  return {
    title: t('title'),
    icons: {
      icon: '/tidytally-logo.png',
      apple: '/tidytally-logo.png',
    },
    description: t('description'),
    keywords: [
      'TidyTally',
      'PDF receipt renamer Mac',
      'batch rename PDF invoices macOS',
      'offline invoice to Excel Mac',
      'ZUGFeRD viewer Mac',
      'XRechnung viewer macOS',
      'Factur-X reader Mac',
      'OFD invoice viewer Mac',
      'merge PDF receipts A4 print',
      'tax expense organizer macOS',
      '数电票批量重命名',
      'OFD发票阅读器 Mac',
      'E-Rechnung Belege umbenennen',
    ],
    alternates: {
      canonical: localizedPath,
      languages: {
        en: '/tidytally',
        zh: '/zh/tidytally',
        ja: '/ja/tidytally',
        es: '/es/tidytally',
        pt: '/pt/tidytally',
        de: '/de/tidytally',
        ru: '/ru/tidytally',
        ko: '/ko/tidytally',
        fr: '/fr/tidytally',
        'x-default': '/tidytally',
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
          url: 'https://www.tinykit.app/tidytally-logo.png',
          width: 512,
          height: 512,
          alt: t('ogImageAlt'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('twitterTitle'),
      description: t('twitterDescription'),
      images: ['https://www.tinykit.app/tidytally-logo.png'],
      creator: '@GeekfanBo',
    },
  };
}

export default function TidyTallyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} tt-page`}
    >
      {children}
    </div>
  );
}
