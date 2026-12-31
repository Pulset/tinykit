'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import AppleIcon from '@/app/components/AppleIcon';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { siteConfig, type ProductConfig } from '../data/site-config';

interface MobileStickyCTAProps {
  productConfig: ProductConfig;
}

export default function MobileStickyCTA({
  productConfig,
}: MobileStickyCTAProps) {
  const t = useTranslations('ToothTrail.sticky');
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
      <div className='bg-[#0D1118]/94 backdrop-blur-xl border-t border-white/12 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl shadow-black/70'>
        <div className='flex items-center justify-between gap-3'>
          <div className='flex items-center gap-2.5 min-w-0'>
            <Image
              src={siteConfig.logo}
              alt='ToothTrail'
              width={36}
              height={36}
              className='w-9 h-9 rounded-lg ring-1 ring-white/15 shrink-0'
            />
            <div className='min-w-0'>
              <p className='ttr-display text-sm font-bold text-[#F3F6FA] truncate'>
                ToothTrail
              </p>
              <p className='text-[11px] text-[#A8B4C6] truncate'>
                {t('tagline')}
              </p>
            </div>
          </div>

          <a
            {...getTrackedAppStoreLinkProps(
              'toothtrail',
              'sticky_mobile',
              locale,
              productConfig.appStoreUrl,
            )}
            target='_blank'
            rel='noopener noreferrer'
            tabIndex={visible ? 0 : -1}
            className='inline-flex items-center justify-center gap-1.5 px-4 h-10 rounded-xl bg-gradient-to-r from-[#2C6F94] to-[#3B8BB6] text-white text-xs font-bold shrink-0 shadow-md shadow-[#2C6F94]/30'
          >
            <AppleIcon className='text-sm' />
            <span>{t('cta')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
