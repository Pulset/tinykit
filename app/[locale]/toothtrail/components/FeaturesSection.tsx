import { useTranslations } from 'next-intl';
import {
  CalendarClock,
  FileDown,
  FileText,
  History,
  Paperclip,
  ZoomIn,
} from 'lucide-react';

const FEATURE_ICONS = [
  ZoomIn,
  CalendarClock,
  Paperclip,
  History,
  FileText,
  FileDown,
];

export default function FeaturesSection() {
  const t = useTranslations('ToothTrail.features');

  return (
    <section
      id='features'
      className='py-20 sm:py-24 bg-[#F8F7F4] ttr-porcelain-grid border-b border-[#E5E2DB] scroll-mt-16'
      aria-labelledby='features-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-14'>
          <p className='ttr-mono text-xs font-semibold uppercase tracking-widest text-[#2C6F94] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='features-heading'
            className='ttr-display text-3xl sm:text-4xl font-extrabold text-[#141923] mb-4 text-balance'
          >
            {t('heading')}
          </h2>
          <p className='text-base sm:text-lg text-[#505A6B] leading-relaxed'>
            {t('subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6'>
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const Icon = FEATURE_ICONS[index];
            return (
              <div
                key={index}
                className='ttr-card rounded-2xl bg-white border border-[#E5E2DB] p-6 sm:p-7'
              >
                <div className='w-11 h-11 rounded-xl bg-[#2C6F94]/10 border border-[#2C6F94]/20 text-[#2C6F94] flex items-center justify-center mb-5'>
                  <Icon className='w-5 h-5' />
                </div>
                <h3 className='ttr-display text-lg font-bold text-[#141923] mb-2.5'>
                  {t(`items.${index}.title`)}
                </h3>
                <p className='text-sm sm:text-[15px] text-[#505A6B] leading-relaxed'>
                  {t(`items.${index}.desc`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
