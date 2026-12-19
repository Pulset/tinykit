'use client';

import { useTranslations } from 'next-intl';
import {
  ArrowDown,
  CheckCircle2,
  Lock,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import { productConfig } from '../data/site-config';
import OrganizerDemo from './OrganizerDemo';

export default function HeroSection() {
  const t = useTranslations('FileSortify.hero');

  return (
    <section
      className='relative overflow-hidden fs-hero-grid bg-gradient-to-b from-white via-[#F8F9FB] to-[#F8F9FB] pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 border-b border-[#E2E6EE]'
      aria-labelledby='hero-heading'
    >
      {/* Subtle macOS blue & emerald atmospheric glow */}
      <div
        className='pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[760px] h-[360px] rounded-full opacity-25 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(0, 102, 214, 0.24) 0%, rgba(16, 185, 129, 0.09) 55%, transparent 75%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        {/* Centered Editorial Headline */}
        <div className='text-center max-w-3xl mx-auto fs-reveal'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-[#ECFDF5] border border-[#10B981]/30 text-[#065F46] text-xs sm:text-sm font-semibold'>
            <span className='w-2 h-2 rounded-full bg-[#10B981]' />
            <span>{t('eyebrow')}</span>
          </div>

          <h1
            id='hero-heading'
            className='fs-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111827] leading-[1.08] mb-5'
          >
            <span className='block'>{t('titleLine1')}</span>
            <span className='block text-[#0066D6] mt-1'>{t('titleLine2')}</span>
          </h1>

          <p
            className='text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-2xl mx-auto mb-8'
            role='doc-subtitle'
          >
            {t('subtitle')}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className='flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-4'>
            <a
              href={productConfig.appStoreUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[50px] rounded-xl bg-[#0066D6] hover:bg-[#007AFF] text-white text-base font-semibold shadow-md shadow-[#0066D6]/20 transition-all'
              aria-label={t('ctaDownloadAria')}
            >
              <FontAwesomeIcon
                name='fab fa-apple'
                className='text-xl'
                aria-hidden='true'
              />
              <span>{t('ctaDownload')}</span>
            </a>

            <a
              href='#workspace'
              className='w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] rounded-xl bg-white hover:bg-[#F4F6FA] text-[#111827] text-base font-semibold border border-[#D4DAE4] transition-colors'
            >
              <span>{t('ctaTryDemo')}</span>
              <ArrowDown className='w-4 h-4 text-[#4B5563]' />
            </a>
          </div>

          {/* Optional Video Demo Link */}
          <div className='mb-7'>
            <a
              href={productConfig.demoVideoUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4B5563] hover:text-[#0066D6] transition-colors py-1'
              aria-label={t('ctaDemoAria')}
            >
              <PlayCircle className='w-4 h-4' />
              <span>{t('ctaDemo')}</span>
            </a>
          </div>

          {/* 3-Item Zero-Friction Trust Strip */}
          <div className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#4B5563] mb-12'>
            <span className='inline-flex items-center gap-1.5'>
              <CheckCircle2 className='w-4 h-4 text-[#059669]' />
              <span>{t('trust1')}</span>
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <Sparkles className='w-4 h-4 text-[#0066D6]' />
              <span>{t('trust2')}</span>
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <Lock className='w-4 h-4 text-[#059669]' />
              <span>{t('trust3')}</span>
            </span>
          </div>
        </div>

        {/* Centerpiece Interactive macOS Organizer Demo */}
        <OrganizerDemo />
      </div>
    </section>
  );
}
