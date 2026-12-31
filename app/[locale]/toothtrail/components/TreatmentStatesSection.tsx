'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  CircleDashed,
  Crown,
  Droplet,
  Eye,
  Flame,
  GitCommitHorizontal,
  Layers,
  Link2,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  NUMBERING_SAMPLES,
  TREATMENT_STATES,
  type TreatmentStateItem,
} from '../data/page-data';

const STATE_ICONS: Record<TreatmentStateItem['id'], typeof Eye> = {
  watch: Eye,
  filling: Droplet,
  rootCanal: Flame,
  crown: Crown,
  missing: CircleDashed,
  implant: Wrench,
  bridge: Link2,
  braces: GitCommitHorizontal,
  aligner: Sparkles,
};

export default function TreatmentStatesSection() {
  const t = useTranslations('ToothTrail.states');
  const locale = useLocale();
  const [numbering, setNumbering] = useState<'universal' | 'fdi'>(
    locale === 'en' ? 'universal' : 'fdi',
  );

  return (
    <section
      id='states'
      className='py-20 sm:py-24 bg-white border-b border-[#E5E2DB] scroll-mt-16'
      aria-labelledby='states-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-14'>
          <p className='ttr-mono text-xs font-semibold uppercase tracking-widest text-[#2C6F94] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='states-heading'
            className='ttr-display text-3xl sm:text-4xl font-extrabold text-[#141923] mb-4 text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#505A6B] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        {/* 9 Treatment States Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-12'>
          {TREATMENT_STATES.map((state) => {
            const Icon = STATE_ICONS[state.id];
            return (
              <div
                key={state.id}
                className='ttr-card rounded-2xl bg-[#F8F7F4] border border-[#E5E2DB] p-5 flex items-start gap-4'
              >
                <div
                  className='w-11 h-11 rounded-xl flex items-center justify-center shrink-0'
                  style={{
                    backgroundColor: state.softBg,
                    border: `1px solid ${state.borderTint}`,
                    color: state.tint,
                  }}
                >
                  <Icon className='w-5 h-5' />
                </div>
                <div className='min-w-0 flex-1'>
                  <div className='flex items-center justify-between gap-2 mb-1.5'>
                    <h3 className='ttr-display text-base font-bold text-[#141923]'>
                      {t(`items.${state.id}.label`)}
                    </h3>
                    <span className='ttr-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white text-[#505A6B] border border-[#E5E2DB] shrink-0'>
                      {state.scope === 'arch' ? t('scopeArch') : t('scopeTooth')}
                    </span>
                  </div>
                  <p className='text-sm text-[#505A6B] leading-relaxed'>
                    {t(`items.${state.id}.desc`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Split: Automatic Multi-Stage Engine + Live Universal/FDI Switcher */}
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch'>
          <div className='lg:col-span-5 rounded-2xl bg-[#F8F7F4] border border-[#E5E2DB] p-6 sm:p-7 flex flex-col justify-between'>
            <div>
              <div className='w-10 h-10 rounded-xl bg-[#2C6F94]/10 border border-[#2C6F94]/25 text-[#2C6F94] flex items-center justify-center mb-4'>
                <Layers className='w-5 h-5' />
              </div>
              <h3 className='ttr-display text-xl font-bold text-[#141923] mb-3'>
                {t('layeringTitle')}
              </h3>
              <p className='text-sm sm:text-[15px] text-[#505A6B] leading-relaxed'>
                {t('layeringDesc')}
              </p>
            </div>

            <div className='mt-6 pt-5 border-t border-[#E5E2DB] flex flex-wrap items-center gap-2'>
              <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F2732E]/12 text-[#C25416] border border-[#F2732E]/25'>
                <Flame className='w-3.5 h-3.5' />
                {t('items.rootCanal.label')}
              </span>
              <span className='text-[#8B93A3] text-xs font-bold'>+</span>
              <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#CCA852]/16 text-[#8F6C1C] border border-[#CCA852]/35'>
                <Crown className='w-3.5 h-3.5' />
                {t('items.crown.label')}
              </span>
            </div>
          </div>

          <div className='lg:col-span-7 rounded-2xl bg-[#0D1118] text-[#F3F6FA] border border-[#1E2736] p-6 sm:p-7'>
            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5'>
              <div>
                <h3 className='ttr-display text-xl font-bold text-white mb-1'>
                  {t('numberingTitle')}
                </h3>
                <p className='text-xs sm:text-sm text-[#A8B4C6] leading-relaxed'>
                  {t('numberingSubtitle')}
                </p>
              </div>

              <div
                className='inline-flex items-center p-1 rounded-xl bg-[#151B26] border border-white/10 shrink-0 self-start'
                role='tablist'
                aria-label={t('numberingTitle')}
              >
                <button
                  type='button'
                  role='tab'
                  aria-selected={numbering === 'universal'}
                  onClick={() => setNumbering('universal')}
                  className={`ttr-mono px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    numbering === 'universal'
                      ? 'bg-[#2C6F94] text-white'
                      : 'text-[#A8B4C6] hover:text-white'
                  }`}
                >
                  {t('universalLabel')}
                </button>
                <button
                  type='button'
                  role='tab'
                  aria-selected={numbering === 'fdi'}
                  onClick={() => setNumbering('fdi')}
                  className={`ttr-mono px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    numbering === 'fdi'
                      ? 'bg-[#2C6F94] text-white'
                      : 'text-[#A8B4C6] hover:text-white'
                  }`}
                >
                  {t('fdiLabel')}
                </button>
              </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
              {NUMBERING_SAMPLES.map((sample) => (
                <div
                  key={sample.id}
                  className='rounded-xl bg-[#151B26] border border-white/[0.08] p-4 flex items-start gap-3.5'
                >
                  <div className='ttr-mono px-2.5 py-1.5 rounded-lg bg-[#2C6F94]/25 border border-[#6BC4EE]/30 text-[#9AD6F5] text-sm font-bold shrink-0 min-w-[46px] text-center'>
                    {numbering === 'universal' ? sample.universal : sample.fdi}
                  </div>
                  <div className='min-w-0'>
                    <div className='flex flex-wrap items-center gap-2 mb-1'>
                      <span className='text-sm font-semibold text-white'>
                        {t(`samples.${sample.id}.name`)}
                      </span>
                      <span
                        className='text-[11px] font-semibold px-2 py-0.5 rounded-full'
                        style={{
                          backgroundColor: `${sample.tint}26`,
                          color: '#F3F6FA',
                          border: `1px solid ${sample.tint}55`,
                        }}
                      >
                        {t(`stateBadges.${sample.stateKey}`)}
                      </span>
                    </div>
                    <p className='text-xs text-[#A8B4C6] leading-relaxed'>
                      {t(`samples.${sample.id}.detail`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
