import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2 } from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import type { ProductConfig } from '../data/site-config';

interface PricingSectionProps {
  productConfig: ProductConfig;
}

export default function PricingSection({ productConfig }: PricingSectionProps) {
  const t = useTranslations('TidyTally.pricing');
  const locale = useLocale();

  return (
    <section
      id='pricing'
      className='py-20 sm:py-24 bg-white border-b border-[#E2E4E9] scroll-mt-16'
    >
      <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-14'>
          <p className='tt-mono text-xs font-semibold uppercase tracking-widest text-[#0058BC] mb-3'>
            {t('eyebrow')}
          </p>
          <h2 className='tt-display text-3xl sm:text-4xl font-bold text-[#141821] mb-4'>
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#4E5666] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch'>
          {/* Free Tier Card */}
          <div className='bg-[#F8F9FB] rounded-2xl border border-[#E2E4E9] p-7 sm:p-8 flex flex-col justify-between'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#E2E4E9] text-[#4E5666] mb-5'>
                {t('free.badge')}
              </span>
              <h3 className='tt-display text-2xl font-bold text-[#141821] mb-2'>
                {t('free.name')}
              </h3>
              <div className='flex items-baseline gap-2 mb-2'>
                <span className='tt-display tt-mono text-4xl font-extrabold text-[#141821]'>
                  {t('free.price')}
                </span>
              </div>
              <p className='text-sm text-[#4E5666] mb-6'>{t('free.period')}</p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3, 4].map((index) => (
                  <li
                    key={index}
                    className='flex items-start gap-2.5 text-sm sm:text-[15px] text-[#374151]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#059669] shrink-0 mt-0.5' />
                    <span>{t(`free.features.${index}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'tidytally',
                'pricing_free',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white hover:bg-[#F1F3F6] text-[#141821] text-sm sm:text-base font-semibold border border-[#D4D9E2] transition-colors'
            >
              <AppleIcon className='text-lg' />
              <span>{t('free.cta')}</span>
            </a>
          </div>

          {/* Pro Lifetime Card */}
          <div className='bg-white rounded-2xl border-2 border-[#0058BC] p-7 sm:p-8 shadow-lg shadow-[#0058BC]/10 flex flex-col justify-between relative'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#065F46] border border-[#10B981]/30 mb-5'>
                {t('pro.badge')}
              </span>
              <h3 className='tt-display text-2xl font-bold text-[#141821] mb-2'>
                {t('pro.name')}
              </h3>
              <div className='flex items-baseline gap-2 mb-2'>
                <span className='tt-display tt-mono text-4xl font-extrabold text-[#0058BC]'>
                  {t('pro.price')}
                </span>
              </div>
              <p className='text-sm text-[#4E5666] mb-6'>{t('pro.period')}</p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3, 4].map((index) => (
                  <li
                    key={index}
                    className='flex items-start gap-2.5 text-sm sm:text-[15px] text-[#141821]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#0058BC] shrink-0 mt-0.5' />
                    <span>{t(`pro.features.${index}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                {...getTrackedAppStoreLinkProps(
                  'tidytally',
                  'pricing_pro',
                  locale,
                  productConfig.appStoreUrl,
                )}
                target='_blank'
                rel='noopener noreferrer'
                className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#0058BC] hover:bg-[#006EE6] text-white text-sm sm:text-base font-semibold shadow-md shadow-[#0058BC]/20 transition-colors'
              >
                <AppleIcon className='text-lg' />
                <span>{t('pro.cta')}</span>
              </a>
              <p className='text-xs text-[#6B7280] mt-3 text-center leading-relaxed'>
                {t('pro.note')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
