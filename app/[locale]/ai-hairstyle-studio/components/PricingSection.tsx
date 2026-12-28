import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2, Info } from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { productConfig } from '../data/site-config';

export default function PricingSection() {
  const t = useTranslations('AIHairstyle.pricing');
  const locale = useLocale();

  return (
    <section
      id='pricing'
      className='py-20 sm:py-24 bg-[#FFFBF8] border-b border-[#EFE2DA] scroll-mt-16'
      aria-labelledby='pricing-heading'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-14'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#B8564B] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='pricing-heading'
            className='hs-display text-3xl sm:text-4xl font-extrabold text-[#2A1917] mb-4'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#6C554F] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch'>
          {/* Tier 1: Free Preview */}
          <div className='bg-white rounded-2xl border border-[#EFE2DA] p-7 flex flex-col justify-between'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF0EA] text-[#8E443B] border border-[#E6B8A2]/50 mb-5'>
                {t('free.badge')}
              </span>
              <h3 className='hs-display text-2xl font-bold text-[#2A1917] mb-2'>
                {t('free.name')}
              </h3>
              <p className='hs-display text-3xl font-extrabold text-[#2A1917] mb-2'>
                {t('free.priceLabel')}
              </p>
              <p className='text-sm text-[#6C554F] mb-6'>{t('free.desc')}</p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3].map((idx) => (
                  <li
                    key={idx}
                    className='flex items-start gap-2.5 text-sm text-[#4A3834]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#B8564B] shrink-0 mt-0.5' />
                    <span>{t(`free.features.${idx}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'ai-hairstyle-studio',
                'pricing_free',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#FAF0EA] hover:bg-[#F4E4DA] text-[#2A1917] text-sm font-semibold border border-[#E6B8A2]/60 transition-colors'
            >
              <AppleIcon className='text-base' />
              <span>{t('free.cta')}</span>
            </a>
          </div>

          {/* Tier 2: Flexible Credit Packs */}
          <div className='bg-white rounded-2xl border border-[#EFE2DA] p-7 flex flex-col justify-between'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF0EA] text-[#8E443B] border border-[#E6B8A2]/50 mb-5'>
                {t('credits.badge')}
              </span>
              <h3 className='hs-display text-2xl font-bold text-[#2A1917] mb-2'>
                {t('credits.name')}
              </h3>
              <p className='hs-display text-3xl font-extrabold text-[#2A1917] mb-2'>
                {t('credits.priceLabel')}
              </p>
              <p className='text-sm text-[#6C554F] mb-6'>{t('credits.desc')}</p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3].map((idx) => (
                  <li
                    key={idx}
                    className='flex items-start gap-2.5 text-sm text-[#4A3834]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#B8564B] shrink-0 mt-0.5' />
                    <span>{t(`credits.features.${idx}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'ai-hairstyle-studio',
                'pricing_credits',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white hover:bg-[#FAF0EA] text-[#2A1917] text-sm font-semibold border border-[#DEC8BC] transition-colors'
            >
              <AppleIcon className='text-base' />
              <span>{t('credits.cta')}</span>
            </a>
          </div>

          {/* Tier 3: Unlimited Subscription (Highlighted) */}
          <div className='bg-[#2A1917] text-white rounded-2xl border-2 border-[#2A1917] p-7 shadow-xl shadow-[#2A1917]/15 flex flex-col justify-between relative'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#E6B8A2] text-[#2A1917] mb-5'>
                {t('subscription.badge')}
              </span>
              <h3 className='hs-display text-2xl font-bold text-white mb-2'>
                {t('subscription.name')}
              </h3>
              <p className='hs-display text-3xl font-extrabold text-[#E6B8A2] mb-2'>
                {t('subscription.priceLabel')}
              </p>
              <p className='text-sm text-[#D6C6BF] mb-6'>
                {t('subscription.desc')}
              </p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3].map((idx) => (
                  <li
                    key={idx}
                    className='flex items-start gap-2.5 text-sm text-[#F5ECE7]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#E6B8A2] shrink-0 mt-0.5' />
                    <span>{t(`subscription.features.${idx}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'ai-hairstyle-studio',
                'pricing_sub',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#E6B8A2] hover:bg-[#DDB099] text-[#2A1917] text-sm font-bold shadow-md transition-colors'
            >
              <AppleIcon className='text-base' />
              <span>{t('subscription.cta')}</span>
            </a>
          </div>
        </div>

        {/* Regional App Store Pricing & Renewal Transparency Note */}
        <div className='mt-8 rounded-2xl bg-[#FAF0EA]/75 border border-[#EFE2DA] px-5 py-4 flex items-start gap-3.5'>
          <div className='w-8 h-8 rounded-lg bg-white border border-[#EFE2DA] text-[#B8564B] flex items-center justify-center shrink-0 mt-0.5'>
            <Info className='w-4 h-4' />
          </div>
          <p className='text-xs sm:text-sm text-[#6C554F] leading-relaxed'>
            {t('storeNote')}
          </p>
        </div>
      </div>
    </section>
  );
}
