import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import type { ProductConfig, SiteConfig } from '../data/site-config';

interface CTASectionProps {
  siteConfig: SiteConfig;
  productConfig: ProductConfig;
}

export default function CTASection({
  siteConfig,
  productConfig,
}: CTASectionProps) {
  const t = useTranslations('TidyTally.cta');
  const locale = useLocale();

  return (
    <section className='py-20 sm:py-24 bg-white'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='rounded-3xl bg-gradient-to-br from-[#0058BC] to-[#0B3A7A] text-white p-8 sm:p-12 lg:p-16 text-center shadow-xl shadow-[#0058BC]/15 relative overflow-hidden'>
          <div
            className='pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#10B981]/25 blur-3xl'
            aria-hidden='true'
          />

          <div className='relative z-10'>
            <Image
              src={siteConfig.logo}
              alt='TidyTally'
              width={72}
              height={72}
              className='w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl mx-auto mb-6 shadow-lg ring-1 ring-white/25'
            />

            <p className='tt-mono text-xs uppercase tracking-widest text-blue-100/90 font-semibold mb-3'>
              {t('badge')}
            </p>

            <h2 className='tt-display text-3xl sm:text-4xl font-extrabold text-white mb-4 max-w-2xl mx-auto leading-tight'>
              {t('heading')}
            </h2>

            <p className='text-base sm:text-lg text-blue-100 max-w-xl mx-auto mb-8 leading-relaxed'>
              {t('subtitle')}
            </p>

            <a
              {...getTrackedAppStoreLinkProps(
                'tidytally',
                'cta',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={t('buttonAria')}
              className='inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] rounded-xl bg-white hover:bg-[#F5F8FF] text-[#004696] text-base font-bold shadow-lg transition-colors'
            >
              <AppleIcon className='text-xl' />
              <span>{t('button')}</span>
            </a>

            <p className='text-xs sm:text-sm text-blue-100/80 mt-5'>
              {t('requirements')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
