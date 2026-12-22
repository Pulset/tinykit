'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowRight,
  Baby,
  Bookmark,
  Crown,
  Loader2,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Volume2,
} from 'lucide-react';
import { getAccent } from '../constants';
import {
  SOUND_CATALOG,
  SOUND_CATEGORIES,
  type FeatureItem,
  type SoundCatalogItem,
  type SoundCategoryId,
} from '../data/page-data';
import { getSleepFlowAudioEngine } from '../lib/audio-engine';
import { trackAudioPreview } from '../lib/analytics';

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
  const locale = useLocale();
  const [activeCategory, setActiveCategory] = useState<SoundCategoryId>('all');
  const [playingSoundId, setPlayingSoundId] = useState<string | null>(null);
  const [loadingSoundId, setLoadingSoundId] = useState<string | null>(null);
  const [lockedSoundId, setLockedSoundId] = useState<string | null>(null);

  useEffect(() => {
    const engine = getSleepFlowAudioEngine();
    return engine.subscribe((state) => {
      setPlayingSoundId(state.mode === 'single' ? state.singleId : null);
    });
  }, []);

  const visibleSounds =
    activeCategory === 'all'
      ? SOUND_CATALOG
      : SOUND_CATALOG.filter((s) => s.category === activeCategory);

  const handleSelectCategory = (cat: SoundCategoryId) => {
    setActiveCategory(cat);
    if (
      lockedSoundId &&
      cat !== 'all' &&
      !SOUND_CATALOG.some((s) => s.id === lockedSoundId && s.category === cat)
    ) {
      setLockedSoundId(null);
    }
  };

  const handlePreviewSound = async (sound: SoundCatalogItem) => {
    if (sound.requiresVIP) {
      setLockedSoundId(sound.id);
      return;
    }

    setLockedSoundId(null);
    const engine = getSleepFlowAudioEngine();
    if (playingSoundId === sound.id) {
      engine.stop();
      return;
    }
    setLoadingSoundId(sound.id);
    trackAudioPreview('library_sound', sound.id, locale);
    try {
      await engine.playSingle(sound.id);
    } catch {
      // Fail quietly if audio cannot decode in restricted environments.
    } finally {
      setLoadingSoundId((prev) => (prev === sound.id ? null : prev));
    }
  };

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

        {/* Built-in Sound Library Explorer with Live Audio Preview */}
        <div className='mt-14 rounded-3xl bg-[#14172A] border border-white/[0.09] p-6 sm:p-8'>
          <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6'>
            <div>
              <div className='flex flex-wrap items-center gap-2.5 mb-1.5'>
                <h3 className='sf-display text-xl sm:text-2xl font-bold text-[#E7E9F5]'>
                  {t('libraryHeading')}
                </h3>
                <span className='inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#6B78E8]/15 text-[#BCC4FF] border border-[#97A3FF]/25'>
                  <Volume2 className='w-3 h-3 text-[#97A3FF]' />
                  {t('tapToListen')}
                </span>
              </div>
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
                    onClick={() => handleSelectCategory(cat)}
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
            {visibleSounds.map((sound) => {
              const isLocked = Boolean(sound.requiresVIP);
              const isPlaying = !isLocked && playingSoundId === sound.id;
              const isLoading = !isLocked && loadingSoundId === sound.id;
              const isSelectedLocked = isLocked && lockedSoundId === sound.id;
              return (
                <button
                  key={sound.id}
                  type='button'
                  onClick={() => void handlePreviewSound(sound)}
                  aria-pressed={isLocked ? undefined : isPlaying}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                    isLocked
                      ? isSelectedLocked
                        ? 'bg-[#FFD29A]/12 border-[#FFD29A]/50 text-[#E7E9F5]'
                        : 'bg-[#14172A]/90 border-[#FFD29A]/20 text-[#B3B8D4] hover:bg-[#1A1E35] hover:border-[#FFD29A]/40 hover:text-[#E7E9F5]'
                      : isPlaying
                        ? 'bg-[#6B78E8]/25 border-[#97A3FF] text-white shadow-md shadow-[#6B78E8]/20'
                        : 'bg-[#1A1E35]/80 border-white/[0.07] text-[#E7E9F5] hover:bg-[#222747] hover:border-white/20'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      isLocked
                        ? 'bg-[#FFD29A]/12 text-[#FFD29A]'
                        : isPlaying
                          ? 'bg-[#97A3FF] text-[#0A0B14]'
                          : 'bg-white/[0.07] text-[#97A3FF]'
                    }`}
                    aria-hidden='true'
                  >
                    {isLocked ? (
                      <Lock className='w-2.5 h-2.5' />
                    ) : isLoading ? (
                      <Loader2 className='w-3 h-3 animate-spin' />
                    ) : isPlaying ? (
                      <Pause className='w-2.5 h-2.5 fill-current' />
                    ) : (
                      <Play className='w-2.5 h-2.5 fill-current ml-0.5' />
                    )}
                  </span>
                  <span>{t(`sounds.${sound.id}`)}</span>
                  {isLocked && (
                    <span className='inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[#FFD29A]/15 text-[#FFD29A] text-[10px] font-bold uppercase'>
                      <Crown className='w-2.5 h-2.5' />
                      {t('proBadge')}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {lockedSoundId && (
            <div
              role='status'
              aria-live='polite'
              className='mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#1A1E35] border border-[#FFD29A]/25 px-4 py-3 text-xs sm:text-sm text-[#E7E9F5]'
            >
              <div className='flex items-start sm:items-center gap-2.5'>
                <Lock
                  className='w-4 h-4 text-[#FFD29A] shrink-0 mt-0.5 sm:mt-0'
                  aria-hidden='true'
                />
                <span>
                  {t('lockedNotice', { sound: t(`sounds.${lockedSoundId}`) })}
                </span>
              </div>
              <a
                href='#pricing'
                onClick={() => setLockedSoundId(null)}
                className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFD29A]/15 hover:bg-[#FFD29A]/25 text-[#FFD29A] text-xs font-semibold shrink-0 self-start sm:self-auto transition-colors'
              >
                <span>{t('viewPricing')}</span>
                <ArrowRight className='w-3.5 h-3.5' aria-hidden='true' />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
