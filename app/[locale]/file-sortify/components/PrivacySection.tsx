'use client';

import { useTranslations } from 'next-intl';
import { HardDrive, Undo2, FolderLock, Check, X } from 'lucide-react';

const POINT_ICONS = [HardDrive, Undo2, FolderLock];

export default function PrivacySection() {
  const t = useTranslations('FileSortify.privacy');

  return (
    <section
      id='privacy'
      className='py-20 sm:py-24 bg-[#141417] text-[#E4E4E7] relative overflow-hidden fs-dark-dots scroll-mt-16'
      aria-labelledby='privacy-heading'
    >
      <div
        className='pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full opacity-20 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(13, 148, 136, 0.4) 0%, rgba(79, 70, 229, 0.3) 55%, transparent 75%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
          {/* Left Narrative */}
          <div className='lg:col-span-6'>
            <p className='fs-mono text-xs font-semibold uppercase tracking-widest text-[#2DD4BF] mb-3'>
              {t('eyebrow')}
            </p>
            <h2
              id='privacy-heading'
              className='fs-display text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight'
            >
              {t('heading')}
            </h2>
            <p className='text-base sm:text-lg text-[#A1A1AA] leading-relaxed mb-8'>
              {t('subtitle')}
            </p>

            <div className='space-y-5'>
              {[0, 1, 2].map((index) => {
                const Icon = POINT_ICONS[index];
                return (
                  <div key={index} className='flex items-start gap-3.5'>
                    <div className='w-9 h-9 rounded-lg bg-[#0D9488]/15 border border-[#2DD4BF]/30 text-[#2DD4BF] flex items-center justify-center shrink-0 mt-0.5'>
                      <Icon className='w-4 h-4' />
                    </div>
                    <div>
                      <h3 className='text-base font-semibold text-white mb-1'>
                        {t(`points.${index}.title`)}
                      </h3>
                      <p className='text-sm text-[#A1A1AA] leading-relaxed'>
                        {t(`points.${index}.desc`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: File Sortify vs Subscription Cleaners Comparison */}
          <div className='lg:col-span-6'>
            <div className='rounded-2xl bg-[#1C1C21] border border-white/10 overflow-hidden shadow-xl'>
              <div className='px-5 py-4 border-b border-white/10 bg-[#232329]/70'>
                <h3 className='text-sm sm:text-base font-semibold text-white'>
                  {t('compareTitle')}
                </h3>
              </div>

              <div className='divide-y divide-white/5 text-xs sm:text-sm'>
                <div className='grid grid-cols-12 px-5 py-3 bg-[#232329]/40 text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]'>
                  <div className='col-span-4' />
                  <div className='col-span-4 text-[#2DD4BF]'>File Sortify</div>
                  <div className='col-span-4 text-[#A1A1AA]'>
                    {t('compareOther')}
                  </div>
                </div>

                {[0, 1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className='grid grid-cols-12 px-5 py-4 items-center gap-2'
                  >
                    <div className='col-span-4 font-medium text-[#D4D4D8]'>
                      {t(`compareRows.${index}.label`)}
                    </div>
                    <div className='col-span-4 flex items-center gap-1.5 text-white font-medium'>
                      <Check className='w-3.5 h-3.5 text-[#2DD4BF] shrink-0' />
                      <span>{t(`compareRows.${index}.ours`)}</span>
                    </div>
                    <div className='col-span-4 flex items-center gap-1.5 text-[#A1A1AA]'>
                      <X className='w-3.5 h-3.5 text-[#F87171] shrink-0' />
                      <span>{t(`compareRows.${index}.theirs`)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
