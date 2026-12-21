'use client';

import { useTranslations } from 'next-intl';
import {
  Columns2,
  Download,
  Palette,
  Scissors,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { HAIR_COLOR_SWATCHES } from '../data/page-data';

const FEATURE_ICONS = [
  Sparkles,
  Scissors,
  Palette,
  Columns2,
  Download,
  ShieldCheck,
];

export default function FeaturesSection() {
  const t = useTranslations('AIHairstyle.features');

  return (
    <section
      id='features'
      className='py-20 sm:py-24 bg-[#FFFBF8] border-b border-[#EFE2DA] scroll-mt-16'
      aria-labelledby='features-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-16'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#B8564B] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='features-heading'
            className='hs-display text-3xl sm:text-4xl font-extrabold text-[#2A1917] mb-4 text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#6C554F] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {FEATURE_ICONS.map((Icon, index) => (
            <div
              key={index}
              className='hs-card p-7 rounded-2xl bg-white border border-[#EFE2DA] flex flex-col justify-between'
            >
              <div>
                <div className='w-12 h-12 rounded-xl bg-[#FAF0EA] border border-[#E6B8A2]/45 text-[#B8564B] flex items-center justify-center mb-5'>
                  <Icon className='w-5 h-5' strokeWidth={2} />
                </div>
                <h3 className='hs-display text-lg sm:text-xl font-bold text-[#2A1917] mb-2.5'>
                  {t(`items.${index}.title`)}
                </h3>
                <p className='text-sm sm:text-[15px] text-[#6C554F] leading-relaxed'>
                  {t(`items.${index}.description`)}
                </p>
              </div>

              {index === 2 && (
                <div
                  className='flex items-center gap-1.5 mt-5 pt-4 border-t border-[#F4E9E3]'
                  aria-hidden='true'
                >
                  {HAIR_COLOR_SWATCHES.map((hex) => (
                    <span
                      key={hex}
                      className='w-4 h-4 rounded-full border border-black/10'
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
