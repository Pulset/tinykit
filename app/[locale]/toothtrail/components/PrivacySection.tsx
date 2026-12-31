import { useTranslations } from 'next-intl';
import {
  Check,
  Cloud,
  LockOpen,
  ShieldCheck,
  UserX,
  X,
} from 'lucide-react';

const POINT_ICONS = [UserX, Cloud, LockOpen];

export default function PrivacySection() {
  const t = useTranslations('ToothTrail.privacy');

  return (
    <section
      id='privacy'
      className='py-20 sm:py-24 bg-[#0D1118] text-[#E6ECF4] relative overflow-hidden ttr-ceramic-grid border-b border-white/[0.08] scroll-mt-16'
      aria-labelledby='privacy-heading'
    >
      <div
        className='pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full opacity-20 blur-3xl'
        style={{
          background:
            'radial-gradient(circle, rgba(76, 212, 154, 0.35) 0%, rgba(44, 111, 148, 0.25) 55%, transparent 75%)',
        }}
        aria-hidden='true'
      />

      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'>
          <div className='lg:col-span-6'>
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4CD49A]/12 border border-[#4CD49A]/30 text-[#7CE5B7] text-xs font-semibold mb-4'>
              <ShieldCheck className='w-3.5 h-3.5 text-[#4CD49A]' />
              <span>{t('badge')}</span>
            </div>

            <p className='ttr-mono text-xs font-semibold uppercase tracking-widest text-[#6BC4EE] mb-2'>
              {t('eyebrow')}
            </p>
            <h2
              id='privacy-heading'
              className='ttr-display text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight'
            >
              {t('heading')}
            </h2>
            <p className='text-base sm:text-lg text-[#A8B4C6] leading-relaxed mb-8'>
              {t('subtitle')}
            </p>

            <div className='space-y-5'>
              {[0, 1, 2].map((index) => {
                const Icon = POINT_ICONS[index];
                return (
                  <div key={index} className='flex items-start gap-3.5'>
                    <div className='w-9 h-9 rounded-lg bg-[#4CD49A]/15 border border-[#4CD49A]/30 text-[#4CD49A] flex items-center justify-center shrink-0 mt-0.5'>
                      <Icon className='w-4 h-4' />
                    </div>
                    <div>
                      <h3 className='text-base font-semibold text-white mb-1'>
                        {t(`points.${index}.title`)}
                      </h3>
                      <p className='text-sm text-[#A8B4C6] leading-relaxed'>
                        {t(`points.${index}.desc`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className='lg:col-span-6 space-y-4'>
            <div className='rounded-2xl bg-[#151B26] border border-white/10 overflow-hidden shadow-xl'>
              <div className='px-5 py-3.5 border-b border-white/10 flex items-center justify-between'>
                <h3 className='text-sm font-semibold text-white'>
                  {t('compareTitle')}
                </h3>
              </div>

              <div className='divide-y divide-white/5 text-xs sm:text-sm'>
                <div className='grid grid-cols-12 px-5 py-2.5 bg-[#1B2332] text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]'>
                  <div className='col-span-4' />
                  <div className='col-span-4 text-[#4CD49A]'>
                    {t('compareOurs')}
                  </div>
                  <div className='col-span-4 text-[#94A3B8]'>
                    {t('compareOthers')}
                  </div>
                </div>

                {[0, 1, 2, 3, 4].map((index) => (
                  <div
                    key={index}
                    className='grid grid-cols-12 px-5 py-3.5 items-center gap-2'
                  >
                    <div className='col-span-4 font-medium text-[#CBD5E1]'>
                      {t(`compareRows.${index}.label`)}
                    </div>
                    <div className='col-span-4 flex items-center gap-1.5 text-white font-medium'>
                      <Check className='w-3.5 h-3.5 text-[#4CD49A] shrink-0' />
                      <span>{t(`compareRows.${index}.ours`)}</span>
                    </div>
                    <div className='col-span-4 flex items-center gap-1.5 text-[#94A3B8]'>
                      <X className='w-3.5 h-3.5 text-[#F87171] shrink-0' />
                      <span>{t(`compareRows.${index}.others`)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className='text-xs text-[#8D99AE] leading-relaxed px-1'>
              {t('disclaimer')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
