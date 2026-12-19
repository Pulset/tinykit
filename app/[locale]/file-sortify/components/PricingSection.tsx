'use client';

import { useTranslations } from 'next-intl';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import { productConfig } from '../data/site-config';

export default function PricingSection() {
  const t = useTranslations('FileSortify.pricing');

  return (
    <section
      id='pricing'
      className='py-20 sm:py-24 bg-white border-b border-[#E2E6EE] scroll-mt-16'
      aria-labelledby='pricing-heading'
    >
      <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-14'>
          <p className='fs-mono text-xs font-semibold uppercase tracking-widest text-[#0066D6] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='pricing-heading'
            className='fs-display text-3xl sm:text-4xl font-bold text-[#111827] mb-4'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#4B5563] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch'>
          {/* Free Tier Card */}
          <div className='bg-[#F8F9FB] rounded-2xl border border-[#E2E6EE] p-7 sm:p-8 flex flex-col justify-between'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#E2E6EE] text-[#4B5563] mb-5'>
                {t('free.badge')}
              </span>
              <h3 className='fs-display text-2xl font-bold text-[#111827] mb-2'>
                {t('free.name')}
              </h3>
              <div className='flex items-baseline gap-2 mb-2'>
                <span className='fs-display fs-mono text-4xl font-extrabold text-[#111827]'>
                  {t('free.price')}
                </span>
              </div>
              <p className='text-sm text-[#4B5563] mb-6'>{t('free.period')}</p>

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
              href={productConfig.appStoreUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-white hover:bg-[#F1F4F9] text-[#111827] text-sm sm:text-base font-semibold border border-[#D4DAE4] transition-colors'
            >
              <FontAwesomeIcon
                name='fab fa-apple'
                className='text-lg'
                aria-hidden='true'
              />
              <span>{t('free.cta')}</span>
            </a>
          </div>

          {/* Pro Lifetime Card */}
          <div className='bg-white rounded-2xl border-2 border-[#0066D6] p-7 sm:p-8 shadow-lg shadow-[#0066D6]/10 flex flex-col justify-between relative'>
            <div>
              <span className='inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#065F46] border border-[#10B981]/30 mb-5'>
                {t('pro.badge')}
              </span>
              <h3 className='fs-display text-2xl font-bold text-[#111827] mb-2'>
                {t('pro.name')}
              </h3>
              <div className='flex items-baseline gap-2 mb-2'>
                <span className='fs-display fs-mono text-4xl font-extrabold text-[#0066D6]'>
                  {t('pro.price')}
                </span>
                <span className='text-sm font-medium text-[#4B5563]'>
                  {t('pro.unit')}
                </span>
              </div>
              <p className='text-sm text-[#4B5563] mb-6'>{t('pro.period')}</p>

              <ul className='space-y-3 mb-8'>
                {[0, 1, 2, 3, 4].map((index) => (
                  <li
                    key={index}
                    className='flex items-start gap-2.5 text-sm sm:text-[15px] text-[#111827]'
                  >
                    <CheckCircle2 className='w-4 h-4 text-[#0066D6] shrink-0 mt-0.5' />
                    <span>{t(`pro.features.${index}`)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                href={productConfig.appStoreUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#0066D6] hover:bg-[#007AFF] text-white text-sm sm:text-base font-semibold shadow-md shadow-[#0066D6]/20 transition-colors'
              >
                <FontAwesomeIcon
                  name='fab fa-apple'
                  className='text-lg'
                  aria-hidden='true'
                />
                <span>{t('pro.cta')}</span>
              </a>
              <p className='text-xs text-[#6B7280] mt-3 text-center leading-relaxed'>
                {t('pro.note')}
              </p>
            </div>
          </div>
        </div>

        {/* Early Supporters Reassurance Banner */}
        <div className='mt-8 rounded-2xl bg-[#F4F6FA] border border-[#E2E6EE] px-5 py-4 flex items-start sm:items-center gap-3.5'>
          <div className='w-9 h-9 rounded-xl bg-[#EAF3FF] text-[#0066D6] flex items-center justify-center shrink-0'>
            <HeartHandshake className='w-5 h-5' />
          </div>
          <p className='text-xs sm:text-sm text-[#374151] leading-relaxed'>
            <strong className='font-semibold text-[#111827]'>
              {t('legacyNoteTitle')}
            </strong>{' '}
            {t('legacyNoteBody')}
          </p>
        </div>
      </div>
    </section>
  );
}
