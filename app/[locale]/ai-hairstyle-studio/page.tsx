import './hairstyle.css';
import { getTranslations } from 'next-intl/server';
import SmoothScroll from '@/app/components/SmoothScroll';
import HairstyleNavigation from './components/HairstyleNavigation';
import HeroSection from './components/HeroSection';
import ScreenshotsSection from './components/ScreenshotsSection';
import MenSpotlightSection from './components/MenSpotlightSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import CTASection from './components/CTASection';
import FooterSection from './components/FooterSection';
import { getScreenshotUrl, screenshots } from './data/page-data';
import { productConfig, siteConfig } from './data/site-config';

export default async function HairstylePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const tMeta = await getTranslations({ locale, namespace: 'AIHairstyle.meta' });
  const tPage = await getTranslations({ locale, namespace: 'AIHairstyle.page' });
  const tBreadcrumb = await getTranslations({
    locale,
    namespace: 'AIHairstyle.breadcrumb',
  });
  const tFeatures = await getTranslations({
    locale,
    namespace: 'AIHairstyle.features',
  });
  const tFaq = await getTranslations({ locale, namespace: 'AIHairstyle.faq' });

  const baseUrl = `https://www.tinykit.app${locale === 'en' ? '' : `/${locale}`}`;
  const pageUrl = `${baseUrl}/ai-hairstyle-studio`;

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

  const screenshotUrls = screenshots.map((s) =>
    getScreenshotUrl(locale, s.slug),
  );

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tMeta('applicationName'),
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'iOS',
      softwareVersion: productConfig.version,
      description: tMeta('jsonLdDescription'),
      url: pageUrl,
      image: siteConfig.logo,
      screenshot: screenshotUrls,
      downloadUrl: `https://www.tinykit.app${productConfig.appStoreUrl}`,
      inLanguage: locale,
      featureList,
      author: {
        '@type': 'Organization',
        name: 'TinyKit',
        url: 'https://www.tinykit.app',
      },
      offers: {
        '@type': 'Offer',
        name: 'Free Download with Optional Credits & Subscriptions',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: `https://www.tinykit.app${productConfig.appStoreUrl}`,
      },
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
        className='sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[60] focus-visible:px-4 focus-visible:py-2 focus-visible:bg-[#2A1917] focus-visible:text-white focus-visible:rounded-lg focus-visible:font-semibold'
      >
        {tPage('skipToContent')}
      </a>

      <SmoothScroll />
      <HairstyleNavigation />

      {schemas.map((schema, idx) => (
        <script
          key={`hairstyle-ld-${idx}`}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main id='main-content' lang={locale} className='overflow-x-hidden'>
        <HeroSection />
        <ScreenshotsSection />
        <MenSpotlightSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <FaqSection />
        <CTASection />
      </main>

      <FooterSection />
    </>
  );
}
