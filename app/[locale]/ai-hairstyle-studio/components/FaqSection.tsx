'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';

export default function FaqSection() {
  const t = useTranslations('AIHairstyle.faq');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id='faq'
      className='py-20 sm:py-24 bg-white border-b border-[#EFE2DA] scroll-mt-16'
      aria-labelledby='faq-heading'
    >
      <div className='max-w-3xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12'>
          <p className='text-xs font-bold uppercase tracking-widest text-[#B8564B] mb-3'>
            {t('eyebrow')}
          </p>
          <h2
            id='faq-heading'
            className='hs-display text-3xl sm:text-4xl font-extrabold text-[#2A1917]'
          >
            {t('heading')}
          </h2>
        </div>

        <div className='bg-[#FFFBF8] rounded-2xl border border-[#EFE2DA] divide-y divide-[#EFE2DA] overflow-hidden'>
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const isOpen = openIndex === index;
            const buttonId = `hairstyle-faq-q-${index}`;
            const panelId = `hairstyle-faq-a-${index}`;
            return (
              <div key={index}>
                <h3 className='m-0'>
                  <button
                    id={buttonId}
                    type='button'
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className='w-full text-left px-5 sm:px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#FAF0EA]/60 transition-colors cursor-pointer'
                  >
                    <span className='text-base font-semibold text-[#2A1917]'>
                      {t(`items.${index}.question`)}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6C554F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#B8564B]' : ''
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
                    <div className='px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#6C554F] leading-relaxed'>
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
