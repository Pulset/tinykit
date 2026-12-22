'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  Layers,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Volume2,
  WifiOff,
} from 'lucide-react';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import {
  getRawScreenUrl,
  HERO_BACKDROP_URL,
  HERO_PREVIEW_SCREENS,
} from '../data/page-data';
import type { ProductConfig } from '../data/site-config';
import type { AppStoreRating } from '../lib/app-store-rating';
import { getTrackedAppStoreUrl, trackAppStoreClick } from '../lib/analytics';

interface HeroSectionProps {
  productConfig: ProductConfig;
  rating?: AppStoreRating | null;
}

const STAR_POSITIONS = [
  { top: '9%', left: '10%', size: 2, delay: '0s' },
  { top: '16%', left: '78%', size: 3, delay: '1.2s' },
  { top: '28%', left: '42%', size: 2, delay: '0.6s' },
  { top: '46%', left: '6%', size: 2, delay: '2.1s' },
  { top: '54%', left: '92%', size: 2, delay: '0.4s' },
  { top: '76%', left: '22%', size: 2, delay: '1.7s' },
  { top: '82%', left: '84%', size: 3, delay: '2.4s' },
];

const TAB_ICONS = {
  mixer: SlidersHorizontal,
  ai: Sparkles,
  sounds: Volume2,
} as const;

export default function HeroSection({
  productConfig,
  rating,
}: HeroSectionProps) {
  const t = useTranslations('SleepFlow.hero');
  const locale = useLocale();
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  return (
    <section
      className='relative overflow-hidden bg-[#0A0B14] pt-10 sm:pt-14 lg:pt-20 pb-16 sm:pb-24 border-b border-white/[0.07]'
      aria-labelledby='hero-heading'
    >
      {/* Atmospheric moonlit window illustration fading into midnight slate */}
      <div className='absolute inset-0 z-0 pointer-events-none' aria-hidden='true'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_BACKDROP_URL}
          alt=''
          width={1920}
          height={823}
          loading='eager'
          fetchPriority='high'
          decoding='async'
          className='w-full h-full object-cover object-center opacity-[0.22]'
        />
        <div
          className='absolute inset-0'
          style={{
            background:
              'linear-gradient(180deg, rgba(10,11,20,0.68) 0%, rgba(10,11,20,0.82) 55%, #0A0B14 100%)',
          }}
        />
        <div
          className='absolute -top-24 left-1/4 w-[540px] h-[380px] rounded-full blur-[128px] opacity-25'
          style={{ background: '#6B78E8' }}
        />
        <div
          className='absolute bottom-0 right-1/4 w-[460px] h-[360px] rounded-full blur-[128px] opacity-15'
          style={{ background: '#9775FA' }}
        />
      </div>

      {/* Subtle twinkling stars */}
      <div className='absolute inset-0 z-0 pointer-events-none' aria-hidden='true'>
        {STAR_POSITIONS.map((s, i) => (
          <span
            key={i}
            className='sf-twinkle absolute rounded-full bg-white hidden sm:block'
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center'>
          {/* Left Editorial Column */}
          <div className='lg:col-span-7 text-center lg:text-left sf-reveal'>
            <div className='inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-white/[0.06] backdrop-blur-md border border-[#97A3FF]/25 text-[#BCC4FF] text-xs sm:text-sm font-semibold'>
              <Moon className='w-3.5 h-3.5 text-[#97A3FF]' />
              <span>{t('badge')}</span>
            </div>

            <h1
              id='hero-heading'
              className='sf-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-[#E7E9F5] leading-[1.08] mb-6'
            >
              <span className='block'>{t('titleLine1')}</span>
              <span className='block mt-1.5 text-transparent bg-clip-text bg-gradient-to-r from-[#97A3FF] via-[#BCC4FF] to-[#FFD29A]'>
                {t('titleLine2')}
              </span>
            </h1>

            <p
              className='text-base sm:text-lg text-[#B3B8D4] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8'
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
                href={getTrackedAppStoreUrl('hero', productConfig.appStoreUrl)}
                target='_blank'
                rel='noopener noreferrer'
                onClick={() => trackAppStoreClick('hero', locale)}
                aria-label={t('ctaDownloadAria')}
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-xl bg-gradient-to-r from-[#6B78E8] to-[#7C8AFF] hover:from-[#7A87F2] hover:to-[#8B98FF] text-white text-base font-semibold shadow-xl shadow-[#6B78E8]/30 transition-all hover:scale-[1.02] active:scale-[0.98]'
              >
                <FontAwesomeIcon
                  name='fab fa-apple'
                  className='text-xl'
                  aria-hidden='true'
                />
                <span>{t('ctaDownload')}</span>
              </a>

              <a
                href='#ai'
                aria-label={t('ctaListenAria')}
                className='w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-[#E7E9F5] text-base font-semibold border border-white/15 transition-colors'
              >
                <Volume2 className='w-4 h-4 text-[#97A3FF]' />
                <span>{t('ctaListen')}</span>
              </a>
            </div>

            {/* 3-Item Zero-Friction Trust Strip (+ Live App Store Rating once available) */}
            <div className='flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#B3B8D4]'>
              {rating && (
                <span className='inline-flex items-center gap-1.5 text-[#FFD29A] font-semibold'>
                  <Star className='w-4 h-4 fill-current' />
                  <span>
                    {t('ratingBadge', {
                      rating: rating.ratingValue,
                      count: rating.ratingCount,
                    })}
                  </span>
                </span>
              )}
              <span className='inline-flex items-center gap-1.5'>
                <ShieldCheck className='w-4 h-4 text-[#6FD39A]' />
                <span>{t('trust1')}</span>
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <WifiOff className='w-4 h-4 text-[#97A3FF]' />
                <span>{t('trust2')}</span>
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <Layers className='w-4 h-4 text-[#FFD29A]' />
                <span>{t('trust3')}</span>
              </span>
            </div>
          </div>

          {/* Right Real iOS UI Preview inside Midnight Titanium Phone Frame */}
          <div className='lg:col-span-5'>
            <div className='max-w-[310px] sm:max-w-[336px] mx-auto'>
              <div className='relative rounded-[42px] p-2.5 bg-gradient-to-b from-[#2A2F4F] via-[#171A2F] to-[#111324] ring-1 ring-white/15 sf-phone-shadow'>
                <div className='relative aspect-[1320/2868] w-full rounded-[33px] overflow-hidden bg-[#0A0B14]'>
                  {HERO_PREVIEW_SCREENS.map((screen, idx) => {
                    const isActive = idx === activeScreenIdx;
                    return (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={screen.id}
                        src={getRawScreenUrl(locale, screen.slug)}
                        alt={t(screen.labelKey)}
                        width={880}
                        height={1912}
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
                className='mt-4 p-1.5 rounded-2xl bg-[#14172A]/90 border border-white/10 backdrop-blur-md grid grid-cols-3 gap-1'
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
                          ? 'bg-[#6B78E8] text-white shadow-sm'
                          : 'text-[#B3B8D4] hover:text-white hover:bg-white/[0.05]'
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
