'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import { siteConfig, type ProductConfig } from '../data/site-config';
import { getTrackedAppStoreUrl, trackAppStoreClick } from '../lib/analytics';

interface MobileStickyCTAProps {
  productConfig: ProductConfig;
}

export default function MobileStickyCTA({
  productConfig,
}: MobileStickyCTAProps) {
  const t = useTranslations('SleepFlow.sticky');
  const locale = useLocale();
  const [heroVisible, setHeroVisible] = useState(true);
  const [downloadVisible, setDownloadVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const heroEl = document.getElementById('hero-cta-sentinel');
    const downloadEl = document.getElementById('download');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroEl) {
            setHeroVisible(entry.isIntersecting);
          }
          if (entry.target === downloadEl) {
            setDownloadVisible(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.1 },
    );

    if (heroEl) observer.observe(heroEl);
    if (downloadEl) observer.observe(downloadEl);

    return () => observer.disconnect();
  }, []);

  const visible = !heroVisible && !downloadVisible;

  return (
    <div
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 transition-transform duration-300 ease-out ${
        visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <div className='bg-[#0A0B14]/92 backdrop-blur-xl border-t border-white/12 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl shadow-black/70'>
        <div className='flex items-center justify-between gap-3'>
          <div className='flex items-center gap-2.5 min-w-0'>
            <Image
              src={siteConfig.logo}
              alt='SleepFlow'
              width={36}
              height={36}
              className='w-9 h-9 rounded-lg ring-1 ring-white/15 shrink-0'
            />
            <div className='min-w-0'>
              <p className='sf-display text-sm font-bold text-[#E7E9F5] truncate'>
                SleepFlow
              </p>
              <p className='text-[11px] text-[#B3B8D4] truncate'>
                {t('tagline')}
              </p>
            </div>
          </div>

          <a
            href={getTrackedAppStoreUrl(
              'sticky_mobile',
              productConfig.appStoreUrl,
            )}
            target='_blank'
            rel='noopener noreferrer'
            onClick={() => trackAppStoreClick('sticky_mobile', locale)}
            tabIndex={visible ? 0 : -1}
            className='inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl bg-gradient-to-r from-[#6B78E8] to-[#7C8AFF] text-white text-xs font-bold shrink-0 shadow-md shadow-[#6B78E8]/30'
          >
            <FontAwesomeIcon
              name='fab fa-apple'
              className='text-sm'
              aria-hidden='true'
            />
            <span>{t('cta')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
