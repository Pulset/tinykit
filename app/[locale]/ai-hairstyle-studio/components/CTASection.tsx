import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { productConfig, siteConfig } from '../data/site-config';

export default function CTASection() {
  const t = useTranslations('AIHairstyle.cta');
  const locale = useLocale();

  return (
    <section
      className='py-20 sm:py-24 bg-[#FFFBF8]'
      aria-labelledby='cta-heading'
    >
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='rounded-3xl bg-[#2A1917] text-white p-8 sm:p-12 lg:p-16 text-center shadow-2xl shadow-[#2A1917]/20 relative overflow-hidden border border-white/10'>
          <div
            className='pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E6B8A2]/25 blur-3xl'
            aria-hidden='true'
          />
          <div
            className='pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#B8564B]/25 blur-3xl'
            aria-hidden='true'
          />

          <div className='relative z-10'>
            <Image
              src={siteConfig.logo}
              alt='AI Hairstyle Studio'
              width={72}
              height={72}
              className='w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl mx-auto mb-6 shadow-lg ring-1 ring-white/20 bg-white'
            />

            <p className='text-xs uppercase tracking-widest text-[#E6B8A2] font-bold mb-3'>
              {t('badge')}
            </p>

            <h2
              id='cta-heading'
              className='hs-display text-3xl sm:text-4xl font-extrabold text-white mb-4 max-w-2xl mx-auto leading-tight text-balance'
            >
              {t('heading')}
            </h2>

            <p className='text-base sm:text-lg text-[#D6C6BF] max-w-xl mx-auto mb-8 leading-relaxed'>
              {t('subtitle')}
            </p>

            <a
              {...getTrackedAppStoreLinkProps(
                'ai-hairstyle-studio',
                'cta',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={t('buttonAria')}
              className='inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] rounded-xl bg-white hover:bg-[#FAF0EA] text-[#2A1917] text-base font-bold shadow-lg transition-colors'
            >
              <AppleIcon className='text-xl' />
              <span>{t('button')}</span>
            </a>

            <p className='text-xs sm:text-sm text-[#B8A49C] mt-5'>
              {t('requirements')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
