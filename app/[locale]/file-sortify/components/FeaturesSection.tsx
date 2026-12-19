'use client';

import { useTranslations } from 'next-intl';
import {
  Eye,
  SlidersHorizontal,
  Radio,
  Undo2,
  ShieldCheck,
  Cpu,
} from 'lucide-react';

const FEATURE_META = [
  { icon: Eye, tier: 'free' as const },
  { icon: SlidersHorizontal, tier: 'free' as const },
  { icon: Radio, tier: 'pro' as const },
  { icon: Undo2, tier: 'free' as const },
  { icon: ShieldCheck, tier: 'free' as const },
  { icon: Cpu, tier: 'all' as const },
];

export default function FeaturesSection() {
  const t = useTranslations('FileSortify.features');

  return (
    <section
      id='features'
      className='py-20 sm:py-24 bg-[#F8F9FB] border-b border-[#E2E6EE] scroll-mt-16'
      aria-labelledby='features-heading'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-2xl mb-12 sm:mb-14'>
          <p className='fs-mono text-xs font-semibold uppercase tracking-widest text-[#0066D6] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='features-heading'
            className='fs-display text-3xl sm:text-4xl font-bold text-[#111827] mb-4'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#4B5563] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {FEATURE_META.map((meta, index) => {
            const Icon = meta.icon;
            return (
              <div
                key={index}
                className='fs-card bg-white rounded-2xl border border-[#E2E6EE] p-6 flex flex-col'
              >
                <div className='flex items-center justify-between gap-3 mb-5'>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      meta.tier === 'pro'
                        ? 'bg-[#EEF2FF] text-[#4F46E5]'
                        : 'bg-[#EAF3FF] text-[#0066D6]'
                    }`}
                  >
                    <Icon className='w-5 h-5' />
                  </div>
                  {meta.tier === 'pro' && (
                    <span className='fs-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] border border-[#C7D2FE]'>
                      PRO
                    </span>
                  )}
                  {meta.tier === 'free' && (
                    <span className='fs-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]'>
                      {t('freeBadge')}
                    </span>
                  )}
                </div>

                <h3 className='fs-display text-lg font-bold text-[#111827] mb-2.5'>
                  {t(`items.${index}.title`)}
                </h3>
                <p className='text-sm sm:text-[15px] text-[#4B5563] leading-relaxed'>
                  {t(`items.${index}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
