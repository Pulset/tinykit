'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { Link, LOCALE_OPTIONS } from '@/i18n/routing';
import { Menu, X } from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import LanguageMenu from '@/app/components/LanguageMenu';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { navItems } from '../data/page-data';
import { productConfig, siteConfig } from '../data/site-config';

export default function TidyTallyNavigation() {
  const t = useTranslations('TidyTally.nav');
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className='sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[#E2E4E9]'>
      <nav
        aria-label='Primary'
        className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4'
      >
        {/* Brand */}
        <a
          href='#'
          className='flex items-center gap-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0058BC] rounded-lg pr-2'
        >
          <Image
            src={siteConfig.logo}
            alt={t('logoAlt')}
            width={36}
            height={36}
            className='w-9 h-9 rounded-[9px] shadow-sm'
            priority
          />
          <div className='flex items-center gap-2'>
            <span className='tt-display text-lg font-bold text-[#141821]'>
              {t('brand')}
            </span>
            <span className='hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F1F3F6] text-[#4E5666] border border-[#E2E4E9]'>
              {t('badge')}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className='hidden lg:flex items-center gap-7'>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='text-sm font-medium text-[#4E5666] hover:text-[#141821] transition-colors py-2'
            >
              {t(item.labelKey)}
            </a>
          ))}
        </div>

        {/* Right Actions + Tablet/Mobile Menu Button */}
        <div className='flex items-center gap-2 sm:gap-3'>
          {/* Desktop & Tablet Right Actions */}
          <div className='hidden md:flex items-center gap-3'>
            <LanguageMenu
              href='/tidytally'
              styles={{
                button:
                  'text-[#4E5666] hover:text-[#141821] hover:bg-[#F1F3F6] hover:border-[#E2E4E9]',
                menu: 'bg-white border-[#E2E4E9] shadow-lg',
                itemActive: 'text-[#0058BC] bg-[#E8F2FF]',
                itemIdle:
                  'text-[#4E5666] hover:bg-[#F5F5F7] hover:text-[#141821]',
              }}
            />

            <a
              {...getTrackedAppStoreLinkProps(
                'tidytally',
                'nav',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 px-4 h-10 rounded-lg bg-[#0058BC] hover:bg-[#006EE6] text-white text-sm font-semibold shadow-sm transition-colors'
              aria-label={t('downloadAria')}
            >
              <AppleIcon className='text-base' />
              <span>{t('download')}</span>
            </a>
          </div>

          {/* Mobile & Tablet menu button */}
          <button
            type='button'
            onClick={() => setIsOpen((prev) => !prev)}
            className='lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#4E5666] hover:text-[#141821] hover:bg-[#F1F3F6] transition-colors cursor-pointer'
            aria-label={isOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {isOpen && (
        <div className='lg:hidden bg-white border-b border-[#E2E4E9] px-4 pt-3 pb-5 space-y-3'>
          <div className='flex flex-col'>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className='py-3 px-3 rounded-lg text-base font-medium text-[#141821] hover:bg-[#F5F5F7] transition-colors'
              >
                {t(item.labelKey)}
              </a>
            ))}
          </div>

          <div className='md:hidden pt-2 border-t border-[#E2E4E9]'>
            <div className='flex flex-wrap gap-1.5 mb-4'>
              {LOCALE_OPTIONS.map((opt) => (
                <Link
                  key={opt.code}
                  href='/tidytally'
                  locale={opt.code}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                    opt.code === locale
                      ? 'bg-[#E8F2FF] text-[#0058BC] border-[#0058BC]/30'
                      : 'bg-[#F5F5F7] text-[#4E5666] border-transparent'
                  }`}
                >
                  {opt.label}
                </Link>
              ))}
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'tidytally',
                'nav_mobile',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => setIsOpen(false)}
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0058BC] hover:bg-[#006EE6] text-white text-base font-semibold shadow-sm transition-colors'
              aria-label={t('downloadAria')}
            >
              <AppleIcon className='text-lg' />
              <span>{t('downloadNow')}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
