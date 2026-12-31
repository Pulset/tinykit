import './toothtrail.css';
import { NextIntlClientProvider } from 'next-intl';
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server';
import { pickProductMessages } from '@/lib/i18n-messages';
import { getAppStoreUrl, ORG_SCHEMA_ID, SITE_URL } from '@/lib/seo';
import ToothTrailNavigation from './components/ToothTrailNavigation';
import HeroSection from './components/HeroSection';
import ScreenshotsSection from './components/ScreenshotsSection';
import TreatmentStatesSection from './components/TreatmentStatesSection';
import FeaturesSection from './components/FeaturesSection';
import PrivacySection from './components/PrivacySection';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import DownloadSection from './components/DownloadSection';
import FooterSection from './components/FooterSection';
import MobileStickyCTA from './components/MobileStickyCTA';
import { getScreenshotUrl, screenshots } from './data/page-data';
import { productConfig, siteConfig } from './data/site-config';

export default async function ToothTrailPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [messages, tMeta, tPage, tBreadcrumb, tFeatures, tFaq] =
    await Promise.all([
      getMessages({ locale }),
      getTranslations({ locale, namespace: 'ToothTrail.meta' }),
      getTranslations({ locale, namespace: 'ToothTrail.page' }),
      getTranslations({ locale, namespace: 'ToothTrail.breadcrumb' }),
      getTranslations({ locale, namespace: 'ToothTrail.features' }),
      getTranslations({ locale, namespace: 'ToothTrail.faq' }),
    ]);

  const clientMessages = pickProductMessages(messages, 'ToothTrail', [
    'nav',
    'hero',
    'screenshots',
    'states',
    'faq',
    'sticky',
  ]);

  const baseUrl = `${SITE_URL}${locale === 'en' ? '' : `/${locale}`}`;
  const pageUrl = `${baseUrl}/toothtrail`;
  const appStoreUrl = getAppStoreUrl('toothtrail');

  const featureList = [0, 1, 2, 3, 4, 5].map((i) =>
    tFeatures(`items.${i}.title`),
  );

  const faqEntries = [0, 1, 2, 3, 4, 5].map((i) => ({
    '@type': 'Question',
    name: tFaq(`items.${i}.question`),
    acceptedAnswer: {
      '@type': 'Answer',
      text: tFaq(`items.${i}.answer`),
    },
  }));

  const screenshotUrls = screenshots.map(
    (s) => `${SITE_URL}${getScreenshotUrl(locale, s.slug)}`,
  );

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/toothtrail#software`,
      name: tMeta('applicationName'),
      applicationCategory: 'HealthAndFitnessApplication',
      operatingSystem: 'iOS 17.0+, iPadOS 17.0+',
      softwareVersion: productConfig.version,
      description: tMeta('jsonLdDescription'),
      url: pageUrl,
      image: `${SITE_URL}${siteConfig.logo}`,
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
      offers: [
        {
          '@type': 'Offer',
          name: 'Free Plan',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: appStoreUrl,
        },
        {
          '@type': 'Offer',
          name: 'ToothTrail Pro Lifetime',
          price: '24.99',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: appStoreUrl,
        },
        {
          '@type': 'Offer',
          name: 'ToothTrail Pro Annual',
          price: '12.99',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: appStoreUrl,
        },
      ],
    },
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
        className='sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[60] focus-visible:px-4 focus-visible:py-2 focus-visible:bg-[#2C6F94] focus-visible:text-white focus-visible:rounded-lg focus-visible:font-semibold'
      >
        {tPage('skipToContent')}
      </a>

      <ToothTrailNavigation />

      {schemas.map((schema, idx) => (
        <script
          key={`toothtrail-ld-${idx}`}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main
        id='main-content'
        className='bg-[#F8F7F4] text-[#141923] selection:bg-[#2C6F94]/20 selection:text-[#141923] overflow-x-hidden'
        lang={locale}
      >
        <HeroSection productConfig={productConfig} />
        <ScreenshotsSection />
        <TreatmentStatesSection />
        <FeaturesSection />
        <PrivacySection />
        <PricingSection productConfig={productConfig} />
        <FaqSection />
        <DownloadSection productConfig={productConfig} />
      </main>

      <FooterSection siteConfig={siteConfig} productConfig={productConfig} />
      <MobileStickyCTA productConfig={productConfig} />
    </NextIntlClientProvider>
  );
}
