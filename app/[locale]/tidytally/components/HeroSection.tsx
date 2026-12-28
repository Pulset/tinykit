import { useLocale, useTranslations } from 'next-intl';
import { Lock, CheckCircle2, Sparkles, ArrowDown } from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import type { ProductConfig } from '../data/site-config';
import WorkspaceDemo from './WorkspaceDemo';

interface HeroSectionProps {
  productConfig: ProductConfig;
}

export default function HeroSection({ productConfig }: HeroSectionProps) {
  const t = useTranslations('TidyTally.hero');
  const locale = useLocale();

  return (
    <section className='relative overflow-hidden tt-ledger-grid bg-gradient-to-b from-white via-[#F8F9FB] to-[#F8F9FB] pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 border-b border-[#E2E4E9]'>
      {/* Restrained cobalt atmosphere behind the heading */}
      <div
        className='pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full opacity-25 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(0, 88, 188, 0.22) 0%, rgba(16, 185, 129, 0.08) 55%, transparent 75%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        {/* Editorial Centered Headline */}
        <div className='text-center max-w-3xl mx-auto tt-reveal'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full bg-[#ECFDF5] border border-[#10B981]/30 text-[#065F46] text-xs sm:text-sm font-semibold'>
            <span className='w-2 h-2 rounded-full bg-[#10B981]' />
            <span>{t('eyebrow')}</span>
          </div>

          <h1 className='tt-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#141821] leading-[1.08] mb-5'>
            <span className='block'>{t('titleLine1')}</span>
            <span className='block text-[#0058BC] mt-1'>{t('titleLine2')}</span>
          </h1>

          <p className='text-base sm:text-lg text-[#4E5666] leading-relaxed max-w-2xl mx-auto mb-8'>
            {t('subtitle')}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className='flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8'>
            <a
              {...getTrackedAppStoreLinkProps(
                'tidytally',
                'hero',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[50px] rounded-xl bg-[#0058BC] hover:bg-[#006EE6] text-white text-base font-semibold shadow-md shadow-[#0058BC]/20 transition-all'
              aria-label={t('ctaPrimaryAria')}
            >
              <AppleIcon className='text-xl' />
              <span>{t('ctaPrimary')}</span>
            </a>

            <a
              href='#workspace'
              className='w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] rounded-xl bg-white hover:bg-[#F5F5F7] text-[#141821] text-base font-semibold border border-[#D4D9E2] transition-colors'
            >
              <span>{t('ctaSecondary')}</span>
              <ArrowDown className='w-4 h-4 text-[#4E5666]' />
            </a>
          </div>

          {/* 3-Item Trust Strip */}
          <div className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#4E5666] mb-12'>
            <span className='inline-flex items-center gap-1.5'>
              <Lock className='w-4 h-4 text-[#059669]' />
              <span>{t('trust1')}</span>
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <Sparkles className='w-4 h-4 text-[#0058BC]' />
              <span>{t('trust2')}</span>
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <CheckCircle2 className='w-4 h-4 text-[#059669]' />
              <span>{t('trust3')}</span>
            </span>
          </div>
        </div>

        {/* Centerpiece Interactive macOS Workspace */}
        <WorkspaceDemo />
      </div>
    </section>
  );
}
