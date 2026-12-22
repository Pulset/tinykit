'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Globe, Menu, X } from 'lucide-react';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import { navItems } from '../data/page-data';
import { productConfig, siteConfig } from '../data/site-config';
import { getTrackedAppStoreUrl, trackAppStoreClick } from '../lib/analytics';

const LOCALE_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
  { code: 'de', label: 'DE' },
  { code: 'ru', label: 'RU' },
  { code: 'fr', label: 'FR' },
] as const;

export default function SleepFlowNavigation() {
  const t = useTranslations('SleepFlow.nav');
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const langButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!langOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        langButtonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  const currentLangLabel =
    LOCALE_OPTIONS.find((item) => item.code === locale)?.label ?? 'EN';

  return (
    <header className='sticky top-0 z-50 bg-[#0A0B14]/85 backdrop-blur-xl border-b border-white/[0.08]'>
      <nav
        aria-label='Primary'
        className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4'
      >
        {/* Brand */}
        <a
          href='#'
          className='flex items-center gap-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#97A3FF] rounded-lg pr-2'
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
            <span className='sf-display text-base sm:text-lg font-bold text-[#E7E9F5]'>
              {t('brand')}
            </span>
            <span className='hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#6B78E8]/15 text-[#BCC4FF] border border-[#97A3FF]/25'>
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
              className='text-sm font-medium text-[#B3B8D4] hover:text-white transition-colors py-2'
            >
              {t(item.labelKey)}
            </a>
          ))}
        </div>

        {/* Right Actions + Tablet/Mobile Menu Button */}
        <div className='flex items-center gap-2 sm:gap-3'>
          {/* Desktop & Tablet Right Actions */}
          <div className='hidden md:flex items-center gap-3'>
            {/* Compact Language Switcher */}
            <div
              ref={langMenuRef}
              className='relative'
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setLangOpen(false);
                }
              }}
            >
              <button
                ref={langButtonRef}
                type='button'
                onClick={() => setLangOpen((prev) => !prev)}
                className='inline-flex items-center gap-1.5 px-3 h-10 rounded-lg text-xs font-medium text-[#B3B8D4] hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-colors cursor-pointer'
                aria-label='Select language'
                aria-haspopup='menu'
                aria-expanded={langOpen}
              >
                <Globe className='w-3.5 h-3.5' />
                <span>{currentLangLabel}</span>
              </button>

              {langOpen && (
                <div
                  role='menu'
                  className='absolute right-0 mt-2 w-32 bg-[#14172A] rounded-xl border border-white/12 shadow-2xl py-1.5 z-50'
                >
                  {LOCALE_OPTIONS.map((opt) => (
                    <Link
                      key={opt.code}
                      href='/sleepflow'
                      locale={opt.code}
                      role='menuitem'
                      className={`block px-3.5 py-2 text-xs font-medium transition-colors ${
                        opt.code === locale
                          ? 'text-[#BCC4FF] bg-[#6B78E8]/20 font-semibold'
                          : 'text-[#B3B8D4] hover:bg-white/[0.06] hover:text-white'
                      }`}
                      onClick={() => setLangOpen(false)}
                    >
                      {opt.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <a
              href={getTrackedAppStoreUrl('nav', productConfig.appStoreUrl)}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => trackAppStoreClick('nav', locale)}
              className='inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-gradient-to-r from-[#6B78E8] to-[#7C8AFF] hover:from-[#7A87F2] hover:to-[#8B98FF] text-white text-sm font-semibold shadow-lg shadow-[#6B78E8]/25 transition-all'
              aria-label={t('downloadAria')}
            >
              <FontAwesomeIcon name='fab fa-apple' className='text-base' />
              <span>{t('download')}</span>
            </a>
          </div>

          {/* Mobile & Tablet Menu Button */}
          <button
            type='button'
            onClick={() => setIsOpen((prev) => !prev)}
            className='lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#B3B8D4] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer'
            aria-label={isOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {isOpen && (
        <div className='lg:hidden bg-[#0E1020] border-b border-white/10 px-4 pt-3 pb-5 space-y-3'>
          <div className='flex flex-col'>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className='py-3 px-3 rounded-lg text-base font-medium text-[#E7E9F5] hover:bg-white/[0.06] transition-colors'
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
                  href='/sleepflow'
                  locale={opt.code}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                    opt.code === locale
                      ? 'bg-[#6B78E8]/20 text-[#BCC4FF] border-[#97A3FF]/40'
                      : 'bg-white/[0.03] text-[#B3B8D4] border-white/10'
                  }`}
                >
                  {opt.label}
                </Link>
              ))}
            </div>

            <a
              href={getTrackedAppStoreUrl('nav_mobile', productConfig.appStoreUrl)}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => {
                trackAppStoreClick('nav_mobile', locale);
                setIsOpen(false);
              }}
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#6B78E8] to-[#7C8AFF] text-white text-base font-semibold shadow-lg shadow-[#6B78E8]/25 transition-all'
              aria-label={t('downloadAria')}
            >
              <FontAwesomeIcon name='fab fa-apple' className='text-lg' />
              <span>{t('downloadNow')}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
