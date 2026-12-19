import './file-sortify.css';
import { getTranslations } from 'next-intl/server';
import SmoothScroll from '@/app/components/SmoothScroll';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import ScreenshotsSection from './components/ScreenshotsSection';
import FeaturesSection from './components/FeaturesSection';
import PrivacySection from './components/PrivacySection';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import CTASection from './components/CTASection';
import FooterSection from './components/FooterSection';
import { productConfig } from './data/site-config';
import { resolveScreenshotLocale, screenshots } from './data/page-data';

export default async function FileSortifyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const imgLocale = resolveScreenshotLocale(locale);

  const tMeta = await getTranslations({ locale, namespace: 'FileSortify.meta' });
  const tPage = await getTranslations({ locale, namespace: 'FileSortify.page' });
  const tBreadcrumb = await getTranslations({
    locale,
    namespace: 'FileSortify.breadcrumb',
  });
  const tFeatures = await getTranslations({
    locale,
    namespace: 'FileSortify.features',
  });
  const tFaq = await getTranslations({ locale, namespace: 'FileSortify.faq' });

  const baseUrl = `https://www.tinykit.app${locale === 'en' ? '' : `/${locale}`}`;
  const pageUrl = `${baseUrl}/file-sortify`;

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
    (s) => `https://www.tinykit.app/file-sortify/screenshots/${imgLocale}/${s.slug}`,
  );

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'File Sortify',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'macOS 13.0+',
      softwareVersion: productConfig.version,
      description: tMeta('jsonLdDescription'),
      url: pageUrl,
      image: 'https://www.tinykit.app/fileSortify-logo-1.png',
      screenshot: screenshotUrls,
      downloadUrl: `https://www.tinykit.app${productConfig.appStoreUrl}`,
      featureList,
      author: {
        '@type': 'Organization',
        name: 'TinyKit',
        url: 'https://www.tinykit.app',
      },
      offers: [
        {
          '@type': 'Offer',
          name: 'Free Plan',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `https://www.tinykit.app${productConfig.appStoreUrl}`,
        },
        {
          '@type': 'Offer',
          name: 'File Sortify Pro Lifetime Unlock',
          price: productConfig.proPriceUsd,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `https://www.tinykit.app${productConfig.appStoreUrl}`,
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
    <>
      <a
        href='#main-content'
        className='sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[60] focus-visible:px-4 focus-visible:py-2 focus-visible:bg-[#0066D6] focus-visible:text-white focus-visible:rounded-lg focus-visible:font-semibold'
      >
        {tPage('skipToContent')}
      </a>

      <SmoothScroll />
      <Navigation />

      {schemas.map((schema, idx) => (
        <script
          key={`filesortify-ld-${idx}`}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main id='main-content' lang={locale} className='overflow-x-hidden'>
        <HeroSection />
        <FeaturesSection />
        <ScreenshotsSection />
        <PrivacySection />
        <PricingSection />
        <FaqSection />
        <CTASection />
      </main>

      <FooterSection />
    </>
  );
}
