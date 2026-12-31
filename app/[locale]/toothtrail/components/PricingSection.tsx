import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2, Crown, Info, LockOpen } from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import type { ProductConfig } from '../data/site-config';

interface PricingSectionProps {
  productConfig: ProductConfig;
}

export default function PricingSection({ productConfig }: PricingSectionProps) {
  const t = useTranslations('ToothTrail.pricing');
  const locale = useLocale();

  return (
    <section
      id='pricing'
      className='py-20 sm:py-24 bg-white border-b border-[#E5E2DB] scroll-mt-16'
      aria-labelledby='pricing-heading'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-10'>
          <p className='ttr-mono text-xs font-semibold uppercase tracking-widest text-[#2C6F94] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='pricing-heading'
            className='ttr-display text-3xl sm:text-4xl font-extrabold text-[#141923] mb-4 text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#505A6B] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        {/* Zero Data Lock-In Guarantee Banner */}
        <div className='max-w-3xl mx-auto mb-10 rounded-2xl bg-[#ECFDF5] border border-[#2D8F63]/25 px-5 py-3.5 flex items-start sm:items-center gap-3'>
          <LockOpen className='w-4 h-4 text-[#2D8F63] shrink-0 mt-0.5 sm:mt-0' />
          <p className='text-xs sm:text-sm font-medium text-[#16573A] leading-relaxed'>
            {t('guarantee')}
          </p>
        </div>

        {/* 3 Plans Grid: Free | Lifetime (Featured) | Annual */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch'>
          {/* Free Tier */}
          <div className='rounded-2xl bg-[#F8F7F4] border border-[#E5E2DB] p-7 flex flex-col justify-between'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#E5E2DB] text-[#505A6B] mb-5'>
                {t('free.badge')}
              </span>
              <h3 className='ttr-display text-2xl font-bold text-[#141923] mb-2'>
                {t('free.name')}
              </h3>
              <p className='ttr-display ttr-mono text-4xl font-extrabold text-[#141923] mb-1.5'>
                {t('free.price')}
              </p>
              <p className='text-xs font-medium text-[#505A6B] mb-3'>
                {t('free.period')}
              </p>
              <p className='text-sm text-[#505A6B] mb-6 leading-relaxed'>
                {t('free.desc')}
              </p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3, 4].map((index) => (
                  <li
                    key={index}
                    className='flex items-start gap-2.5 text-sm text-[#323B49]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#2D8F63] shrink-0 mt-0.5' />
                    <span>{t(`free.features.${index}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'toothtrail',
                'pricing_free',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white hover:bg-[#F2F0EB] text-[#141923] text-sm font-semibold border border-[#D2CEC4] transition-colors'
            >
              <AppleIcon className='text-base' />
              <span>{t('free.cta')}</span>
            </a>
          </div>

          {/* Lifetime Pro (Highlighted) */}
          <div className='rounded-2xl bg-white border-2 border-[#2C6F94] p-7 shadow-xl shadow-[#2C6F94]/10 flex flex-col justify-between relative overflow-hidden'>
            <div
              className='pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#CCA140]/15 blur-2xl'
              aria-hidden='true'
            />
            <div className='relative z-10'>
              <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#CCA140] text-white mb-5'>
                <Crown className='w-3.5 h-3.5' />
                {t('lifetime.badge')}
              </span>
              <h3 className='ttr-display text-2xl font-bold text-[#141923] mb-2'>
                {t('lifetime.name')}
              </h3>
              <p className='ttr-display ttr-mono text-4xl font-extrabold text-[#2C6F94] mb-1.5'>
                {t('lifetime.price')}
              </p>
              <p className='text-xs font-semibold text-[#2C6F94] mb-3'>
                {t('lifetime.period')}
              </p>
              <p className='text-sm text-[#505A6B] mb-6 leading-relaxed'>
                {t('lifetime.desc')}
              </p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3, 4].map((index) => (
                  <li
                    key={index}
                    className='flex items-start gap-2.5 text-sm text-[#141923] font-medium'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#2C6F94] shrink-0 mt-0.5' />
                    <span>{t(`lifetime.features.${index}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'toothtrail',
                'pricing_lifetime',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='relative z-10 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#2C6F94] hover:bg-[#245D7D] text-white text-sm font-bold shadow-md shadow-[#2C6F94]/25 transition-colors'
            >
              <AppleIcon className='text-base' />
              <span>{t('lifetime.cta')}</span>
            </a>
          </div>

          {/* Annual Pro */}
          <div className='rounded-2xl bg-[#F8F7F4] border border-[#E5E2DB] p-7 flex flex-col justify-between'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#2C6F94]/10 text-[#2C6F94] border border-[#2C6F94]/20 mb-5'>
                {t('annual.badge')}
              </span>
              <h3 className='ttr-display text-2xl font-bold text-[#141923] mb-2'>
                {t('annual.name')}
              </h3>
              <p className='ttr-display ttr-mono text-4xl font-extrabold text-[#141923] mb-1.5'>
                {t('annual.price')}
              </p>
              <p className='text-xs font-medium text-[#505A6B] mb-3'>
                {t('annual.period')}
              </p>
              <p className='text-sm text-[#505A6B] mb-6 leading-relaxed'>
                {t('annual.desc')}
              </p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3, 4].map((index) => (
                  <li
                    key={index}
                    className='flex items-start gap-2.5 text-sm text-[#323B49]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#2C6F94] shrink-0 mt-0.5' />
                    <span>{t(`annual.features.${index}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'toothtrail',
                'pricing_annual',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white hover:bg-[#F2F0EB] text-[#141923] text-sm font-semibold border border-[#D2CEC4] transition-colors'
            >
              <AppleIcon className='text-base' />
              <span>{t('annual.cta')}</span>
            </a>
          </div>
        </div>

        {/* Store Pricing Transparency & Medical Disclaimer */}
        <div className='mt-8 rounded-2xl bg-[#F8F7F4] border border-[#E5E2DB] px-5 py-4 flex items-start gap-3.5'>
          <div className='w-8 h-8 rounded-lg bg-white border border-[#E5E2DB] text-[#2C6F94] flex items-center justify-center shrink-0 mt-0.5'>
            <Info className='w-4 h-4' />
          </div>
          <div className='space-y-1 text-xs sm:text-sm text-[#505A6B] leading-relaxed'>
            <p>{t('storeNote')}</p>
            <p className='text-[#6F7888]'>{t('disclaimer')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
