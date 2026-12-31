import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { siteConfig, type ProductConfig } from '../data/site-config';

interface DownloadSectionProps {
  productConfig: ProductConfig;
}

export default function DownloadSection({
  productConfig,
}: DownloadSectionProps) {
  const t = useTranslations('ToothTrail.download');
  const locale = useLocale();

  return (
    <section
      id='download'
      className='py-20 sm:py-24 bg-[#F8F7F4] scroll-mt-16'
      aria-labelledby='download-heading'
    >
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='rounded-3xl bg-gradient-to-b from-[#131B28] to-[#0D1118] p-8 sm:p-12 lg:p-16 text-center shadow-2xl shadow-[#0D1118]/25 relative overflow-hidden border border-white/10'>
          <div
            className='pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2C6F94]/30 blur-3xl'
            aria-hidden='true'
          />
          <div
            className='pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#4CD49A]/15 blur-3xl'
            aria-hidden='true'
          />

          <div className='relative z-10'>
            <Image
              src={siteConfig.logo}
              alt='ToothTrail'
              width={72}
              height={72}
              className='w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl mx-auto mb-6 shadow-lg ring-1 ring-white/20'
            />

            <p className='ttr-mono text-xs uppercase tracking-widest text-[#6BC4EE] font-semibold mb-3'>
              {t('badge')}
            </p>

            <h2
              id='download-heading'
              className='ttr-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 max-w-2xl mx-auto leading-tight text-balance'
            >
              {t('heading')}
            </h2>

            <p className='text-base sm:text-lg text-[#A8B4C6] max-w-xl mx-auto mb-8 leading-relaxed'>
              {t('subtitle')}
            </p>

            <a
              {...getTrackedAppStoreLinkProps(
                'toothtrail',
                'download',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={t('ctaAria')}
              className='inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] rounded-xl bg-gradient-to-r from-[#2C6F94] to-[#3B8BB6] hover:from-[#347DA5] hover:to-[#489AC6] text-white text-base font-bold shadow-xl shadow-[#2C6F94]/35 transition-all hover:scale-[1.02] active:scale-[0.98]'
            >
              <AppleIcon className='text-xl' />
              <span>{t('cta')}</span>
            </a>

            <p className='text-xs sm:text-sm text-[#8592A6] mt-5'>
              {t('requirements')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
