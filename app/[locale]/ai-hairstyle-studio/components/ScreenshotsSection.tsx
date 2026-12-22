'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Loader2,
  X,
} from 'lucide-react';
import { useEarlyPreload } from '@/lib/use-early-preload';
import { getScreenshotUrl, screenshots } from '../data/page-data';

export default function ScreenshotsSection() {
  const t = useTranslations('AIHairstyle.screenshots');
  const locale = useLocale();

  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const mobileImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const preloadUrls = useMemo(
    () => screenshots.map((item) => getScreenshotUrl(locale, item.slug)),
    [locale],
  );
  const preloadReady = useEarlyPreload(sectionRef, preloadUrls);

  const active = screenshots[activeIndex];
  const isTransitioning =
    activeIndex !== displayedIndex && !loadedMap[activeIndex];

  const goTo = useCallback(
    (nextIndex: number) => {
      setActiveIndex(nextIndex);
      const img = mobileImgRefs.current[nextIndex];
      if (loadedMap[nextIndex] || (img?.complete && img.naturalWidth > 0)) {
        setLoadedMap((prev) =>
          prev[nextIndex] ? prev : { ...prev, [nextIndex]: true },
        );
        setDisplayedIndex(nextIndex);
      }
    },
    [loadedMap],
  );

  const handlePrev = () => {
    goTo(activeIndex === 0 ? screenshots.length - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    goTo(activeIndex === screenshots.length - 1 ? 0 : activeIndex + 1);
  };

  const handleImageLoaded = (idx: number) => {
    setLoadedMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
    if (idx === activeIndex) {
      setDisplayedIndex(idx);
    }
  };

  const handleImageError = (idx: number) => {
    if (idx === activeIndex) {
      setDisplayedIndex(idx);
    }
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') {
        goTo(activeIndex === 0 ? screenshots.length - 1 : activeIndex - 1);
      }
      if (e.key === 'ArrowRight') {
        goTo(activeIndex === screenshots.length - 1 ? 0 : activeIndex + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, activeIndex, goTo]);

  return (
    <section
      ref={sectionRef}
      id='screenshots'
      className='py-20 sm:py-24 bg-white border-b border-[#EFE2DA] scroll-mt-16'
      aria-labelledby='screenshots-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-10 sm:mb-12'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#B8564B] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='screenshots-heading'
            className='hs-display text-3xl sm:text-4xl font-extrabold text-[#2A1917] mb-4 text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#6C554F] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div
          className='flex flex-wrap items-center justify-center gap-2 mb-10'
          role='tablist'
          aria-label={t('heading')}
        >
          {screenshots.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type='button'
                role='tab'
                aria-selected={isSelected}
                onClick={() => goTo(idx)}
                className={`px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#2A1917] text-white shadow-xs'
                    : 'bg-[#FAF0EA] text-[#6C554F] hover:text-[#2A1917] hover:bg-[#F4E4DA]'
                }`}
              >
                {t(item.tabKey)}
              </button>
            );
          })}
        </div>

        {/* Desktop 5-Screen Localized App Store Showcase */}
        <div className='hidden lg:grid lg:grid-cols-5 gap-5 items-start'>
          {screenshots.map((item, idx) => {
            const isActive = idx === activeIndex;
            const src = getScreenshotUrl(locale, item.slug);
            return (
              <button
                key={item.id}
                type='button'
                onClick={() => {
                  if (isActive) {
                    setLightboxOpen(true);
                  } else {
                    goTo(idx);
                  }
                }}
                aria-label={`${t(item.titleKey)} — ${t('zoomAria')}`}
                className={`group relative aspect-[1320/2868] w-full rounded-2xl overflow-hidden text-left transition-all duration-300 cursor-pointer bg-[#FAF0EA] ${
                  isActive
                    ? 'ring-2 ring-[#B8564B] -translate-y-2 hs-phone-shadow'
                    : 'ring-1 ring-[#EFE2DA] opacity-85 hover:opacity-100 hover:-translate-y-1 shadow-md shadow-[#2A1917]/8'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={t(item.titleKey)}
                  width={1320}
                  height={2868}
                  loading={preloadReady ? 'eager' : 'lazy'}
                  fetchPriority='low'
                  decoding='async'
                  className='w-full h-full object-cover block'
                />
                <span
                  className={`absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#2A1917]/80 text-white backdrop-blur-sm flex items-center justify-center transition-opacity ${
                    isActive
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100'
                  }`}
                  aria-hidden='true'
                >
                  <Expand className='w-3.5 h-3.5' />
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile & Tablet Focused Preloaded Cross-Fade Stage */}
        <div className='lg:hidden max-w-[330px] mx-auto'>
          <div className='relative aspect-[1320/2868] w-full rounded-[26px] overflow-hidden ring-1 ring-[#DEC8BC] bg-[#FAF0EA] hs-phone-shadow'>
            {screenshots.map((item, idx) => {
              const src = getScreenshotUrl(locale, item.slug);
              const isActive = idx === activeIndex;
              const isShown = idx === displayedIndex;
              const isReady = isActive && (isShown || loadedMap[idx]);

              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={item.id}
                  ref={(el) => {
                    mobileImgRefs.current[idx] = el;
                  }}
                  src={src}
                  alt={t(item.titleKey)}
                  width={1320}
                  height={2868}
                  loading={preloadReady ? 'eager' : 'lazy'}
                  decoding='async'
                  fetchPriority='low'
                  onLoad={() => handleImageLoaded(idx)}
                  onError={() => handleImageError(idx)}
                  aria-hidden={!isActive}
                  onClick={() => setLightboxOpen(true)}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out cursor-pointer ${
                    isReady
                      ? 'opacity-100 z-10'
                      : isShown
                        ? 'opacity-100 z-[5]'
                        : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
              );
            })}

            {isTransitioning && (
              <div
                className='absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm border border-[#EFE2DA] text-[#2A1917]'
                role='status'
                aria-label='Loading'
              >
                <Loader2 className='w-4 h-4 animate-spin' />
              </div>
            )}

            <button
              type='button'
              onClick={handlePrev}
              aria-label={t('prevAria')}
              className='absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2A1917] shadow-md border border-[#EFE2DA] flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronLeft className='w-5 h-5' />
            </button>
            <button
              type='button'
              onClick={handleNext}
              aria-label={t('nextAria')}
              className='absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2A1917] shadow-md border border-[#EFE2DA] flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronRight className='w-5 h-5' />
            </button>
          </div>
        </div>

        {/* Synchronized Caption + Controls */}
        <div className='mt-8 max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#FFFBF8] border border-[#EFE2DA]'>
          <div>
            <h3 className='hs-display text-lg font-bold text-[#2A1917] mb-1'>
              {t(active.titleKey)}
            </h3>
            <p className='text-sm text-[#6C554F] leading-relaxed'>
              {t(active.descKey)}
            </p>
          </div>
          <div className='flex items-center gap-2 shrink-0'>
            <button
              type='button'
              onClick={handlePrev}
              aria-label={t('prevAria')}
              className='w-9 h-9 rounded-full bg-white hover:bg-[#FAF0EA] border border-[#DEC8BC] text-[#2A1917] flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronLeft className='w-4 h-4' />
            </button>
            <button
              type='button'
              onClick={handleNext}
              aria-label={t('nextAria')}
              className='w-9 h-9 rounded-full bg-white hover:bg-[#FAF0EA] border border-[#DEC8BC] text-[#2A1917] flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronRight className='w-4 h-4' />
            </button>
            <button
              type='button'
              onClick={() => setLightboxOpen(true)}
              aria-label={t('zoomAria')}
              className='inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-[#2A1917] hover:bg-[#3F2724] text-white text-xs font-semibold transition-colors cursor-pointer'
            >
              <Expand className='w-3.5 h-3.5' />
              <span className='hidden sm:inline'>{t('zoomLabel')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Resolution Lightbox Modal */}
      {lightboxOpen && (
        <div
          className='fixed inset-0 z-[70] bg-[#1A1413]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6'
          role='dialog'
          aria-modal='true'
          aria-label={t(active.titleKey)}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className='relative max-h-[90vh] flex flex-col items-center'
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type='button'
              onClick={() => setLightboxOpen(false)}
              aria-label={t('closeLightboxAria')}
              className='absolute -top-3 -right-3 sm:top-2 sm:-right-14 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer'
            >
              <X className='w-5 h-5' />
            </button>

            <div className='relative flex items-center gap-3 sm:gap-5'>
              <button
                type='button'
                onClick={handlePrev}
                aria-label={t('prevAria')}
                className='hidden sm:flex w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 items-center justify-center transition-colors cursor-pointer shrink-0'
              >
                <ChevronLeft className='w-5 h-5' />
              </button>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getScreenshotUrl(locale, active.slug)}
                alt={t(active.titleKey)}
                width={1320}
                height={2868}
                className='max-h-[82vh] w-auto rounded-[24px] shadow-2xl ring-1 ring-white/15'
              />

              <button
                type='button'
                onClick={handleNext}
                aria-label={t('nextAria')}
                className='hidden sm:flex w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 items-center justify-center transition-colors cursor-pointer shrink-0'
              >
                <ChevronRight className='w-5 h-5' />
              </button>
            </div>

            <p className='mt-3 text-sm font-medium text-[#F5ECE7] text-center'>
              {t(active.titleKey)} · {activeIndex + 1} / {screenshots.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
