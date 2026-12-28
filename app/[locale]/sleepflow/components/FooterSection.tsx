import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import type { SiteConfig, ProductConfig } from '../data/site-config';

interface FooterSectionProps {
  siteConfig: SiteConfig;
  productConfig: ProductConfig;
}

export default function FooterSection({
  siteConfig,
  productConfig,
}: FooterSectionProps) {
  const t = useTranslations('SleepFlow.footer');
  const locale = useLocale();

  return (
    <footer
      className='bg-[#0C0E1A] border-t border-white/[0.08] py-10 sm:py-12 pb-24 md:pb-12'
      role='contentinfo'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <div className='flex items-center justify-center gap-3 mb-2'>
          <Image
            src={siteConfig.logo}
            alt={t('logoAlt')}
            width={32}
            height={32}
            className='w-8 h-8 rounded-lg ring-1 ring-white/15'
          />
          <span className='sf-display text-lg font-bold text-[#E7E9F5]'>
            {t('brand')}
          </span>
        </div>

        <p className='text-xs sm:text-sm text-[#B3B8D4] mb-6'>{t('tagline')}</p>

        <nav
          className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#B3B8D4] mb-6'
          aria-label='Footer navigation'
        >
          <a
            {...getTrackedAppStoreLinkProps(
              'sleepflow',
              'footer',
              locale,
              productConfig.appStoreUrl,
            )}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-[#97A3FF] transition-colors py-1'
          >
            {t('downloadLink')}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className='hover:text-[#97A3FF] transition-colors py-1'
          >
            {t('supportLink')}
          </a>
          <Link
            href='/sleepflow/privacy'
            className='hover:text-[#97A3FF] transition-colors py-1'
          >
            {t('privacyLink')}
          </Link>
          <Link
            href='/sleepflow/terms'
            className='hover:text-[#97A3FF] transition-colors py-1'
          >
            {t('termsLink')}
          </Link>
        </nav>

        <p className='text-xs text-[#6F7498]'>
          {t.rich('copyright', {
            year: new Date().getFullYear(),
            link: (chunks) => (
              <Link
                href='/'
                className='text-[#B3B8D4] font-medium hover:text-[#97A3FF] transition-colors'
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
