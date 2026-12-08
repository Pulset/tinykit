'use client';

import { useTranslations } from 'next-intl';
import {
  Tags,
  FileSpreadsheet,
  Printer,
  CopyCheck,
  Undo2,
  Cpu,
} from 'lucide-react';

const FEATURE_ICONS = [
  Tags,
  FileSpreadsheet,
  Printer,
  CopyCheck,
  Undo2,
  Cpu,
];

export default function FeaturesSection() {
  const t = useTranslations('TidyTally.features');

  return (
    <section
      id='features'
      className='py-20 sm:py-24 bg-[#F8F9FB] border-b border-[#E2E4E9] scroll-mt-16'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-2xl mb-12 sm:mb-14'>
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

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const Icon = FEATURE_ICONS[index];
            return (
              <div
                key={index}
                className='tt-card bg-white rounded-2xl border border-[#E2E4E9] p-6 flex flex-col'
              >
                <div className='w-11 h-11 rounded-xl bg-[#E8F2FF] text-[#0058BC] flex items-center justify-center mb-5'>
                  <Icon className='w-5 h-5' />
                </div>
                <h3 className='tt-display text-lg font-bold text-[#141821] mb-2.5'>
                  {t(`items.${index}.title`)}
                </h3>
                <p className='text-sm sm:text-[15px] text-[#4E5666] leading-relaxed'>
                  {t(`items.${index}.desc`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
