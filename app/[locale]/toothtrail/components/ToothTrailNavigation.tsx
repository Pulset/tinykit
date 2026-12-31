'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link, LOCALE_OPTIONS } from '@/i18n/routing';
import { Menu, X } from 'lucide-react';
import AppleIcon from '@/app/components/AppleIcon';
import LanguageMenu from '@/app/components/LanguageMenu';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import { navItems } from '../data/page-data';
import { productConfig, siteConfig } from '../data/site-config';

export default function ToothTrailNavigation() {
  const t = useTranslations('ToothTrail.nav');
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className='sticky top-0 z-50 bg-[#0D1118]/88 backdrop-blur-xl border-b border-white/[0.08]'>
      <nav
        aria-label='Primary'
        className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4'
      >
        {/* Brand */}
        <a
          href='#'
          className='flex items-center gap-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6BC4EE] rounded-lg pr-2'
        >
          <Image
            src={siteConfig.logo}
            alt={t('logoAlt')}
            width={36}
            height={36}
            className='w-9 h-9 rounded-[10px] ring-1 ring-white/15'
            priority
          />
          <div className='flex items-center gap-2'>
            <span className='ttr-display text-base sm:text-lg font-bold text-[#F3F6FA]'>
              {t('brand')}
            </span>
            <span className='hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#6BC4EE]/15 text-[#9AD6F5] border border-[#6BC4EE]/25'>
              {t('badge')}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className='hidden lg:flex items-center gap-6'>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='text-sm font-medium text-[#A8B4C6] hover:text-white transition-colors py-2'
            >
              {t(item.labelKey)}
            </a>
          ))}
        </div>

        {/* Right Actions + Tablet/Mobile Menu Button */}
        <div className='flex items-center gap-2 sm:gap-3'>
          <div className='hidden md:flex items-center gap-3'>
            <LanguageMenu
              href='/toothtrail'
              styles={{
                button:
                  'text-[#A8B4C6] hover:text-white hover:bg-white/[0.06] hover:border-white/10',
                menu: 'bg-[#151B26] border-white/12 shadow-2xl',
                itemActive: 'text-[#9AD6F5] bg-[#2C6F94]/30 font-semibold',
                itemIdle:
                  'text-[#A8B4C6] hover:bg-white/[0.06] hover:text-white',
              }}
            />

            <a
              {...getTrackedAppStoreLinkProps(
                'toothtrail',
                'nav',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-[#2C6F94] hover:bg-[#3681AA] text-white text-sm font-semibold shadow-lg shadow-[#2C6F94]/25 transition-colors'
              aria-label={t('downloadAria')}
            >
              <AppleIcon className='text-base' />
              <span>{t('download')}</span>
            </a>
          </div>

          <button
            type='button'
            onClick={() => setIsOpen((prev) => !prev)}
            className='lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#A8B4C6] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer'
            aria-label={isOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {isOpen && (
        <div className='lg:hidden bg-[#121722] border-b border-white/10 px-4 pt-3 pb-5 space-y-3'>
          <div className='flex flex-col'>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className='py-3 px-3 rounded-lg text-base font-medium text-[#F3F6FA] hover:bg-white/[0.06] transition-colors'
              >
                {t(item.labelKey)}
              </a>
            ))}
          </div>

          <div className='md:hidden pt-3 border-t border-white/10'>
            <div className='flex flex-wrap gap-1.5 mb-4'>
              {LOCALE_OPTIONS.map((opt) => (
                <Link
                  key={opt.code}
                  href='/toothtrail'
                  locale={opt.code}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                    opt.code === locale
                      ? 'bg-[#2C6F94]/30 text-[#9AD6F5] border-[#6BC4EE]/40'
                      : 'bg-white/[0.03] text-[#A8B4C6] border-white/10'
                  }`}
                >
                  {opt.label}
                </Link>
              ))}
            </div>

            <a
              {...getTrackedAppStoreLinkProps(
                'toothtrail',
                'nav_mobile',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => setIsOpen(false)}
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#2C6F94] hover:bg-[#3681AA] text-white text-base font-semibold shadow-lg shadow-[#2C6F94]/25 transition-colors'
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
