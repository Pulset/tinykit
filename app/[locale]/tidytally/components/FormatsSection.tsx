'use client';

import { useTranslations } from 'next-intl';
import { FileCode2, FileText, ScanLine, Globe2 } from 'lucide-react';

const LAYER_ICONS = [FileCode2, FileText, ScanLine];

export default function FormatsSection() {
  const t = useTranslations('TidyTally.formats');

  return (
    <section
      id='formats'
      className='py-20 sm:py-24 bg-white border-b border-[#E2E4E9] scroll-mt-16'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Header */}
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

        {/* 3-Layer Waterfall Cards */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mb-16'>
          {[0, 1, 2].map((index) => {
            const Icon = LAYER_ICONS[index];
            return (
              <div
                key={index}
                className='tt-card bg-[#F8F9FB] rounded-2xl border border-[#E2E4E9] p-6 flex flex-col justify-between'
              >
                <div>
                  <div className='flex items-center justify-between gap-2 mb-5'>
                    <span className='w-10 h-10 rounded-xl bg-white border border-[#E2E4E9] flex items-center justify-center text-[#0058BC] shadow-2xs'>
                      <Icon className='w-5 h-5' />
                    </span>
                    <span className='tt-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#065F46]'>
                      {t(`layers.${index}.speed`)}
                    </span>
                  </div>

                  <div className='tt-mono text-xs font-semibold text-[#0058BC] mb-1.5'>
                    {t(`layers.${index}.step`)}
                  </div>
                  <h3 className='tt-display text-lg font-bold text-[#141821] mb-2.5'>
                    {t(`layers.${index}.title`)}
                  </h3>
                  <p className='text-sm sm:text-[15px] text-[#4E5666] leading-relaxed'>
                    {t(`layers.${index}.desc`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Regional Workflows */}
        <div className='pt-12 border-t border-[#E2E4E9]'>
          <div className='flex items-center gap-2 mb-8'>
            <Globe2 className='w-5 h-5 text-[#0058BC]' />
            <h3 className='tt-display text-xl sm:text-2xl font-bold text-[#141821]'>
              {t('regionsHeading')}
            </h3>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className='tt-card bg-white rounded-2xl border border-[#E2E4E9] p-6'
              >
                <span className='inline-block tt-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#E8F2FF] text-[#003D82] mb-4'>
                  {t(`regions.${index}.tag`)}
                </span>
                <h4 className='tt-display text-lg font-bold text-[#141821] mb-2'>
                  {t(`regions.${index}.title`)}
                </h4>
                <p className='text-sm sm:text-[15px] text-[#4E5666] leading-relaxed'>
                  {t(`regions.${index}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
