'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  Baby,
  Bookmark,
  Crown,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Timer,
} from 'lucide-react';
import { getAccent } from '../constants';
import {
  SOUND_CATALOG,
  SOUND_CATEGORIES,
  type FeatureItem,
  type SoundCategoryId,
} from '../data/page-data';

interface FeaturesSectionProps {
  features: FeatureItem[];
}

const FEATURE_ICONS: Record<string, typeof Sparkles> = {
  ai: Sparkles,
  mixer: SlidersHorizontal,
  timer: Timer,
  saved: Bookmark,
  baby: Baby,
  pure: ShieldCheck,
};

export default function FeaturesSection({ features }: FeaturesSectionProps) {
  const t = useTranslations('SleepFlow.features');
  const [activeCategory, setActiveCategory] = useState<SoundCategoryId>('all');

  const visibleSounds =
    activeCategory === 'all'
      ? SOUND_CATALOG
      : SOUND_CATALOG.filter((s) => s.category === activeCategory);

  return (
    <section
      id='features'
      className='py-20 sm:py-24 relative bg-[#0C0E1A] border-b border-white/[0.07] overflow-hidden scroll-mt-16'
      aria-labelledby='features-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        {/* Heading */}
        <div className='text-center max-w-2xl mx-auto mb-14'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#97A3FF] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='features-heading'
            className='sf-display text-3xl sm:text-4xl font-extrabold text-[#E7E9F5] mb-4 text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#B3B8D4] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        {/* 6 Core Feature Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {features.map((feature) => {
            const accent = getAccent(feature.accent);
            const Icon = FEATURE_ICONS[feature.id] ?? Sparkles;
            return (
              <div
                key={feature.id}
                className='sf-card p-7 rounded-2xl bg-[#14172A] border border-white/[0.08]'
              >
                <div
                  className='w-12 h-12 rounded-xl mb-5 flex items-center justify-center'
                  style={{
                    backgroundColor: accent.bg,
                    color: accent.text,
                    border: `1px solid ${accent.ring}`,
                  }}
                >
                  <Icon className='w-5 h-5' />
                </div>
                <h3 className='sf-display text-lg font-bold mb-2.5 text-[#E7E9F5]'>
                  {t(`items.${feature.titleKey}`)}
                </h3>
                <p className='text-sm sm:text-[15px] text-[#B3B8D4] leading-relaxed'>
                  {t(`items.${feature.descKey}`)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Built-in Sound Library Explorer */}
        <div className='mt-14 rounded-3xl bg-[#14172A] border border-white/[0.09] p-6 sm:p-8'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6'>
            <div>
              <h3 className='sf-display text-xl sm:text-2xl font-bold text-[#E7E9F5] mb-1.5'>
                {t('libraryHeading')}
              </h3>
              <p className='text-sm text-[#B3B8D4]'>{t('librarySubtitle')}</p>
            </div>

            {/* Category Filter Pills */}
            <div
              className='flex flex-wrap gap-1.5'
              role='tablist'
              aria-label={t('libraryHeading')}
            >
              {SOUND_CATEGORIES.map((cat) => {
                const isSelected = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    type='button'
                    role='tab'
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#6B78E8] text-white'
                        : 'bg-[#1A1E35] text-[#B3B8D4] hover:text-white border border-white/[0.06]'
                    }`}
                  >
                    {t(`categories.${cat}`)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className='flex flex-wrap gap-2.5'>
            {visibleSounds.map((sound) => (
              <span
                key={sound.id}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border ${
                  sound.requiresVIP
                    ? 'bg-[#6B78E8]/10 border-[#97A3FF]/25 text-[#E7E9F5]'
                    : 'bg-[#1A1E35]/80 border-white/[0.07] text-[#E7E9F5]'
                }`}
              >
                <span>{t(`sounds.${sound.id}`)}</span>
                {sound.requiresVIP && (
                  <span className='inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[#FFD29A]/15 text-[#FFD29A] text-[10px] font-bold uppercase'>
                    <Crown className='w-2.5 h-2.5' />
                    {t('proBadge')}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
