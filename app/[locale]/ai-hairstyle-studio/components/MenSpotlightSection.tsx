'use client';

import { useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { useEarlyPreload } from '@/lib/use-early-preload';
import {
  getPortraitUrl,
  getRegionForLocale,
  MEN_PORTRAITS,
} from '../data/page-data';
import { productConfig } from '../data/site-config';
import BeforeAfterComparison from './BeforeAfterComparison';

export default function MenSpotlightSection() {
  const t = useTranslations('AIHairstyle.menSpotlight');
  const tStudio = useTranslations('AIHairstyle.studio');
  const locale = useLocale();
  const region = getRegionForLocale(locale);
  const portraitSet = MEN_PORTRAITS[region];

  const [activePresetId, setActivePresetId] = useState(
    portraitSet.presets[0].id,
  );
  const sectionRef = useRef<HTMLElement | null>(null);
  const preloadUrls = useMemo(
    () => [
      getPortraitUrl(portraitSet.before),
      ...portraitSet.presets.map((p) => getPortraitUrl(p.imageName)),
    ],
    [portraitSet],
  );
  const preloadReady = useEarlyPreload(sectionRef, preloadUrls);

  const activePreset =
    portraitSet.presets.find((p) => p.id === activePresetId) ??
    portraitSet.presets[0];

  return (
    <section
      ref={sectionRef}
      id='men'
      className='py-20 sm:py-24 bg-[#1A1413] text-[#F5ECE7] relative overflow-hidden hs-dark-dots scroll-mt-16'
      aria-labelledby='men-heading'
    >
      {/* Subtle warm bronze studio spotlight */}
      <div
        className='pointer-events-none absolute -top-28 right-0 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(230, 184, 162, 0.35) 0%, rgba(184, 86, 75, 0.16) 55%, transparent 78%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'>
          {/* Left Interactive Men's Before/After Comparison */}
          <div className='lg:col-span-5 order-2 lg:order-1'>
            <div className='max-w-[400px] mx-auto'>
              <BeforeAfterComparison
                beforeImageName={portraitSet.before}
                presets={portraitSet.presets}
                activePresetId={activePreset.id}
                beforeLabel={tStudio('beforeLabel')}
                afterLabel={tStudio('afterLabel')}
                activePresetLabel={tStudio(activePreset.labelKey)}
                dragHintAria={tStudio('dragHint')}
                beforeAlt={t('beforeAlt')}
                afterAlt={t('afterAlt', {
                  style: tStudio(activePreset.labelKey),
                })}
                theme='dark'
                preloadReady={preloadReady}
              />
            </div>
          </div>

          {/* Right Narrative + 3 Clickable Look Cards */}
          <div className='lg:col-span-7 order-1 lg:order-2'>
            <p className='text-xs font-bold uppercase tracking-widest text-[#E6B8A2] mb-3'>
              {t('eyebrow')}
            </p>
            <h2
              id='men-heading'
              className='hs-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight mb-4'
            >
              {t('heading')}
            </h2>
            <p className='text-base sm:text-lg text-[#C9B9B2] leading-relaxed mb-8 max-w-xl'>
              {t('subtitle')}
            </p>

            {/* 3 Visual Style Thumbnail Cards */}
            <div
              className='grid grid-cols-3 gap-3 sm:gap-4 mb-8'
              role='tablist'
              aria-label={t('chooseStyleAria')}
            >
              {portraitSet.presets.map((preset) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type='button'
                    role='tab'
                    aria-selected={isSelected}
                    onClick={() => setActivePresetId(preset.id)}
                    className={`group relative rounded-2xl overflow-hidden text-left transition-all cursor-pointer bg-[#241C1A] ${
                      isSelected
                        ? 'ring-2 ring-[#E6B8A2] shadow-lg shadow-black/40 -translate-y-0.5'
                        : 'ring-1 ring-white/12 opacity-80 hover:opacity-100 hover:ring-white/30'
                    }`}
                  >
                    <div className='aspect-[3/4] w-full overflow-hidden'>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getPortraitUrl(preset.imageName)}
                        alt={tStudio(preset.labelKey)}
                        width={540}
                        height={720}
                        loading={preloadReady ? 'eager' : 'lazy'}
                        fetchPriority='low'
                        decoding='async'
                        className='w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105'
                      />
                    </div>
                    <div className='p-2.5 sm:p-3 flex items-center gap-2 bg-[#241C1A]'>
                      <span
                        className='w-2.5 h-2.5 rounded-full border border-white/60 shrink-0'
                        style={{ backgroundColor: preset.swatch }}
                      />
                      <span className='text-xs sm:text-sm font-semibold text-white truncate'>
                        {tStudio(preset.labelKey)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
              <a
                {...getTrackedAppStoreLinkProps(
                  'ai-hairstyle-studio',
                  'men_spotlight',
                  locale,
                  productConfig.appStoreUrl,
                )}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[50px] rounded-xl bg-[#E6B8A2] hover:bg-[#DDB099] text-[#2A1917] text-sm sm:text-base font-bold shadow-md transition-colors'
              >
                <AppleIcon className='text-lg' />
                <span>{t('cta')}</span>
              </a>
              <p className='text-xs sm:text-sm text-[#A9958D]'>
                {t('helperNote')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
