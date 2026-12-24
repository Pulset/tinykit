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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'TidyTally.meta' });

  return {
    title: t('title'),
    icons: {
      icon: '/tidytally-icon.ico',
      apple: '/tidytally-apple-icon.png',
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
    alternates: buildLocaleAlternates('/tidytally', locale),
    openGraph: {
      type: 'website',
      locale: getOgLocale(locale),
      url: getAbsoluteUrl('/tidytally', locale),
      title: t('ogTitle'),
      description: t('ogDescription'),
      siteName: 'TinyKit',
      images: [
        {
          url: `${SITE_URL}/tidytally-logo.png`,
          width: 512,
          height: 512,
          alt: t('ogImageAlt'),
        },
      ],
    },
    twitter: {
      card: 'summary',
      title: t('twitterTitle'),
      description: t('twitterDescription'),
      images: [`${SITE_URL}/tidytally-logo.png`],
      creator: TWITTER_CREATOR,
      site: TWITTER_SITE,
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
