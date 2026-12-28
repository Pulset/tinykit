import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { productConfig, siteConfig } from '../data/site-config';

export default function FooterSection() {
  const t = useTranslations('FileSortify.footer');
  const locale = useLocale();

  return (
    <footer
      className='bg-[#F3F1EC] border-t border-[#E7E3DC] py-10 sm:py-12'
      role='contentinfo'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <div className='flex items-center justify-center gap-3 mb-2'>
          <Image
            src={siteConfig.logo}
            alt={t('logoAlt')}
            width={32}
            height={32}
            className='w-8 h-8 rounded-lg shadow-xs border border-black/5'
          />
          <span className='fs-display text-lg font-bold text-[#18181B]'>
            {t('brand')}
          </span>
        </div>

        <p className='text-xs sm:text-sm text-[#52525B] mb-6'>{t('tagline')}</p>

        <nav
          className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#52525B] mb-6'
          aria-label='Footer navigation'
        >
          <a
            {...getTrackedAppStoreLinkProps(
              'file-sortify',
              'footer',
              locale,
              productConfig.appStoreUrl,
            )}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-[#4F46E5] transition-colors py-1'
          >
            {t('downloadLink')}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className='hover:text-[#4F46E5] transition-colors py-1'
            aria-label={t('contactAria')}
          >
            {t('supportLink')}
          </a>
          <Link
            href='/file-sortify/privacy'
            className='hover:text-[#4F46E5] transition-colors py-1'
            aria-label={t('privacyAria')}
          >
            {t('privacyLink')}
          </Link>
          <Link
            href='/file-sortify/terms'
            className='hover:text-[#4F46E5] transition-colors py-1'
            aria-label={t('termsAria')}
          >
            {t('termsLink')}
          </Link>
        </nav>

        <p className='text-xs text-[#71717A]'>
          {t.rich('copyright', {
            year: new Date().getFullYear(),
            link: (chunks) => (
              <Link
                href='/'
                className='text-[#18181B] font-medium hover:text-[#4F46E5] transition-colors'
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
