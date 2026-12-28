import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { productConfig, siteConfig } from '../data/site-config';

export default function FooterSection() {
  const t = useTranslations('AIHairstyle.footer');
  const locale = useLocale();

  return (
    <footer
      className='bg-[#FAF0EA] border-t border-[#EFE2DA] py-10 sm:py-12'
      role='contentinfo'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <div className='flex items-center justify-center gap-3 mb-2'>
          <Image
            src={siteConfig.logo}
            alt={t('logoAlt')}
            width={32}
            height={32}
            className='w-8 h-8 rounded-lg shadow-xs border border-[#EFE2DA]'
          />
          <span className='hs-display text-lg font-bold text-[#2A1917]'>
            {t('brand')}
          </span>
        </div>

        <p className='text-xs sm:text-sm text-[#6C554F] mb-6'>{t('tagline')}</p>

        <nav
          className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#6C554F] mb-6'
          aria-label='Footer navigation'
        >
          <a
            {...getTrackedAppStoreLinkProps(
              'ai-hairstyle-studio',
              'footer',
              locale,
              productConfig.appStoreUrl,
            )}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-[#B8564B] transition-colors py-1'
          >
            {t('downloadLink')}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className='hover:text-[#B8564B] transition-colors py-1'
          >
            {t('supportLink')}
          </a>
          <Link
            href='/ai-hairstyle-studio/privacy'
            className='hover:text-[#B8564B] transition-colors py-1'
          >
            {t('privacyLink')}
          </Link>
          <Link
            href='/ai-hairstyle-studio/terms'
            className='hover:text-[#B8564B] transition-colors py-1'
          >
            {t('termsLink')}
          </Link>
        </nav>

        <p className='text-xs text-[#8C746E]'>
          {t.rich('copyright', {
            year: new Date().getFullYear(),
            link: (chunks) => (
              <Link
                href='/'
                className='text-[#2A1917] font-medium hover:text-[#B8564B] transition-colors'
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
