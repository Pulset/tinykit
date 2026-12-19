'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  resolveScreenshotLocale,
  screenshots,
} from '../data/page-data';

export default function ScreenshotsSection() {
  const t = useTranslations('FileSortify.screenshots');
  const locale = useLocale();
  const imgLocale = resolveScreenshotLocale(locale);
  const [activeIndex, setActiveIndex] = useState(0);

  const active = screenshots[activeIndex];
  const imgSrc = `/file-sortify/screenshots/${imgLocale}/${active.slug}`;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id='screenshots'
      className='py-20 sm:py-24 bg-white border-b border-[#E2E6EE] scroll-mt-16'
      aria-labelledby='screenshots-heading'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-10 sm:mb-12'>
          <p className='fs-mono text-xs font-semibold uppercase tracking-widest text-[#0066D6] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='screenshots-heading'
            className='fs-display text-3xl sm:text-4xl font-bold text-[#111827] mb-4'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#4B5563] leading-relaxed'>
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
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0066D6] text-white shadow-sm shadow-[#0066D6]/20'
                    : 'bg-[#F4F6FA] text-[#4B5563] hover:text-[#111827] hover:bg-[#E8ECF4]'
                }`}
              >
                {t(item.tabKey)}
              </button>
            );
          })}
        </div>

        {/* Large Stage Showcase */}
        <div className='max-w-5xl mx-auto'>
          <div className='relative rounded-2xl overflow-hidden border border-[#D4DAE4] bg-[#0F172A] fs-window-shadow'>
            <Image
              key={imgSrc}
              src={imgSrc}
              alt={t(active.titleKey)}
              width={1600}
              height={1000}
              sizes='(max-width: 1024px) 100vw, 1024px'
              className='w-full h-auto block'
              priority={activeIndex === 0}
            />

            {/* Prev / Next Controls */}
            <button
              type='button'
              onClick={handlePrev}
              aria-label={t('prevAria')}
              className='absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#111827] shadow-md border border-black/10 flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronLeft className='w-5 h-5' />
            </button>
            <button
              type='button'
              onClick={handleNext}
              aria-label={t('nextAria')}
              className='absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#111827] shadow-md border border-black/10 flex items-center justify-center transition-colors cursor-pointer'
            >
              <ChevronRight className='w-5 h-5' />
            </button>
          </div>

          {/* Caption + Slide Indicator */}
          <div className='mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2'>
            <div>
              <h3 className='fs-display text-lg sm:text-xl font-bold text-[#111827] mb-1'>
                {t(active.titleKey)}
              </h3>
              <p className='text-sm sm:text-base text-[#4B5563]'>
                {t(active.descKey)}
              </p>
            </div>
            <div className='flex items-center gap-1.5 shrink-0'>
              {screenshots.map((item, idx) => (
                <button
                  key={item.id}
                  type='button'
                  onClick={() => setActiveIndex(idx)}
                  aria-label={t(item.tabKey)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-7 bg-[#0066D6]'
                      : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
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
