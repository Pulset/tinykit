'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import { siteConfig, type ProductConfig } from '../data/site-config';
import { getTrackedAppStoreUrl, trackAppStoreClick } from '../lib/analytics';

interface DownloadSectionProps {
  productConfig: ProductConfig;
}

export default function DownloadSection({
  productConfig,
}: DownloadSectionProps) {
  const t = useTranslations('SleepFlow.download');
  const locale = useLocale();

  return (
    <section
      id='download'
      className='py-20 sm:py-24 bg-[#0A0B14] scroll-mt-16'
      aria-labelledby='download-heading'
    >
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='rounded-3xl bg-gradient-to-b from-[#171B36] to-[#121528] p-8 sm:p-12 lg:p-16 text-center shadow-2xl shadow-black/50 relative overflow-hidden border border-white/10'>
          <div
            className='pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#6B78E8]/25 blur-3xl'
            aria-hidden='true'
          />
          <div
            className='pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#9775FA]/20 blur-3xl'
            aria-hidden='true'
          />

          <div className='relative z-10'>
            <Image
              src={siteConfig.logo}
              alt='SleepFlow'
              width={72}
              height={72}
              className='w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl mx-auto mb-6 shadow-lg ring-1 ring-white/20'
            />

            <p className='text-xs uppercase tracking-widest text-[#97A3FF] font-bold mb-3'>
              {t('badge')}
            </p>

            <h2
              id='download-heading'
              className='sf-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 max-w-2xl mx-auto leading-tight text-balance'
            >
              {t('heading')}
            </h2>

            <p className='text-base sm:text-lg text-[#B3B8D4] max-w-xl mx-auto mb-8 leading-relaxed'>
              {t('subtitle')}
            </p>

            <a
              href={getTrackedAppStoreUrl(
                'download',
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => trackAppStoreClick('download', locale)}
              aria-label={t('ctaAria')}
              className='inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] rounded-xl bg-gradient-to-r from-[#6B78E8] to-[#7C8AFF] hover:from-[#7A87F2] hover:to-[#8B98FF] text-white text-base font-bold shadow-xl shadow-[#6B78E8]/35 transition-all hover:scale-[1.02] active:scale-[0.98]'
            >
              <FontAwesomeIcon
                name='fab fa-apple'
                className='text-xl'
                aria-hidden='true'
              />
              <span>{t('cta')}</span>
            </a>

            <p className='text-xs sm:text-sm text-[#6F7498] mt-5'>
              {t('requirements')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
