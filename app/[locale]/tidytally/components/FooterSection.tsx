import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import type { ProductConfig, SiteConfig } from '../data/site-config';

interface FooterSectionProps {
  siteConfig: SiteConfig;
  productConfig: ProductConfig;
}

export default function FooterSection({
  siteConfig,
  productConfig,
}: FooterSectionProps) {
  const t = useTranslations('TidyTally.footer');
  const locale = useLocale();

  return (
    <footer className='bg-[#F5F5F7] border-t border-[#E2E4E9] py-10 sm:py-12'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <div className='flex items-center justify-center gap-3 mb-2'>
          <Image
            src={siteConfig.logo}
            alt={t('brand')}
            width={32}
            height={32}
            className='w-8 h-8 rounded-lg shadow-xs'
          />
          <span className='tt-display text-lg font-bold text-[#141821]'>
            {t('brand')}
          </span>
        </div>

        <p className='text-xs sm:text-sm text-[#4E5666] mb-6'>{t('tagline')}</p>

        <div className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#4E5666] mb-6'>
          <a
            {...getTrackedAppStoreLinkProps(
              'tidytally',
              'footer',
              locale,
              productConfig.appStoreUrl,
            )}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-[#0058BC] transition-colors py-1'
          >
            {t('downloadLink')}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className='hover:text-[#0058BC] transition-colors py-1'
          >
            {t('supportLink')}
          </a>
          <Link
            href='/tidytally/privacy'
            className='hover:text-[#0058BC] transition-colors py-1'
          >
            {t('privacyLink')}
          </Link>
          <Link
            href='/tidytally/terms'
            className='hover:text-[#0058BC] transition-colors py-1'
          >
            {t('termsLink')}
          </Link>
        </div>

        <div className='flex justify-center mb-6'>
          <a
            href='https://launchbuff.com/products/tidytally-j30jff'
            target='_blank'
            rel='noopener noreferrer'
            title='Featured on LaunchBuff'
            className='inline-block hover:opacity-90 transition-opacity'
          >
            <img
              src='https://launchbuff.com/badge-featured-light.svg'
              alt='Featured on LaunchBuff'
              width={180}
              height={56}
              loading='lazy'
              decoding='async'
              className='h-12 w-auto'
            />
          </a>
        </div>

        <p className='text-xs text-[#6B7280]'>
          {t.rich('copyright', {
            year: new Date().getFullYear(),
            link: (chunks) => (
              <Link
                href='/'
                className='text-[#141821] font-medium hover:text-[#0058BC] transition-colors'
              >
                {chunks}
              </Link>
            ),
          })}
        </p>
      </div>
    </footer>
  );
}
