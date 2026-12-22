import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Inter } from 'next/font/google';
import { Link } from '@/i18n/routing';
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

  return (
    <div
      className={`${inter.className} min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50`}
    >
      {/* Header */}
      <header className='container mx-auto px-6 py-8'>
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
          <div className='flex flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-700'>
            <Link
              href='/'
              locale='en'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              EN
            </Link>
            <Link
              href='/'
              locale='zh'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              中文
            </Link>
            <Link
              href='/'
              locale='ja'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              日本語
            </Link>
            <Link
              href='/'
              locale='ko'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              한국어
            </Link>
            <Link
              href='/'
              locale='es'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              ES
            </Link>
            <Link
              href='/'
              locale='pt'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              PT
            </Link>
            <Link
              href='/'
              locale='de'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              DE
            </Link>
            <Link
              href='/'
              locale='ru'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              RU
            </Link>
            <Link
              href='/'
              locale='fr'
              className='hover:text-purple-600 px-1.5 py-0.5 rounded hover:bg-purple-50 transition-colors'
            >
              FR
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className='container mx-auto px-6 py-12 md:py-20'>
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
      <footer className='container mx-auto px-6 py-8 md:py-12 mt-12 md:mt-20 border-t border-gray-200'>
        <div className='text-center text-gray-600'>
          <p className='mb-4 text-sm md:text-base'>
            © {new Date().getFullYear()} TinyKit. {t('rights')}
          </p>
        </div>
      </footer>
    </div>
  );
}
