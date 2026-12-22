'use client';

import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2, Info, Sparkles } from 'lucide-react';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import type { ProductConfig } from '../data/site-config';
import { getTrackedAppStoreUrl, trackAppStoreClick } from '../lib/analytics';

interface PricingSectionProps {
  productConfig: ProductConfig;
}

export default function PricingSection({ productConfig }: PricingSectionProps) {
  const t = useTranslations('SleepFlow.pricing');
  const locale = useLocale();

  return (
    <section
      id='pricing'
      className='py-20 sm:py-24 bg-[#0A0B14] border-b border-white/[0.07] scroll-mt-16'
      aria-labelledby='pricing-heading'
    >
      <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-14'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#97A3FF] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='pricing-heading'
            className='sf-display text-3xl sm:text-4xl font-extrabold text-[#E7E9F5] mb-4 text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#B3B8D4] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch'>
          {/* Tier 1: Free */}
          <div className='rounded-3xl bg-[#14172A] border border-white/[0.09] p-7 sm:p-8 flex flex-col justify-between'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/[0.06] text-[#B3B8D4] border border-white/10 mb-5'>
                {t('free.badge')}
              </span>
              <h3 className='sf-display text-2xl font-bold text-[#E7E9F5] mb-2'>
                {t('free.name')}
              </h3>
              <p className='sf-display text-3xl font-extrabold text-white mb-2'>
                {t('free.priceLabel')}
              </p>
              <p className='text-sm text-[#B3B8D4] mb-6 leading-relaxed'>
                {t('free.desc')}
              </p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3, 4].map((idx) => (
                  <li
                    key={idx}
                    className='flex items-start gap-2.5 text-sm text-[#E7E9F5]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#6FD39A] shrink-0 mt-0.5' />
                    <span>{t(`free.features.${idx}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={getTrackedAppStoreUrl(
                'pricing_free',
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => trackAppStoreClick('pricing_free', locale)}
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white text-sm font-semibold border border-white/15 transition-colors'
            >
              <FontAwesomeIcon
                name='fab fa-apple'
                className='text-base'
                aria-hidden='true'
              />
              <span>{t('free.cta')}</span>
            </a>
          </div>

          {/* Tier 2: SleepFlow Premium */}
          <div className='rounded-3xl bg-gradient-to-b from-[#1D2245] to-[#14172A] border-2 border-[#6B78E8]/70 p-7 sm:p-8 shadow-2xl shadow-[#6B78E8]/15 flex flex-col justify-between relative overflow-hidden'>
            <div
              className='pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#6B78E8]/25 blur-3xl'
              aria-hidden='true'
            />

            <div className='relative z-10'>
              <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#97A3FF] text-[#0A0B14] mb-5'>
                <Sparkles className='w-3 h-3' />
                {t('premium.badge')}
              </span>
              <h3 className='sf-display text-2xl font-bold text-white mb-2'>
                {t('premium.name')}
              </h3>
              <p className='sf-display text-3xl font-extrabold text-[#BCC4FF] mb-2'>
                {t('premium.priceLabel')}
              </p>
              <p className='text-sm text-[#B3B8D4] mb-6 leading-relaxed'>
                {t('premium.desc')}
              </p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3, 4].map((idx) => (
                  <li
                    key={idx}
                    className='flex items-start gap-2.5 text-sm text-[#E7E9F5]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#97A3FF] shrink-0 mt-0.5' />
                    <span>{t(`premium.features.${idx}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={getTrackedAppStoreUrl(
                'pricing_premium',
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => trackAppStoreClick('pricing_premium', locale)}
              className='relative z-10 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-gradient-to-r from-[#6B78E8] to-[#7C8AFF] hover:from-[#7A87F2] hover:to-[#8B98FF] text-white text-sm font-bold shadow-lg shadow-[#6B78E8]/30 transition-all'
            >
              <FontAwesomeIcon
                name='fab fa-apple'
                className='text-base'
                aria-hidden='true'
              />
              <span>{t('premium.cta')}</span>
            </a>
          </div>
        </div>

        {/* Store Pricing Transparency & Non-Medical Note */}
        <div className='mt-8 rounded-2xl bg-[#14172A]/80 border border-white/[0.08] px-5 py-4 flex items-start gap-3.5'>
          <div className='w-8 h-8 rounded-lg bg-[#1A1E35] border border-white/10 text-[#97A3FF] flex items-center justify-center shrink-0 mt-0.5'>
            <Info className='w-4 h-4' />
          </div>
          <div className='space-y-1.5 text-xs sm:text-sm text-[#B3B8D4] leading-relaxed'>
            <p>{t('storeNote')}</p>
            <p className='text-[#6F7498]'>{t('disclaimer')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
