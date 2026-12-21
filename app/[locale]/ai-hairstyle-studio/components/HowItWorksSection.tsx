'use client';

import { useTranslations } from 'next-intl';
import { ImageUp, SlidersHorizontal, Sparkles } from 'lucide-react';

const STEP_ICONS = [ImageUp, Sparkles, SlidersHorizontal];

export default function HowItWorksSection() {
  const t = useTranslations('AIHairstyle.howItWorks');

  return (
    <section
      id='how-it-works'
      className='py-20 sm:py-24 bg-white border-b border-[#EFE2DA] scroll-mt-16'
      aria-labelledby='how-it-works-heading'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-16'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#B8564B] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='how-it-works-heading'
            className='hs-display text-3xl sm:text-4xl font-extrabold text-[#2A1917] mb-4'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#6C554F] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 relative'>
          {STEP_ICONS.map((Icon, index) => (
            <div
              key={index}
              className='relative p-7 rounded-2xl bg-[#FFFBF8] border border-[#EFE2DA] flex flex-col'
            >
              <div className='flex items-center justify-between mb-6'>
                <span className='inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#2A1917] text-[#E6B8A2] text-sm font-bold'>
                  0{index + 1}
                </span>
                <div className='w-10 h-10 rounded-xl bg-[#FAF0EA] border border-[#E6B8A2]/45 text-[#B8564B] flex items-center justify-center'>
                  <Icon className='w-5 h-5' strokeWidth={2} />
                </div>
              </div>

              <h3 className='hs-display text-xl font-bold text-[#2A1917] mb-2.5'>
                {t(`steps.${index}.title`)}
              </h3>
              <p className='text-sm sm:text-[15px] text-[#6C554F] leading-relaxed'>
                {t(`steps.${index}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
