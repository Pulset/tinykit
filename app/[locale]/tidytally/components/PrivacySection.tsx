'use client';

import { useTranslations } from 'next-intl';
import { WifiOff, UserX, FolderCheck, Check, X } from 'lucide-react';

const POINT_ICONS = [WifiOff, UserX, FolderCheck];

export default function PrivacySection() {
  const t = useTranslations('TidyTally.privacy');

  return (
    <section
      id='privacy'
      className='py-20 sm:py-24 bg-[#0B1220] text-[#E5E9F0] relative overflow-hidden tt-dark-grid scroll-mt-16'
    >
      <div
        className='pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full opacity-20 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.35) 0%, rgba(0, 88, 188, 0.25) 55%, transparent 75%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        {/* Split Layout: Narrative + Comparison Table */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
          <div className='lg:col-span-6'>
            <p className='tt-mono text-xs font-semibold uppercase tracking-widest text-[#34D399] mb-3'>
              {t('eyebrow')}
            </p>
            <h2 className='tt-display text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight'>
              {t('heading')}
            </h2>
            <p className='text-base sm:text-lg text-[#A3B1C6] leading-relaxed mb-8'>
              {t('subtitle')}
            </p>

            <div className='space-y-5'>
              {[0, 1, 2].map((index) => {
                const Icon = POINT_ICONS[index];
                return (
                  <div key={index} className='flex items-start gap-3.5'>
                    <div className='w-9 h-9 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 text-[#34D399] flex items-center justify-center shrink-0 mt-0.5'>
                      <Icon className='w-4 h-4' />
                    </div>
                    <div>
                      <h3 className='text-base font-semibold text-white mb-1'>
                        {t(`points.${index}.title`)}
                      </h3>
                      <p className='text-sm text-[#A3B1C6] leading-relaxed'>
                        {t(`points.${index}.desc`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: TidyTally vs Cloud Comparison */}
          <div className='lg:col-span-6'>
            <div className='rounded-2xl bg-[#111A2E] border border-white/10 overflow-hidden shadow-xl'>
              <div className='px-5 py-3.5 border-b border-white/10 flex items-center justify-between'>
                <h3 className='text-sm font-semibold text-white'>
                  {t('compareTitle')}
                </h3>
              </div>

              <div className='divide-y divide-white/5 text-xs sm:text-sm'>
                <div className='grid grid-cols-12 px-5 py-2.5 bg-[#16223A]/70 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]'>
                  <div className='col-span-4' />
                  <div className='col-span-4 text-[#34D399]'>
                    {t('compareTidy')}
                  </div>
                  <div className='col-span-4 text-[#94A3B8]'>
                    {t('compareCloud')}
                  </div>
                </div>

                {[0, 1, 2, 3, 4].map((index) => (
                  <div
                    key={index}
                    className='grid grid-cols-12 px-5 py-3 items-center gap-2'
                  >
                    <div className='col-span-4 font-medium text-[#CBD5E1]'>
                      {t(`compareRows.${index}.label`)}
                    </div>
                    <div className='col-span-4 flex items-center gap-1.5 text-white font-medium'>
                      <Check className='w-3.5 h-3.5 text-[#34D399] shrink-0' />
                      <span>{t(`compareRows.${index}.tidy`)}</span>
                    </div>
                    <div className='col-span-4 flex items-center gap-1.5 text-[#94A3B8]'>
                      <X className='w-3.5 h-3.5 text-[#F87171] shrink-0' />
                      <span>{t(`compareRows.${index}.cloud`)}</span>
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
