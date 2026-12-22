'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  CloudRain,
  Flame,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  Timer,
} from 'lucide-react';
import { AI_PRESETS } from '../data/page-data';

export default function AIDemoSection() {
  const t = useTranslations('SleepFlow.aiDemo');
  const [presetIdx, setPresetIdx] = useState(0);
  const [volumes, setVolumes] = useState<[number, number, number]>(
    AI_PRESETS[0].defaultVolumes,
  );
  const [isPlaying, setIsPlaying] = useState(true);

  const preset = AI_PRESETS[presetIdx];
  const promptText = t(`presets.${preset.index}.prompt`);
  const aiTrackName = t(`presets.${preset.index}.aiTrackName`);
  const layer2Name = t(`presets.${preset.index}.layer2`);
  const layer3Name = t(`presets.${preset.index}.layer3`);

  const handleSelectPreset = (nextIdx: number) => {
    setPresetIdx(nextIdx);
    setVolumes([...AI_PRESETS[nextIdx].defaultVolumes]);
    setIsPlaying(true);
  };

  const handleVolumeChange = (trackIdx: 0 | 1 | 2, value: number) => {
    setVolumes((prev) => {
      const next: [number, number, number] = [...prev];
      next[trackIdx] = value;
      return next;
    });
  };

  const avgIntensity = Math.max(
    0.25,
    (volumes[0] + volumes[1] + volumes[2]) / 300,
  );

  const layers = [
    {
      idx: 0 as const,
      name: aiTrackName,
      icon: Sparkles,
      accentColor: '#97A3FF',
      isAI: true,
    },
    {
      idx: 1 as const,
      name: layer2Name,
      icon: CloudRain,
      accentColor: '#84B6F0',
      isAI: false,
    },
    {
      idx: 2 as const,
      name: layer3Name,
      icon: Flame,
      accentColor: '#FFD29A',
      isAI: false,
    },
  ];

  return (
    <section
      id='ai'
      className='py-20 sm:py-28 relative bg-gradient-to-b from-[#0A0B14] via-[#0D1020] to-[#0A0B14] border-b border-white/[0.07] overflow-hidden scroll-mt-16'
      aria-labelledby='ai-heading'
    >
      {/* Ambient indigo-violet glow */}
      <div
        className='absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-[#6B78E8] rounded-full mix-blend-screen filter blur-[140px] opacity-[0.12] pointer-events-none'
        aria-hidden='true'
      />

      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        {/* Section Header */}
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-16'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#97A3FF] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='ai-heading'
            className='sf-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#E7E9F5] mb-4 leading-tight text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#B3B8D4] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        {/* Two-Column Studio: AI Prompt Presets (Left) -> 3-Layer Seamless Mixer (Right) */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch'>
          {/* Left: AI Prompt Card */}
          <div className='lg:col-span-6 rounded-3xl bg-[#14172A] border border-white/[0.09] p-6 sm:p-7 flex flex-col justify-between shadow-xl shadow-black/30'>
            <div>
              <div className='flex items-center justify-between gap-2 mb-3'>
                <span className='inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#97A3FF]'>
                  <Sparkles className='w-3.5 h-3.5' />
                  {t('promptLabel')}
                </span>
                <span className='text-xs font-mono text-[#6F7498]'>
                  {promptText.length}/100
                </span>
              </div>

              <div className='p-5 rounded-2xl bg-[#1A1E35] border border-white/[0.08] min-h-[116px] flex items-center'>
                <p className='text-base sm:text-lg text-[#E7E9F5] leading-relaxed'>
                  {promptText}
                </p>
              </div>

              {/* 3 Real v1.0.1 Presets */}
              <div className='mt-5'>
                <p className='text-xs font-medium text-[#6F7498] mb-2.5'>
                  {t('presetsTitle')}
                </p>
                <div
                  className='space-y-2'
                  role='tablist'
                  aria-label={t('presetsTitle')}
                >
                  {AI_PRESETS.map((item, idx) => {
                    const isSelected = idx === presetIdx;
                    return (
                      <button
                        key={item.id}
                        type='button'
                        role='tab'
                        aria-selected={isSelected}
                        onClick={() => handleSelectPreset(idx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-start gap-2.5 cursor-pointer ${
                          isSelected
                            ? 'bg-[#6B78E8]/18 border-[#97A3FF]/45 text-white'
                            : 'bg-[#101324] border-white/[0.06] text-[#B3B8D4] hover:border-white/15 hover:text-white'
                        }`}
                      >
                        <Sparkles
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isSelected ? 'text-[#97A3FF]' : 'text-[#6F7498]'
                          }`}
                        />
                        <span className='leading-snug'>
                          {t(`presets.${item.index}.prompt`)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className='mt-5 pt-4 border-t border-white/[0.07] text-xs text-[#6F7498] leading-relaxed'>
              {t('quotaNote')}
            </p>
          </div>

          {/* Right: Interactive 3-Layer Seamless Mixer Card */}
          <div className='lg:col-span-6 rounded-3xl bg-[#14172A] border border-white/[0.09] p-6 sm:p-7 flex flex-col justify-between shadow-xl shadow-black/30'>
            <div>
              {/* Now Playing Header + Waveform */}
              <div className='flex items-center justify-between gap-4 pb-5 border-b border-white/[0.07]'>
                <div className='min-w-0'>
                  <p className='text-xs font-semibold uppercase tracking-wider text-[#6F7498] mb-1'>
                    {t('nowPlayingLabel')}
                  </p>
                  <p className='sf-display text-base sm:text-lg font-bold text-[#E7E9F5] truncate'>
                    {aiTrackName} + {layer2Name} + {layer3Name}
                  </p>
                </div>

                <button
                  type='button'
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                  className='w-11 h-11 rounded-full bg-[#97A3FF] hover:bg-[#BCC4FF] text-[#0A0B14] flex items-center justify-center shrink-0 transition-colors cursor-pointer'
                >
                  {isPlaying ? (
                    <Pause className='w-5 h-5 fill-current' />
                  ) : (
                    <Play className='w-5 h-5 fill-current ml-0.5' />
                  )}
                </button>
              </div>

              {/* Animated Waveform */}
              <div
                className='my-5 px-4 py-4 rounded-2xl bg-[#0D1020] border border-white/[0.06] flex items-end justify-center gap-1 sm:gap-1.5 h-20'
                aria-hidden='true'
              >
                {preset.waveform.map((h, i) => (
                  <span
                    key={`${preset.id}-${i}`}
                    className={`w-1 sm:w-1.5 rounded-full bg-gradient-to-t from-[#5563D4] via-[#97A3FF] to-[#BCC4FF] transition-all duration-300 ${
                      isPlaying ? 'sf-wave-bar' : ''
                    }`}
                    style={{
                      height: `${Math.round(h * avgIntensity * 100)}%`,
                      animationDelay: `${i * 0.08}s`,
                      opacity: isPlaying ? 0.95 : 0.35,
                    }}
                  />
                ))}
              </div>

              {/* 3-Layer Independent Sliders */}
              <div className='flex items-center justify-between mb-3'>
                <span className='inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B3B8D4]'>
                  <SlidersHorizontal className='w-3.5 h-3.5 text-[#97A3FF]' />
                  {t('mixerTitle')}
                </span>
                <span className='text-xs font-mono font-semibold text-[#97A3FF] px-2 py-0.5 rounded-md bg-[#6B78E8]/15'>
                  {t('layersCount')}
                </span>
              </div>

              <div className='space-y-3.5'>
                {layers.map((layer) => {
                  const Icon = layer.icon;
                  const vol = volumes[layer.idx];
                  return (
                    <div
                      key={layer.idx}
                      className='p-3.5 rounded-2xl bg-[#1A1E35]/80 border border-white/[0.06]'
                    >
                      <div className='flex items-center justify-between gap-2 mb-2'>
                        <div className='flex items-center gap-2.5 min-w-0'>
                          <span
                            className='w-7 h-7 rounded-full flex items-center justify-center shrink-0'
                            style={{
                              backgroundColor: 'rgba(107, 120, 232, 0.16)',
                              color: layer.accentColor,
                            }}
                          >
                            <Icon className='w-3.5 h-3.5' />
                          </span>
                          <span className='text-sm font-semibold text-[#E7E9F5] truncate'>
                            {layer.name}
                          </span>
                        </div>
                        <span className='text-xs font-mono text-[#B3B8D4] tabular-nums'>
                          {vol}%
                        </span>
                      </div>

                      <input
                        type='range'
                        min={0}
                        max={100}
                        value={vol}
                        aria-label={layer.name}
                        onChange={(e) =>
                          handleVolumeChange(layer.idx, Number(e.target.value))
                        }
                        className='sf-slider w-full'
                        style={{
                          background: `linear-gradient(to right, #97A3FF 0%, #97A3FF ${vol}%, rgba(255,255,255,0.12) ${vol}%, rgba(255,255,255,0.12) 100%)`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Timer Bar */}
            <div className='mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-xs text-[#B3B8D4]'>
              <span className='inline-flex items-center gap-1.5 text-[#97A3FF] font-medium'>
                <Timer className='w-3.5 h-3.5' />
                {t('timerSummary')}
              </span>
              <span className='text-[#6F7498]'>{t('interactiveHint')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
