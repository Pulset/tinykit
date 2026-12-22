'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Loader2,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { useEarlyPreload } from '@/lib/use-early-preload';
import {
  getIpadScreenshotUrl,
  getScreenshotUrl,
  ipadScreenshots,
  screenshots,
} from '../data/page-data';

type DeviceMode = 'iphone' | 'ipad';

export default function ScreenshotsSection() {
  const t = useTranslations('SleepFlow.screenshots');
  const locale = useLocale();

  const [device, setDevice] = useState<DeviceMode>('iphone');
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const mobileImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);

  const items = device === 'iphone' ? screenshots : ipadScreenshots;
  const isIpad = device === 'ipad';
  const preloadUrls = useMemo(
    () =>
      (isIpad ? ipadScreenshots : screenshots).map((item) =>
        isIpad
          ? getIpadScreenshotUrl(locale, item.slug)
          : getScreenshotUrl(locale, item.slug),
      ),
    [isIpad, locale],
  );
  const preloadReady = useEarlyPreload(sectionRef, preloadUrls);
  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const active = items[safeIndex];

  const getUrl = (slug: string) =>
    isIpad
      ? getIpadScreenshotUrl(locale, slug)
      : getScreenshotUrl(locale, slug);

  const keyFor = (idx: number) => `${device}-${idx}`;
  const isTransitioning =
    safeIndex !== displayedIndex && !loadedMap[keyFor(safeIndex)];

  const handleSwitchDevice = (nextDevice: DeviceMode) => {
    if (nextDevice === device) return;
    setDevice(nextDevice);
    setActiveIndex(0);
    setDisplayedIndex(0);
    mobileImgRefs.current = [];
  };

  const goTo = useCallback(
    (nextIndex: number) => {
      setActiveIndex(nextIndex);
      const key = `${device}-${nextIndex}`;
      const img = mobileImgRefs.current[nextIndex];
      if (loadedMap[key] || (img?.complete && img.naturalWidth > 0)) {
        setLoadedMap((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
        setDisplayedIndex(nextIndex);
      }
    },
    [device, loadedMap],
  );

  const handlePrev = () => {
    goTo(safeIndex === 0 ? items.length - 1 : safeIndex - 1);
  };

  const handleNext = () => {
    goTo(safeIndex === items.length - 1 ? 0 : safeIndex + 1);
  };

  const handleImageLoaded = (idx: number) => {
    const key = keyFor(idx);
    setLoadedMap((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
    if (idx === safeIndex) {
      setDisplayedIndex(idx);
    }
  };

  const handleImageError = (idx: number) => {
    if (idx === safeIndex) {
      setDisplayedIndex(idx);
    }
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') {
        goTo(safeIndex === 0 ? items.length - 1 : safeIndex - 1);
      }
      if (e.key === 'ArrowRight') {
        goTo(safeIndex === items.length - 1 ? 0 : safeIndex + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, safeIndex, items.length, goTo]);

  return (
    <section
      ref={sectionRef}
      id='screenshots'
      className='py-20 sm:py-24 bg-[#0C0E1A] border-b border-white/[0.07] scroll-mt-16'
      aria-labelledby='screenshots-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-8 sm:mb-10'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#97A3FF] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='screenshots-heading'
            className='sf-display text-3xl sm:text-4xl font-extrabold text-[#E7E9F5] mb-4 text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#B3B8D4] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        {/* Device Toggle: iPhone / iPad */}
        <div className='flex justify-center mb-6'>
          <div
            className='inline-flex items-center p-1 rounded-xl bg-[#14172A] border border-white/[0.09]'
            role='tablist'
            aria-label={t('deviceSwitchAria')}
          >
            <button
              type='button'
              role='tab'
              aria-selected={!isIpad}
              onClick={() => handleSwitchDevice('iphone')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                !isIpad
                  ? 'bg-[#6B78E8] text-white shadow-sm'
                  : 'text-[#B3B8D4] hover:text-white'
              }`}
            >
              <Smartphone className='w-3.5 h-3.5' />
              <span>{t('deviceIphone')}</span>
            </button>
            <button
              type='button'
              role='tab'
              aria-selected={isIpad}
              onClick={() => handleSwitchDevice('ipad')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isIpad
                  ? 'bg-[#6B78E8] text-white shadow-sm'
                  : 'text-[#B3B8D4] hover:text-white'
              }`}
            >
              <Tablet className='w-3.5 h-3.5' />
              <span>{t('deviceIpad')}</span>
            </button>
          </div>
        </div>

        {/* Interactive Tab Selector */}
        <div
          className='flex flex-wrap items-center justify-center gap-2 mb-10'
          role='tablist'
          aria-label={t('heading')}
        >
          {items.map((item, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={item.id}
                type='button'
                role='tab'
                aria-selected={isSelected}
                onClick={() => goTo(idx)}
                className={`px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#6B78E8] text-white shadow-md shadow-[#6B78E8]/25'
                    : 'bg-[#14172A] text-[#B3B8D4] border border-white/[0.08] hover:text-white hover:border-[#97A3FF]/35'
                }`}
              >
                {t(item.tabKey)}
              </button>
            );
          })}
        </div>

        {/* Desktop Localized Showcase Grid */}
        <div
          className={`hidden lg:grid gap-5 items-start ${
            isIpad
              ? 'lg:grid-cols-3 max-w-5xl mx-auto'
              : 'lg:grid-cols-5'
          }`}
        >
          {items.map((item, idx) => {
            const isActive = idx === safeIndex;
            const src = getUrl(item.slug);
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
                className={`group relative w-full rounded-2xl overflow-hidden text-left transition-all duration-300 cursor-pointer bg-[#14172A] ${
                  isIpad ? 'aspect-[3/4]' : 'aspect-[1320/2868]'
                } ${
                  isActive
                    ? 'ring-2 ring-[#97A3FF] -translate-y-2 sf-phone-shadow'
                    : 'ring-1 ring-white/10 opacity-80 hover:opacity-100 hover:-translate-y-1 shadow-lg shadow-black/40'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={t(item.titleKey)}
                  width={isIpad ? 1400 : 1320}
                  height={isIpad ? 1867 : 2868}
                  loading={preloadReady ? 'eager' : 'lazy'}
                  fetchPriority='low'
                  decoding='async'
                  className='w-full h-full object-cover block'
                />
                <span
                  className={`absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#0A0B14]/80 text-[#E7E9F5] border border-white/15 backdrop-blur-sm flex items-center justify-center transition-opacity ${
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
        <div
          className={`lg:hidden mx-auto ${
            isIpad ? 'max-w-[380px]' : 'max-w-[330px]'
          }`}
        >
          <div
            className={`relative w-full rounded-[26px] overflow-hidden ring-1 ring-white/15 bg-[#14172A] sf-phone-shadow ${
              isIpad ? 'aspect-[3/4]' : 'aspect-[1320/2868]'
            }`}
          >
            {items.map((item, idx) => {
              const src = getUrl(item.slug);
              const isActive = idx === safeIndex;
              const isShown = idx === displayedIndex;
              const isReady = isActive && (isShown || loadedMap[keyFor(idx)]);

              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={item.id}
                  ref={(el) => {
                    mobileImgRefs.current[idx] = el;
                  }}
                  src={src}
                  alt={t(item.titleKey)}
                  width={isIpad ? 1400 : 1320}
                  height={isIpad ? 1867 : 2868}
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
                className='absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0A0B14]/85 backdrop-blur-sm border border-white/15 text-[#E7E9F5]'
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
              className='absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0A0B14]/80 hover:bg-[#14172A] text-white border border-white/15 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronLeft className='w-5 h-5' />
            </button>
            <button
              type='button'
              onClick={handleNext}
              aria-label={t('nextAria')}
              className='absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0A0B14]/80 hover:bg-[#14172A] text-white border border-white/15 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronRight className='w-5 h-5' />
            </button>
          </div>
        </div>

        {/* Synchronized Caption + Controls */}
        <div className='mt-8 max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#14172A] border border-white/[0.09]'>
          <div>
            <h3 className='sf-display text-lg font-bold text-[#E7E9F5] mb-1'>
              {t(active.titleKey)}
            </h3>
            <p className='text-sm text-[#B3B8D4] leading-relaxed'>
              {t(active.descKey)}
            </p>
          </div>
          <div className='flex items-center gap-2 shrink-0'>
            <button
              type='button'
              onClick={handlePrev}
              aria-label={t('prevAria')}
              className='w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[#E7E9F5] flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronLeft className='w-4 h-4' />
            </button>
            <button
              type='button'
              onClick={handleNext}
              aria-label={t('nextAria')}
              className='w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[#E7E9F5] flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronRight className='w-4 h-4' />
            </button>
            <button
              type='button'
              onClick={() => setLightboxOpen(true)}
              aria-label={t('zoomAria')}
              className='inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-[#6B78E8] hover:bg-[#7C8AFF] text-white text-xs font-semibold transition-colors cursor-pointer'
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
          className='fixed inset-0 z-[70] bg-[#06070F]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6'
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
                src={getUrl(active.slug)}
                alt={t(active.titleKey)}
                width={isIpad ? 1400 : 1320}
                height={isIpad ? 1867 : 2868}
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

            <p className='mt-3 text-sm font-medium text-[#E7E9F5] text-center'>
              {t(active.titleKey)} · {safeIndex + 1} / {items.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
