import './tidytally.css';
import { NextIntlClientProvider } from 'next-intl';
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server';
import { pickProductMessages } from '@/lib/i18n-messages';
import { getAppStoreUrl, ORG_SCHEMA_ID, SITE_URL } from '@/lib/seo';
import TidyTallyNavigation from './components/TidyTallyNavigation';
import HeroSection from './components/HeroSection';
import FormatsSection from './components/FormatsSection';
import FeaturesSection from './components/FeaturesSection';
import PrivacySection from './components/PrivacySection';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import CTASection from './components/CTASection';
import FooterSection from './components/FooterSection';
import { productConfig, siteConfig } from './data/site-config';

export default async function TidyTallyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [messages, tMeta, tPage, tBreadcrumb, tFeatures, tFaq] =
    await Promise.all([
      getMessages({ locale }),
      getTranslations({ locale, namespace: 'TidyTally.meta' }),
      getTranslations({ locale, namespace: 'TidyTally.page' }),
      getTranslations({ locale, namespace: 'TidyTally.breadcrumb' }),
      getTranslations({ locale, namespace: 'TidyTally.features' }),
      getTranslations({ locale, namespace: 'TidyTally.faq' }),
    ]);

  const clientMessages = pickProductMessages(messages, 'TidyTally', [
    'nav',
    'demo',
    'faq',
  ]);

  const baseUrl = `https://www.tinykit.app${locale === 'en' ? '' : `/${locale}`}`;
  const pageUrl = `${baseUrl}/tidytally`;
  const appStoreUrl = getAppStoreUrl('tidytally');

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

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/tidytally#software`,
      name: 'TidyTally',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS 14.0+',
      softwareVersion: productConfig.version,
      description: tMeta('jsonLdDescription'),
      url: pageUrl,
      image: `${SITE_URL}/tidytally-logo.png`,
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
          name: 'TidyTally Pro Lifetime Unlock',
          price: '19.99',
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
        className='sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[60] focus-visible:px-4 focus-visible:py-2 focus-visible:bg-[#0058BC] focus-visible:text-white focus-visible:rounded-lg focus-visible:font-semibold'
      >
        {tPage('skipToContent')}
      </a>

      <TidyTallyNavigation />

      {schemas.map((schema, idx) => (
        <script
          key={`tidytally-ld-${idx}`}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main id='main-content' lang={locale} className='overflow-x-hidden'>
        <HeroSection productConfig={productConfig} />
        <FormatsSection />
        <FeaturesSection />
        <PrivacySection />
        <PricingSection productConfig={productConfig} />
        <FaqSection />
        <CTASection siteConfig={siteConfig} productConfig={productConfig} />
      </main>

      <FooterSection siteConfig={siteConfig} productConfig={productConfig} />
    </NextIntlClientProvider>
  );
}
