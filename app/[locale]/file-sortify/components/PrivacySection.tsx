'use client';

import { useTranslations } from 'next-intl';
import {
  ShieldCheck,
  HardDrive,
  Undo2,
  FolderLock,
  Check,
  X,
} from 'lucide-react';

const POINT_ICONS = [HardDrive, Undo2, FolderLock];

export default function PrivacySection() {
  const t = useTranslations('FileSortify.privacy');

  return (
    <section
      id='privacy'
      className='py-20 sm:py-24 bg-[#0B1220] text-[#E5E9F0] relative overflow-hidden fs-dark-grid scroll-mt-16'
      aria-labelledby='privacy-heading'
    >
      <div
        className='pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full opacity-20 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.35) 0%, rgba(0, 102, 214, 0.25) 55%, transparent 75%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start'>
          {/* Left Narrative */}
          <div className='lg:col-span-6'>
            <p className='fs-mono text-xs font-semibold uppercase tracking-widest text-[#34D399] mb-3'>
              {t('eyebrow')}
            </p>
            <h2
              id='privacy-heading'
              className='fs-display text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight'
            >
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

          {/* Right Column: Verified Sandbox Entitlements + Comparison */}
          <div className='lg:col-span-6 space-y-6'>
            {/* Real macOS Sandbox Manifest Card */}
            <div className='rounded-2xl bg-[#111A2E] border border-white/10 overflow-hidden shadow-xl'>
              <div className='px-4 py-3 bg-[#16223A] border-b border-white/10 flex items-center justify-between gap-2'>
                <div className='flex items-center gap-2 text-xs font-semibold text-white'>
                  <ShieldCheck className='w-4 h-4 text-[#34D399]' />
                  <span>{t('sandboxTitle')}</span>
                </div>
                <span className='fs-mono text-[11px] text-[#34D399]'>
                  com.minimal.filesortify
                </span>
              </div>

              <div className='p-5 fs-mono text-xs sm:text-[13px] space-y-2.5 leading-relaxed'>
                <div className='flex items-center justify-between gap-2 py-1 border-b border-white/5'>
                  <span className='text-[#94A3B8] truncate'>
                    app-sandbox
                  </span>
                  <span className='px-2 py-0.5 rounded bg-[#10B981]/15 text-[#34D399] font-semibold shrink-0'>
                    true
                  </span>
                </div>
                <div className='flex items-center justify-between gap-2 py-1 border-b border-white/5'>
                  <span className='text-[#94A3B8] truncate'>
                    files.user-selected.read-write
                  </span>
                  <span className='px-2 py-0.5 rounded bg-[#10B981]/15 text-[#34D399] font-semibold shrink-0'>
                    true
                  </span>
                </div>
                <div className='flex items-center justify-between gap-2 py-1 border-b border-white/5'>
                  <span className='text-[#94A3B8] truncate'>
                    files.bookmarks.app-scope
                  </span>
                  <span className='px-2 py-0.5 rounded bg-[#10B981]/15 text-[#34D399] font-semibold shrink-0'>
                    true
                  </span>
                </div>
                <div className='flex items-center justify-between gap-2 py-1 border-b border-white/5'>
                  <span className='text-[#94A3B8] truncate'>
                    {t('manifestUploadKey')}
                  </span>
                  <span className='px-2 py-0.5 rounded bg-[#10B981]/15 text-[#34D399] font-semibold shrink-0'>
                    {t('manifestUploadVal')}
                  </span>
                </div>
                <div className='flex items-center justify-between gap-2 py-1'>
                  <span className='text-[#94A3B8] truncate'>
                    {t('manifestIapKey')}
                  </span>
                  <span className='px-2 py-0.5 rounded bg-[#10B981]/15 text-[#34D399] font-semibold shrink-0'>
                    StoreKit 2
                  </span>
                </div>
              </div>

              <div className='px-5 py-2.5 bg-[#0D1526] border-t border-white/5 text-[11px] text-[#94A3B8]'>
                {t('sandboxCaption')}
              </div>
            </div>

            {/* File Sortify vs Subscription Cleaners Comparison */}
            <div className='rounded-2xl bg-[#111A2E] border border-white/10 overflow-hidden'>
              <div className='px-5 py-3.5 border-b border-white/10'>
                <h3 className='text-sm font-semibold text-white'>
                  {t('compareTitle')}
                </h3>
              </div>

              <div className='divide-y divide-white/5 text-xs sm:text-sm'>
                <div className='grid grid-cols-12 px-5 py-2.5 bg-[#16223A]/70 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]'>
                  <div className='col-span-4' />
                  <div className='col-span-4 text-[#34D399]'>
                    File Sortify
                  </div>
                  <div className='col-span-4 text-[#94A3B8]'>
                    {t('compareOther')}
                  </div>
                </div>

                {[0, 1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className='grid grid-cols-12 px-5 py-3 items-center gap-2'
                  >
                    <div className='col-span-4 font-medium text-[#CBD5E1]'>
                      {t(`compareRows.${index}.label`)}
                    </div>
                    <div className='col-span-4 flex items-center gap-1.5 text-white font-medium'>
                      <Check className='w-3.5 h-3.5 text-[#34D399] shrink-0' />
                      <span>{t(`compareRows.${index}.ours`)}</span>
                    </div>
                    <div className='col-span-4 flex items-center gap-1.5 text-[#94A3B8]'>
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
