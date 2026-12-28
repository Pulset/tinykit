'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2, Images, Sparkles, Wand2 } from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import {
  getRegionForLocale,
  HAIR_COLOR_SWATCHES,
  WOMEN_PORTRAITS,
} from '../data/page-data';
import { productConfig } from '../data/site-config';
import BeforeAfterComparison from './BeforeAfterComparison';

export default function HeroSection() {
  const t = useTranslations('AIHairstyle.hero');
  const tStudio = useTranslations('AIHairstyle.studio');
  const locale = useLocale();
  const region = getRegionForLocale(locale);
  const portraitSet = WOMEN_PORTRAITS[region];

  const [activePresetId, setActivePresetId] = useState(
    portraitSet.presets[0].id,
  );

  const activePreset =
    portraitSet.presets.find((p) => p.id === activePresetId) ??
    portraitSet.presets[0];

  return (
    <section
      id='studio'
      className='relative overflow-hidden bg-gradient-to-b from-white via-[#FFFBF8] to-[#FAF0EA]/65 pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-24 border-b border-[#EFE2DA]'
      aria-labelledby='hero-heading'
    >
      {/* Subtle warm rose-peach salon glow */}
      <div
        className='pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full opacity-45 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(230, 184, 162, 0.42) 0%, rgba(184, 86, 75, 0.12) 55%, transparent 78%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
          {/* Left Editorial Column */}
          <div className='lg:col-span-7 text-center lg:text-left hs-reveal'>
            <div className='inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-white border border-[#E6B8A2]/60 text-[#8E443B] text-xs sm:text-sm font-semibold shadow-xs'>
              <Sparkles className='w-3.5 h-3.5 text-[#B8564B]' />
              <span>{t('eyebrow')}</span>
            </div>

            <h1
              id='hero-heading'
              className='hs-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-[#2A1917] leading-[1.08] mb-5'
            >
              <span className='block'>{t('titleLine1')}</span>
              <span className='block text-[#B8564B] mt-1'>
                {t('titleLine2')}
              </span>
            </h1>

            <p
              className='text-base sm:text-lg text-[#6C554F] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8'
              role='doc-subtitle'
            >
              {t('subtitle')}
            </p>

            {/* Primary + Secondary CTAs */}
            <div className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-7'>
              <a
                {...getTrackedAppStoreLinkProps(
                  'ai-hairstyle-studio',
                  'hero',
                  locale,
                  productConfig.appStoreUrl,
                )}
                target='_blank'
                rel='noopener noreferrer'
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-xl bg-[#2A1917] hover:bg-[#3F2724] text-white text-base font-semibold shadow-md shadow-[#2A1917]/15 transition-colors'
                aria-label={t('ctaDownloadAria')}
              >
                <AppleIcon className='text-xl' />
                <span>{t('ctaDownload')}</span>
              </a>

              <a
                href='#screenshots'
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] rounded-xl bg-white hover:bg-[#FAF0EA] text-[#2A1917] text-base font-semibold border border-[#DEC8BC] transition-colors'
                aria-label={t('ctaScreenshotsAria')}
              >
                <Images className='w-4 h-4 text-[#B8564B]' />
                <span>{t('ctaScreenshots')}</span>
              </a>
            </div>

            {/* 3-Item Zero-Friction Trust Strip */}
            <div className='flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#6C554F] mb-8'>
              <span className='inline-flex items-center gap-1.5'>
                <CheckCircle2 className='w-4 h-4 text-[#B8564B]' />
                <span>{t('trust1')}</span>
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <Sparkles className='w-4 h-4 text-[#B8564B]' />
                <span>{t('trust2')}</span>
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <Wand2 className='w-4 h-4 text-[#B8564B]' />
                <span>{t('trust3')}</span>
              </span>
            </div>

            {/* Compact Hair Color Palette Strip */}
            <div className='inline-flex flex-col sm:flex-row items-center gap-3 px-4 py-3 rounded-2xl bg-white/90 border border-[#EFE2DA] shadow-xs'>
              <div className='flex items-center -space-x-1.5'>
                {HAIR_COLOR_SWATCHES.map((hex) => (
                  <span
                    key={hex}
                    className='w-6 h-6 rounded-full border-2 border-white shadow-xs'
                    style={{ backgroundColor: hex }}
                    aria-hidden='true'
                  />
                ))}
              </div>
              <span className='text-xs font-medium text-[#6C554F]'>
                {t('paletteNote')}
              </span>
            </div>
          </div>

          {/* Right Interactive Before/After Salon Preview */}
          <div className='lg:col-span-5'>
            <div className='max-w-[400px] mx-auto'>
              <BeforeAfterComparison
                beforeImageName={portraitSet.before}
                presets={portraitSet.presets}
                activePresetId={activePreset.id}
                beforeLabel={tStudio('beforeLabel')}
                afterLabel={tStudio('afterLabel')}
                activePresetLabel={tStudio(activePreset.labelKey)}
                dragHintAria={tStudio('dragHint')}
                beforeAlt={tStudio('beforeAlt')}
                afterAlt={tStudio('afterAlt', {
                  style: tStudio(activePreset.labelKey),
                })}
                theme='light'
                priority
              />

              {/* Style Preset Selector Pills */}
              <div className='mt-4 p-2 rounded-2xl bg-white border border-[#EFE2DA] shadow-xs'>
                <div
                  className='grid grid-cols-2 gap-1.5'
                  role='tablist'
                  aria-label={tStudio('chooseLookAria')}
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
                        className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#2A1917] text-white shadow-xs'
                            : 'bg-[#FFFBF8] text-[#6C554F] hover:bg-[#FAF0EA] hover:text-[#2A1917]'
                        }`}
                      >
                        <span
                          className='w-2.5 h-2.5 rounded-full border border-white/70 shrink-0'
                          style={{ backgroundColor: preset.swatch }}
                        />
                        <span className='truncate'>
                          {tStudio(preset.labelKey)}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className='text-[11px] text-center text-[#8C746E] mt-2 pb-0.5'>
                  {tStudio('dragHint')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
