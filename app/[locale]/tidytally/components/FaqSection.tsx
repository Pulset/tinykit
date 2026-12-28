'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';

export default function FaqSection() {
  const t = useTranslations('TidyTally.faq');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id='faq'
      className='py-20 sm:py-24 bg-[#F8F9FB] border-b border-[#E2E4E9] scroll-mt-16'
    >
      <div className='max-w-3xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12'>
          <p className='tt-mono text-xs font-semibold uppercase tracking-widest text-[#0058BC] mb-3'>
            {t('eyebrow')}
          </p>
          <h2 className='tt-display text-3xl sm:text-4xl font-bold text-[#141821]'>
            {t('heading')}
          </h2>
        </div>

        <div className='bg-white rounded-2xl border border-[#E2E4E9] divide-y divide-[#E2E4E9] overflow-hidden'>
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const isOpen = openIndex === index;
            const buttonId = `tidytally-faq-q-${index}`;
            const panelId = `tidytally-faq-a-${index}`;
            return (
              <div key={index}>
                <h3 className='m-0'>
                  <button
                    id={buttonId}
                    type='button'
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className='w-full text-left px-5 sm:px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#FAFAFC] transition-colors'
                  >
                    <span className='text-base font-semibold text-[#141821]'>
                      {t(`items.${index}.question`)}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4E5666] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0058BC]' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role='region'
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-200 ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className='overflow-hidden'>
                    <div className='px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#4E5666] leading-relaxed'>
                      {t(`items.${index}.answer`)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
