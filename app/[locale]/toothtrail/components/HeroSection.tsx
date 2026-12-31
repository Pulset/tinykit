'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowDown,
  Cloud,
  FileText,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { getRawScreenUrl, HERO_PREVIEW_SCREENS } from '../data/page-data';
import type { ProductConfig } from '../data/site-config';

interface HeroSectionProps {
  productConfig: ProductConfig;
}

const TAB_ICONS = {
  map: Layers,
  detail: Sparkles,
  pdf: FileText,
} as const;

export default function HeroSection({ productConfig }: HeroSectionProps) {
  const t = useTranslations('ToothTrail.hero');
  const locale = useLocale();
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  return (
    <section
      className='relative overflow-hidden bg-[#0D1118] ttr-ceramic-grid pt-10 sm:pt-14 lg:pt-20 pb-16 sm:pb-24 border-b border-white/[0.08]'
      aria-labelledby='hero-heading'
    >
      {/* Atmospheric clinical sky & porcelain light pools */}
      <div
        className='pointer-events-none absolute -top-32 left-1/4 w-[560px] h-[380px] rounded-full blur-[128px] opacity-25'
        style={{ background: '#2C6F94' }}
        aria-hidden='true'
      />
      <div
        className='pointer-events-none absolute bottom-0 right-1/4 w-[440px] h-[340px] rounded-full blur-[128px] opacity-15'
        style={{ background: '#4CD49A' }}
        aria-hidden='true'
      />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center'>
          {/* Left Editorial Column */}
          <div className='lg:col-span-7 text-center lg:text-left ttr-reveal'>
            <div className='inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-white/[0.06] backdrop-blur-md border border-[#4CD49A]/30 text-[#9BE8C5] text-xs sm:text-sm font-semibold'>
              <ShieldCheck className='w-3.5 h-3.5 text-[#4CD49A]' />
              <span>{t('badge')}</span>
            </div>

            <h1
              id='hero-heading'
              className='ttr-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-[#F3F6FA] leading-[1.08] mb-6'
            >
              <span className='block'>{t('titleLine1')}</span>
              <span className='block mt-1.5 text-transparent bg-clip-text bg-gradient-to-r from-[#6BC4EE] via-[#BCE4F9] to-[#E6CA82]'>
                {t('titleLine2')}
              </span>
            </h1>

            <p
              className='text-base sm:text-lg text-[#A8B4C6] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8'
              role='doc-subtitle'
            >
              {t('subtitle')}
            </p>

            {/* Primary + Secondary CTAs */}
            <div
              id='hero-cta-sentinel'
              className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-8'
            >
              <a
                {...getTrackedAppStoreLinkProps(
                  'toothtrail',
                  'hero',
                  locale,
                  productConfig.appStoreUrl,
                )}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={t('ctaDownloadAria')}
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-xl bg-gradient-to-r from-[#2C6F94] to-[#3B8BB6] hover:from-[#347DA5] hover:to-[#489AC6] text-white text-base font-semibold shadow-xl shadow-[#2C6F94]/35 transition-all hover:scale-[1.02] active:scale-[0.98]'
              >
                <AppleIcon className='text-xl' />
                <span>{t('ctaDownload')}</span>
              </a>

              <a
                href='#screenshots'
                aria-label={t('ctaPreviewAria')}
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-[#F3F6FA] text-base font-semibold border border-white/15 transition-colors'
              >
                <span>{t('ctaPreview')}</span>
                <ArrowDown className='w-4 h-4 text-[#6BC4EE]' />
              </a>
            </div>

            {/* 3-Item Trust Strip */}
            <div className='flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#A8B4C6]'>
              <span className='inline-flex items-center gap-1.5'>
                <ShieldCheck className='w-4 h-4 text-[#4CD49A]' />
                <span>{t('trust1')}</span>
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <Cloud className='w-4 h-4 text-[#6BC4EE]' />
                <span>{t('trust2')}</span>
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <Globe2 className='w-4 h-4 text-[#E6CA82]' />
                <span>{t('trust3')}</span>
              </span>
            </div>
          </div>

          {/* Right Real iOS UI Preview inside Ceramic Titanium Phone Frame */}
          <div className='lg:col-span-5'>
            <div className='max-w-[306px] sm:max-w-[334px] mx-auto'>
              <div className='relative rounded-[42px] p-2.5 bg-gradient-to-b from-[#2E384A] via-[#1A212E] to-[#121620] ring-1 ring-white/15 ttr-phone-shadow'>
                <div className='relative aspect-[1206/2622] w-full rounded-[33px] overflow-hidden bg-[#0D1118]'>
                  {HERO_PREVIEW_SCREENS.map((screen, idx) => {
                    const isActive = idx === activeScreenIdx;
                    return (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={screen.id}
                        src={getRawScreenUrl(locale, screen.slug)}
                        alt={t(screen.labelKey)}
                        width={720}
                        height={1565}
                        loading='eager'
                        decoding='async'
                        fetchPriority={idx === 0 ? 'high' : 'low'}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out ${
                          isActive
                            ? 'opacity-100 z-10'
                            : 'opacity-0 z-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Compact 3-Screen Switcher */}
              <div
                className='mt-4 p-1.5 rounded-2xl bg-[#151B26]/90 border border-white/10 backdrop-blur-md grid grid-cols-3 gap-1'
                role='tablist'
                aria-label={t('previewAria')}
              >
                {HERO_PREVIEW_SCREENS.map((screen, idx) => {
                  const Icon = TAB_ICONS[screen.id];
                  const isSelected = idx === activeScreenIdx;
                  return (
                    <button
                      key={screen.id}
                      type='button'
                      role='tab'
                      aria-selected={isSelected}
                      onClick={() => setActiveScreenIdx(idx)}
                      className={`inline-flex items-center justify-center gap-1.5 px-2 py-2.5 min-h-[40px] rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#2C6F94] text-white shadow-sm'
                          : 'text-[#A8B4C6] hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <Icon className='w-3.5 h-3.5 shrink-0' />
                      <span className='truncate'>{t(screen.labelKey)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
