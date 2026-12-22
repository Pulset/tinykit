'use client';

import { useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useEarlyPreload } from '@/lib/use-early-preload';
import { getScreenshotUrl, screenshots } from '../data/page-data';

export default function ScreenshotsSection() {
  const t = useTranslations('FileSortify.screenshots');
  const locale = useLocale();

  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const preloadUrls = useMemo(
    () => screenshots.map((item) => getScreenshotUrl(locale, item.slug)),
    [locale],
  );
  const preloadReady = useEarlyPreload(sectionRef, preloadUrls);

  const active = screenshots[activeIndex];
  const isTransitioning =
    activeIndex !== displayedIndex && !loadedMap[activeIndex];

  const goTo = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    const img = imgRefs.current[nextIndex];
    if (loadedMap[nextIndex] || (img?.complete && img.naturalWidth > 0)) {
      setLoadedMap((prev) =>
        prev[nextIndex] ? prev : { ...prev, [nextIndex]: true },
      );
      setDisplayedIndex(nextIndex);
    }
  };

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

  return (
    <section
      ref={sectionRef}
      id='screenshots'
      className='py-20 sm:py-24 bg-white border-b border-[#E7E3DC] scroll-mt-16'
      aria-labelledby='screenshots-heading'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-10 sm:mb-12'>
          <p className='fs-mono text-xs font-semibold uppercase tracking-widest text-[#4F46E5] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='screenshots-heading'
            className='fs-display text-3xl sm:text-4xl font-bold text-[#18181B] mb-4'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#52525B] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div
          className='flex flex-wrap items-center justify-center gap-2 mb-8'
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
                    ? 'bg-[#18181B] text-white shadow-sm'
                    : 'bg-[#F3F1EC] text-[#52525B] hover:text-[#18181B] hover:bg-[#EAE6DE]'
                }`}
              >
                {t(item.tabKey)}
              </button>
            );
          })}
        </div>

        {/* Large 16:10 Stage Showcase — native <img> avoids next/image ownRef img.src re-assignment */}
        <div className='max-w-5xl mx-auto'>
          <div className='relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#D5CFC4] bg-[#F3F1EC] fs-window-shadow'>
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
                    imgRefs.current[idx] = el;
                  }}
                  src={src}
                  alt={t(item.titleKey)}
                  width={2880}
                  height={1800}
                  loading={preloadReady ? 'eager' : 'lazy'}
                  decoding='async'
                  fetchPriority='low'
                  onLoad={() => handleImageLoaded(idx)}
                  onError={() => handleImageError(idx)}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out ${
                    isReady
                      ? 'opacity-100 z-10'
                      : isShown
                        ? 'opacity-100 z-[5]'
                        : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
              );
            })}

            {/* Subtle loading indicator only when switching to an uncached slide on slow networks */}
            {isTransitioning && (
              <div
                className='absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm shadow-sm border border-black/10 text-[#18181B]'
                role='status'
                aria-label='Loading'
              >
                <Loader2 className='w-4 h-4 animate-spin' />
              </div>
            )}

            {/* Prev / Next Controls */}
            <button
              type='button'
              onClick={handlePrev}
              aria-label={t('prevAria')}
              className='absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#18181B] shadow-md border border-black/10 flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronLeft className='w-5 h-5' />
            </button>
            <button
              type='button'
              onClick={handleNext}
              aria-label={t('nextAria')}
              className='absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#18181B] shadow-md border border-black/10 flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronRight className='w-5 h-5' />
            </button>
          </div>

          {/* Caption + Slide Indicator */}
          <div className='mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2'>
            <div>
              <h3 className='fs-display text-lg sm:text-xl font-bold text-[#18181B] mb-1'>
                {t(active.titleKey)}
              </h3>
              <p className='text-sm sm:text-base text-[#52525B]'>
                {t(active.descKey)}
              </p>
            </div>
            <div className='flex items-center gap-1.5 shrink-0'>
              {screenshots.map((item, idx) => (
                <button
                  key={item.id}
                  type='button'
                  onClick={() => goTo(idx)}
                  aria-label={t(item.tabKey)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-7 bg-[#18181B]'
                      : 'w-2 bg-[#D5CFC4] hover:bg-[#A1A1AA]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
