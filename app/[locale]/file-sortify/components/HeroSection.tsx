import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowDown,
  CheckCircle2,
  Lock,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { productConfig } from '../data/site-config';
import OrganizerDemo from './OrganizerDemo';

export default function HeroSection() {
  const t = useTranslations('FileSortify.hero');
  const locale = useLocale();

  return (
    <section
      className='relative overflow-hidden fs-hero-dots bg-gradient-to-b from-white via-[#FAF9F7] to-[#FAF9F7] pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 border-b border-[#E7E3DC]'
      aria-labelledby='hero-heading'
    >
      {/* Subtle Indigo + Teal ambient atmosphere echoing File Sortify's app icon */}
      <div
        className='pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-25 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(79, 70, 229, 0.22) 0%, rgba(13, 148, 136, 0.12) 55%, transparent 75%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        {/* Centered Editorial Headline */}
        <div className='text-center max-w-3xl mx-auto fs-reveal'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-[#F0FDFA] border border-[#0D9488]/25 text-[#115E59] text-xs sm:text-sm font-semibold'>
            <span className='w-2 h-2 rounded-full bg-[#0D9488]' />
            <span>{t('eyebrow')}</span>
          </div>

          <h1
            id='hero-heading'
            className='fs-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#18181B] leading-[1.08] mb-5'
          >
            <span className='block'>{t('titleLine1')}</span>
            <span className='block text-[#4F46E5] mt-1'>{t('titleLine2')}</span>
          </h1>

          <p
            className='text-base sm:text-lg text-[#52525B] leading-relaxed max-w-2xl mx-auto mb-8'
            role='doc-subtitle'
          >
            {t('subtitle')}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className='flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-4'>
            <a
              {...getTrackedAppStoreLinkProps(
                'file-sortify',
                'hero',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[50px] rounded-xl bg-[#18181B] hover:bg-[#27272A] text-white text-base font-semibold shadow-md shadow-[#18181B]/15 transition-all'
              aria-label={t('ctaDownloadAria')}
            >
              <AppleIcon className='text-xl' />
              <span>{t('ctaDownload')}</span>
            </a>

            <a
              href='#workspace'
              className='w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] rounded-xl bg-white hover:bg-[#F3F1EC] text-[#18181B] text-base font-semibold border border-[#D5CFC4] transition-colors'
            >
              <span>{t('ctaTryDemo')}</span>
              <ArrowDown className='w-4 h-4 text-[#52525B]' />
            </a>
          </div>

          {/* Video Demo Link */}
          <div className='mb-7'>
            <a
              href={productConfig.demoVideoUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#52525B] hover:text-[#4F46E5] transition-colors py-1'
              aria-label={t('ctaDemoAria')}
            >
              <PlayCircle className='w-4 h-4' />
              <span>{t('ctaDemo')}</span>
            </a>
          </div>

          {/* 3-Item Zero-Friction Trust Strip */}
          <div className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#52525B] mb-12'>
            <span className='inline-flex items-center gap-1.5'>
              <CheckCircle2 className='w-4 h-4 text-[#0D9488]' />
              <span>{t('trust1')}</span>
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <Sparkles className='w-4 h-4 text-[#4F46E5]' />
              <span>{t('trust2')}</span>
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <Lock className='w-4 h-4 text-[#0D9488]' />
              <span>{t('trust3')}</span>
            </span>
          </div>
        </div>

        {/* Centerpiece 1:1 Interactive File Sortify v1.1.0 Window */}
        <OrganizerDemo />
      </div>
    </section>
  );
}
