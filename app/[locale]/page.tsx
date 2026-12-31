import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Inter } from 'next/font/google';
import { Link, LOCALE_OPTIONS } from '@/i18n/routing';
import {
  getAbsoluteUrl,
  getAppStoreUrl,
  ORG_SCHEMA_ID,
  SITE_URL,
  WEBSITE_SCHEMA_ID,
} from '@/lib/seo';
import Image from 'next/image';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Index' });

  const pageUrl = getAbsoluteUrl('/', locale);
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': WEBSITE_SCHEMA_ID,
      name: 'TinyKit',
      url: SITE_URL,
      description: t('heroDesc'),
      inLanguage: locale,
      publisher: { '@id': ORG_SCHEMA_ID },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#collection`,
      name: t('title'),
      description: t('heroDesc'),
      url: pageUrl,
      inLanguage: locale,
      isPartOf: { '@id': WEBSITE_SCHEMA_ID },
      about: { '@id': ORG_SCHEMA_ID },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            item: {
              '@type': 'SoftwareApplication',
              '@id': `${SITE_URL}/toothtrail#software`,
              name: t('toothTrail'),
              description: t('toothTrailDesc'),
              applicationCategory: 'HealthAndFitnessApplication',
              operatingSystem: 'iOS 17.0+',
              url: getAbsoluteUrl('/toothtrail', locale),
              sameAs: [getAppStoreUrl('toothtrail')],
            },
          },
          {
            '@type': 'ListItem',
            position: 2,
            item: {
              '@type': 'SoftwareApplication',
              '@id': `${SITE_URL}/tidytally#software`,
              name: t('tidyTally'),
              description: t('tidyTallyDesc'),
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'macOS 14.0+',
              url: getAbsoluteUrl('/tidytally', locale),
              sameAs: [getAppStoreUrl('tidytally')],
            },
          },
          {
            '@type': 'ListItem',
            position: 3,
            item: {
              '@type': 'SoftwareApplication',
              '@id': `${SITE_URL}/file-sortify#software`,
              name: t('fileSortify'),
              description: t('fileSortifyDesc'),
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'macOS 13.0+',
              url: getAbsoluteUrl('/file-sortify', locale),
              sameAs: [getAppStoreUrl('file-sortify')],
            },
          },
          {
            '@type': 'ListItem',
            position: 4,
            item: {
              '@type': 'SoftwareApplication',
              '@id': `${SITE_URL}/ai-hairstyle-studio#software`,
              name: t('aiHairstyle'),
              description: t('aiHairstyleDesc'),
              applicationCategory: 'LifestyleApplication',
              operatingSystem: 'iOS',
              url: getAbsoluteUrl('/ai-hairstyle-studio', locale),
              sameAs: [getAppStoreUrl('ai-hairstyle-studio')],
            },
          },
          {
            '@type': 'ListItem',
            position: 5,
            item: {
              '@type': 'SoftwareApplication',
              '@id': `${SITE_URL}/sleepflow#software`,
              name: t('sleepFlow'),
              description: t('sleepFlowDesc'),
              applicationCategory: 'HealthAndFitnessApplication',
              operatingSystem: 'iOS 17.6+',
              url: getAbsoluteUrl('/sleepflow', locale),
              sameAs: [getAppStoreUrl('sleepflow')],
            },
          },
          {
            '@type': 'ListItem',
            position: 6,
            item: {
              '@type': 'WebApplication',
              name: t('fateCharts'),
              description: t('fateChartsDesc'),
              url: 'https://fatecharts.com',
            },
          },
        ],
      },
    },
  ];

  return (
    <div
      className={`${inter.className} min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50`}
    >
      {schemas.map((schema, idx) => (
        <script
          key={`home-ld-${idx}`}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      {/* Header */}
      <header className='max-w-7xl mx-auto px-6 py-8'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center space-x-3'>
            <div className='w-12 h-12 rounded-xl flex items-center justify-center'>
              <Image
                src='/tinykit-logo.png'
                alt='TinyKit Logo'
                width={48}
                height={48}
                className='w-full h-full object-contain rounded-xl'
              />
            </div>
            <p className='text-2xl font-bold text-gray-800'>TinyKit</p>
          </div>
          {/* Language Switcher */}
          <nav
            aria-label='Language switcher'
            className='flex flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-700'
          >
            {LOCALE_OPTIONS.map((opt) => {
              const isCurrent = opt.code === locale;
              return (
                <Link
                  key={opt.code}
                  href='/'
                  locale={opt.code}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`px-1.5 py-0.5 rounded transition-colors ${
                    isCurrent
                      ? 'text-purple-600 bg-purple-50 font-semibold'
                      : 'hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  {opt.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className='max-w-7xl mx-auto px-6 py-12 md:py-20'>
        <div className='text-center mb-12 md:mb-16'>
          <h1 className='text-3xl md:text-5xl font-bold text-gray-800 mb-4 md:mb-6'>
            {t('heroTitle')}
          </h1>
          <p className='text-lg md:text-xl text-gray-600 max-w-2xl mx-auto'>
            {t('heroDesc')}
          </p>
        </div>

        {/* Products Grid */}
        <div className='max-w-4xl mx-auto'>
          {/* ToothTrail Card */}
          <Link
            href='/toothtrail'
            className='group block bg-white rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 md:p-8 mb-6 md:mb-8 hover:scale-[1.02]'
          >
            <div className='flex flex-col sm:flex-row items-start sm:items-center sm:space-x-6 space-y-4 sm:space-y-0'>
              <div
                className='w-20 h-20 flex-shrink-0 overflow-hidden'
                style={{
                  borderRadius: '20px',
                  boxShadow:
                    '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                }}
              >
                <Image
                  src='https://cdn.tinykit.app/toothtrail/images/logo.png'
                  alt='ToothTrail Logo'
                  width={80}
                  height={80}
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='flex-1 w-full'>
                <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3'>
                  <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>
                    {t('toothTrail')}
                  </h2>
                  <span className='bg-green-100 text-green-700 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full w-fit'>
                    {t('availableNow')}
                  </span>
                </div>
                <p className='text-gray-600 text-base md:text-lg mb-4'>
                  {t('toothTrailDesc')}
                </p>
              </div>
              <div className='hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-purple-50 text-purple-600 transition-all duration-300 group-hover:bg-purple-100'>
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </svg>
              </div>
            </div>
          </Link>

          {/* TidyTally Card */}
          <Link
            href='/tidytally'
            className='group block bg-white rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 md:p-8 mb-6 md:mb-8 hover:scale-[1.02]'
          >
            <div className='flex flex-col sm:flex-row items-start sm:items-center sm:space-x-6 space-y-4 sm:space-y-0'>
              <div
                className='w-20 h-20 flex-shrink-0 overflow-hidden'
                style={{
                  borderRadius: '20px',
                  boxShadow:
                    '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                }}
              >
                <Image
                  src='/tidytally-logo.png'
                  alt='TidyTally Logo'
                  width={80}
                  height={80}
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='flex-1 w-full'>
                <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3'>
                  <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>
                    {t('tidyTally')}
                  </h2>
                  <span className='bg-green-100 text-green-700 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full w-fit'>
                    {t('availableNow')}
                  </span>
                </div>
                <p className='text-gray-600 text-base md:text-lg mb-4'>
                  {t('tidyTallyDesc')}
                </p>
              </div>
              <div className='hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-purple-50 text-purple-600 transition-all duration-300 group-hover:bg-purple-100'>
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </svg>
              </div>
            </div>
          </Link>

          {/* File Sortify Card */}
          <Link
            href='/file-sortify'
            className='group block bg-white rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 md:p-8 mb-6 md:mb-8 hover:scale-[1.02]'
          >
            <div className='flex flex-col sm:flex-row items-start sm:items-center sm:space-x-6 space-y-4 sm:space-y-0'>
              <div
                className='w-20 h-20 flex-shrink-0 overflow-hidden'
                style={{
                  borderRadius: '20px',
                  boxShadow:
                    '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                }}
              >
                <Image
                  src='https://cdn.tinykit.app/file-sortify/images/fileSortify-logo.png'
                  alt='File Sortify Logo'
                  width={80}
                  height={80}
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='flex-1 w-full'>
                <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3'>
                  <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>
                    {t('fileSortify')}
                  </h2>
                  <span className='bg-green-100 text-green-700 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full w-fit'>
                    {t('availableNow')}
                  </span>
                </div>
                <p className='text-gray-600 text-base md:text-lg mb-4'>
                  {t('fileSortifyDesc')}
                </p>
              </div>
              <div className='hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-purple-50 text-purple-600 transition-all duration-300 group-hover:bg-purple-100'>
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </svg>
              </div>
            </div>
          </Link>

          {/* AI Hairstyle Card */}
          <Link
            href='/ai-hairstyle-studio'
            className='group block bg-white rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 md:p-8 mb-6 md:mb-8 hover:scale-[1.02]'
          >
            <div className='flex flex-col sm:flex-row items-start sm:items-center sm:space-x-6 space-y-4 sm:space-y-0'>
              <div
                className='w-20 h-20 flex-shrink-0 overflow-hidden'
                style={{
                  borderRadius: '20px',
                  boxShadow:
                    '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                }}
              >
                <Image
                  src='https://cdn.tinykit.app/hairstyle/images/logo.png'
                  alt='AI Hairstyle Logo'
                  width={80}
                  height={80}
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='flex-1 w-full'>
                <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3'>
                  <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>
                    {t('aiHairstyle')}
                  </h2>
                  <span className='bg-green-100 text-green-700 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full w-fit'>
                    {t('availableNow')}
                  </span>
                </div>
                <p className='text-gray-600 text-base md:text-lg mb-4'>
                  {t('aiHairstyleDesc')}
                </p>
              </div>
              <div className='hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-purple-50 text-purple-600 transition-all duration-300 group-hover:bg-purple-100'>
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </svg>
              </div>
            </div>
          </Link>

          {/* SleepFlow Card */}
          <Link
            href='/sleepflow'
            className='group block bg-white rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 md:p-8 mb-6 md:mb-8 hover:scale-[1.02]'
          >
            <div className='flex flex-col sm:flex-row items-start sm:items-center sm:space-x-6 space-y-4 sm:space-y-0'>
              <div
                className='w-20 h-20 flex-shrink-0 overflow-hidden'
                style={{
                  borderRadius: '20px',
                  boxShadow:
                    '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                }}
              >
                <Image
                  src='https://cdn.tinykit.app/sleepflow/images/logo.png'
                  alt='SleepFlow Logo'
                  width={80}
                  height={80}
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='flex-1 w-full'>
                <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3'>
                  <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>
                    {t('sleepFlow')}
                  </h2>
                  <span className='bg-green-100 text-green-700 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full w-fit'>
                    {t('availableNow')}
                  </span>
                </div>
                <p className='text-gray-600 text-base md:text-lg mb-4'>
                  {t('sleepFlowDesc')}
                </p>
              </div>
              <div className='hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-purple-50 text-purple-600 transition-all duration-300 group-hover:bg-purple-100'>
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </svg>
              </div>
            </div>
          </Link>

          {/* FateCharts Card */}
          <a
            href='https://fatecharts.com'
            target='_blank'
            rel='noopener noreferrer'
            className='group block bg-white rounded-2xl md:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 md:p-8 mb-6 md:mb-8 hover:scale-[1.02]'
          >
            <div className='flex flex-col sm:flex-row items-start sm:items-center sm:space-x-6 space-y-4 sm:space-y-0'>
              <div
                className='w-20 h-20 flex-shrink-0 overflow-hidden'
                style={{
                  borderRadius: '20px',
                  boxShadow:
                    '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                }}
              >
                <Image
                  src='https://cdn.tinykit.app/fatecharts/images/logo.png'
                  alt='FateCharts Logo'
                  width={80}
                  height={80}
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='flex-1 w-full'>
                <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3'>
                  <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>
                    {t('fateCharts')}
                  </h2>
                  <span className='bg-green-100 text-green-700 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full w-fit'>
                    {t('availableNow')}
                  </span>
                </div>
                <p className='text-gray-600 text-base md:text-lg mb-4'>
                  {t('fateChartsDesc')}
                </p>
              </div>
              <div className='hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-purple-50 text-purple-600 transition-all duration-300 group-hover:bg-purple-100'>
                <svg
                  className='w-5 h-5'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 5l7 7-7 7'
                  />
                </svg>
              </div>
            </div>
          </a>

          {/* Coming Soon Card - Placeholder for future apps */}
          <div className='bg-gray-50 rounded-2xl md:rounded-3xl border-2 border-dashed border-gray-300 p-6 md:p-8 text-center'>
            <div className='w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4'>
              <span className='text-4xl text-gray-400'>+</span>
            </div>
            <h2 className='text-lg md:text-xl font-bold text-gray-400 mb-2'>
              {t('comingSoon')}
            </h2>
            <p className='text-sm md:text-base text-gray-500'>
              {t('comingSoonDesc')}
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className='max-w-7xl mx-auto px-6 py-8 md:py-12 mt-12 md:mt-20 border-t border-gray-200'>
        <div className='text-center text-gray-600'>
          <p className='mb-4 text-sm md:text-base'>
            © {new Date().getFullYear()} TinyKit. {t('rights')}
          </p>
        </div>
      </footer>
    </div>
  );
}
