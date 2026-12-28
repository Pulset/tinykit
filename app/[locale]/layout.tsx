import { NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import {
  ALL_LOCALES,
  buildLocaleAlternates,
  getAbsoluteUrl,
  getOgLocale,
  ORG_SCHEMA_ID,
  SITE_URL,
  SUPPORT_EMAIL,
  TWITTER_CREATOR,
  TWITTER_SITE,
  TWITTER_URL,
} from '@/lib/seo';
import type { Metadata } from 'next';
import '../globals.css';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { PerformanceTracker } from '../components/PerformanceTracker';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: {
      default: t('title'),
      template: t('titleTemplate'),
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
        { url: '/icon.png', sizes: '96x96', type: 'image/png' },
      ],
      apple: '/apple-icon.png',
    },
    description: t('description'),
    keywords: [
      'productivity apps',
      'mac utilities',
      'productivity tools',
      'minimalist apps',
      'practical apps',
      'tinykit',
    ],
    authors: [{ name: 'TinyKit Team', url: SITE_URL }],
    creator: 'TinyKit',
    publisher: 'TinyKit',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(SITE_URL),
    alternates: buildLocaleAlternates('/', locale),
    openGraph: {
      type: 'website',
      locale: getOgLocale(locale),
      url: getAbsoluteUrl('/', locale),
      title: t('ogTitle'),
      description: t('ogDescription'),
      siteName: 'TinyKit',
      images: [
        {
          url: 'https://cdn.tinykit.app/images/og-image.png',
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
      images: ['https://cdn.tinykit.app/images/og-image.png'],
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
    category: 'technology',
    classification: t('classification'),
    appleWebApp: {
      capable: true,
      title: 'TinyKit',
      statusBarStyle: 'default',
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (
    !routing.locales.includes(
      locale as 'en' | 'zh' | 'ja' | 'ko' | 'fr' | 'es' | 'pt' | 'de' | 'ru',
    )
  ) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'StructuredData' });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_SCHEMA_ID,
    name: 'TinyKit',
    url: SITE_URL,
    logo: `${SITE_URL}/tinykit-logo.png`,
    description: t('orgDescription'),
    email: SUPPORT_EMAIL,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: SUPPORT_EMAIL,
      availableLanguage: [...ALL_LOCALES],
    },
    sameAs: [TWITTER_URL],
  };

  return (
    <html lang={locale}>
      <head>
        <link
          rel='alternate'
          type='text/plain'
          title='LLMs.txt'
          href={`${SITE_URL}/llms.txt`}
        />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          defer
          src='https://cloud.umami.is/script.js'
          data-website-id='ab9992f4-ff7b-43d3-839c-08d5fdba599e'
        ></script>
      </head>
      <body className='antialiased bg-gray-50'>
        <NextIntlClientProvider locale={locale} messages={{}}>
          <PerformanceTracker />
          {children}
          <Analytics />
          <SpeedInsights />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
