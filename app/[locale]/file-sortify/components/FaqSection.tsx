'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';

export default function FaqSection() {
  const t = useTranslations('FileSortify.faq');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id='faq'
      className='py-20 sm:py-24 bg-[#F8F9FB] border-b border-[#E2E6EE] scroll-mt-16'
      aria-labelledby='faq-heading'
    >
      <div className='max-w-3xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12'>
          <p className='fs-mono text-xs font-semibold uppercase tracking-widest text-[#0066D6] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='faq-heading'
            className='fs-display text-3xl sm:text-4xl font-bold text-[#111827]'
          >
            {t('heading')}
          </h2>
        </div>

        <div className='bg-white rounded-2xl border border-[#E2E6EE] divide-y divide-[#E2E6EE] overflow-hidden'>
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index}>
                <button
                  type='button'
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className='w-full text-left px-5 sm:px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#FAFAFC] transition-colors cursor-pointer'
                >
                  <span className='text-base font-semibold text-[#111827]'>
                    {t(`items.${index}.question`)}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#4B5563] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0066D6]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className='px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#4B5563] leading-relaxed'>
                    {t(`items.${index}.answer`)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
