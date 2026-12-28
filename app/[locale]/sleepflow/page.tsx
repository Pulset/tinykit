import './sleepflow.css';
import { NextIntlClientProvider } from 'next-intl';
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server';
import { pickProductMessages } from '@/lib/i18n-messages';
import { getAppStoreUrl, ORG_SCHEMA_ID, SITE_URL } from '@/lib/seo';
import SleepFlowNavigation from './components/SleepFlowNavigation';
import HeroSection from './components/HeroSection';
import ScreenshotsSection from './components/ScreenshotsSection';
import AIDemoSection from './components/AIDemoSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import DownloadSection from './components/DownloadSection';
import FooterSection from './components/FooterSection';
import MobileStickyCTA from './components/MobileStickyCTA';
import {
  features,
  getScreenshotUrl,
  screenshots,
} from './data/page-data';
import { productConfig, siteConfig } from './data/site-config';
import { fetchSleepFlowRating } from './lib/app-store-rating';

// Revalidate daily so genuine App Store ratings surface automatically once published.
export const revalidate = 86400;

export default async function SleepFlowPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [messages, tMeta, tPage, tBreadcrumb, tFeatures, tFaq, liveRating] =
    await Promise.all([
      getMessages({ locale }),
      getTranslations({ locale, namespace: 'SleepFlow.meta' }),
      getTranslations({ locale, namespace: 'SleepFlow.page' }),
      getTranslations({ locale, namespace: 'SleepFlow.breadcrumb' }),
      getTranslations({ locale, namespace: 'SleepFlow.features' }),
      getTranslations({ locale, namespace: 'SleepFlow.faq' }),
      fetchSleepFlowRating(locale),
    ]);

  const clientMessages = pickProductMessages(messages, 'SleepFlow', [
    'nav',
    'hero',
    'screenshots',
    'aiDemo',
    'features',
    'pricing',
    'faq',
    'download',
    'footer',
    'sticky',
  ]);

  const baseUrl = `https://www.tinykit.app${locale === 'en' ? '' : `/${locale}`}`;
  const pageUrl = `${baseUrl}/sleepflow`;
  const appStoreUrl = getAppStoreUrl('sleepflow');

  const featureList = features.map((f) => tFeatures(`items.${f.titleKey}`));

  const faqEntries = [0, 1, 2, 3, 4, 5].map((i) => ({
    '@type': 'Question',
    name: tFaq(`items.${i}.question`),
    acceptedAnswer: {
      '@type': 'Answer',
      text: tFaq(`items.${i}.answer`),
    },
  }));

  const screenshotUrls = screenshots.map((s) =>
    getScreenshotUrl(locale, s.slug),
  );

  const softwareAppSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/sleepflow#software`,
    name: tMeta('applicationName'),
    applicationCategory: 'HealthAndFitnessApplication',
    operatingSystem: 'iOS 17.6+',
    softwareVersion: productConfig.version,
    description: tMeta('jsonLdDescription'),
    url: pageUrl,
    image: siteConfig.logo,
    screenshot: screenshotUrls,
    downloadUrl: appStoreUrl,
    installUrl: appStoreUrl,
    sameAs: [appStoreUrl],
    isAccessibleForFree: true,
    inLanguage: locale,
    featureList,
    author: {
      '@type': 'Organization',
      '@id': ORG_SCHEMA_ID,
      name: 'TinyKit',
      url: SITE_URL,
    },
    publisher: { '@id': ORG_SCHEMA_ID },
    offers: {
      '@type': 'Offer',
      name: 'Free Download with Optional SleepFlow Premium',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: appStoreUrl,
    },
  };

  if (liveRating) {
    softwareAppSchema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: liveRating.ratingValue,
      ratingCount: String(liveRating.ratingCount),
      bestRating: '5',
      worstRating: '1',
    };
  }

  const schemas = [
    softwareAppSchema,
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqEntries,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: tBreadcrumb('home'),
          item: baseUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: tBreadcrumb('product'),
          item: pageUrl,
        },
      ],
    },
  ];

  return (
    <NextIntlClientProvider locale={locale} messages={clientMessages}>
      <a
        href='#main-content'
        className='sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[60] focus-visible:px-4 focus-visible:py-2 focus-visible:bg-[#6B78E8] focus-visible:text-white focus-visible:rounded-lg focus-visible:font-semibold'
      >
        {tPage('skipToContent')}
      </a>

      <SleepFlowNavigation />

      {schemas.map((schema, idx) => (
        <script
          key={`sleepflow-ld-${idx}`}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main
        id='main-content'
        className='bg-[#0A0B14] text-[#E7E9F5] selection:bg-[#6B78E8]/40 selection:text-white overflow-x-hidden'
        lang={locale}
      >
        <HeroSection productConfig={productConfig} rating={liveRating} />
        <ScreenshotsSection />
        <AIDemoSection />
        <FeaturesSection features={features} />
        <PricingSection productConfig={productConfig} />
        <FaqSection />
        <DownloadSection productConfig={productConfig} />
      </main>

      <FooterSection siteConfig={siteConfig} productConfig={productConfig} />
      <MobileStickyCTA productConfig={productConfig} />
    </NextIntlClientProvider>
  );
}
