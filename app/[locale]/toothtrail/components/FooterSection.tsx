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
  const t = useTranslations('ToothTrail.footer');
  const locale = useLocale();

  return (
    <footer
      className='bg-[#F2F0EB] border-t border-[#E5E2DB] py-10 sm:py-12 pb-24 md:pb-12'
      role='contentinfo'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <div className='flex items-center justify-center gap-3 mb-2'>
          <Image
            src={siteConfig.logo}
            alt={t('logoAlt')}
            width={32}
            height={32}
            className='w-8 h-8 rounded-lg shadow-xs'
          />
          <span className='ttr-display text-lg font-bold text-[#141923]'>
            {t('brand')}
          </span>
        </div>

        <p className='text-xs sm:text-sm text-[#505A6B] mb-6'>{t('tagline')}</p>

        <nav
          className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#505A6B] mb-6'
          aria-label='Footer navigation'
        >
          <a
            {...getTrackedAppStoreLinkProps(
              'toothtrail',
              'footer',
              locale,
              productConfig.appStoreUrl,
            )}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-[#2C6F94] transition-colors py-1'
          >
            {t('downloadLink')}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className='hover:text-[#2C6F94] transition-colors py-1'
          >
            {t('supportLink')}
          </a>
          <Link
            href='/toothtrail/privacy'
            className='hover:text-[#2C6F94] transition-colors py-1'
          >
            {t('privacyLink')}
          </Link>
          <Link
            href='/toothtrail/terms'
            className='hover:text-[#2C6F94] transition-colors py-1'
          >
            {t('termsLink')}
          </Link>
        </nav>

        <p className='text-xs text-[#6F7888] max-w-xl mx-auto mb-4 leading-relaxed'>
          {t('disclaimer')}
        </p>

        <p className='text-xs text-[#6F7888]'>
          {t.rich('copyright', {
            year: new Date().getFullYear(),
            link: (chunks) => (
              <Link
                href='/'
                className='text-[#141923] font-medium hover:text-[#2C6F94] transition-colors'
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
