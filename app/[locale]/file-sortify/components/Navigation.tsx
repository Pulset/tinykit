'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Menu, X, Globe } from 'lucide-react';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import { navItems } from '../data/page-data';
import { productConfig, siteConfig } from '../data/site-config';

const LOCALE_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'de', label: 'DE' },
  { code: 'fr', label: 'FR' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' },
  { code: 'ru', label: 'RU' },
] as const;

export default function Navigation() {
  const t = useTranslations('FileSortify.nav');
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
    <header className='sticky top-0 z-50 bg-[#FAF9F7]/85 backdrop-blur-xl border-b border-[#E7E3DC]'>
      <nav
        aria-label='Primary'
        className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4'
      >
        {/* Brand */}
        <a
          href='#'
          className='flex items-center gap-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-lg pr-2'
        >
          <Image
            src={siteConfig.logo}
            alt={t('logoAlt')}
            width={36}
            height={36}
            className='w-9 h-9 rounded-[9px] shadow-xs border border-black/5'
            priority
          />
          <div className='flex items-center gap-2'>
            <span className='fs-display text-lg font-bold text-[#18181B]'>
              {t('brand')}
            </span>
            <span className='hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F3F1EC] text-[#52525B] border border-[#E7E3DC]'>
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
              className='text-sm font-medium text-[#52525B] hover:text-[#18181B] transition-colors py-2'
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
                className='inline-flex items-center gap-1.5 px-3 h-10 rounded-lg text-xs font-medium text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F1EC] border border-transparent hover:border-[#E7E3DC] transition-colors cursor-pointer'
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
                  className='absolute right-0 mt-2 w-32 bg-white rounded-xl border border-[#E7E3DC] shadow-lg py-1.5 z-50'
                >
                  {LOCALE_OPTIONS.map((opt) => (
                    <Link
                      key={opt.code}
                      href='/file-sortify'
                      locale={opt.code}
                      role='menuitem'
                      className={`block px-3.5 py-2 text-xs font-medium transition-colors ${
                        opt.code === locale
                          ? 'text-[#4F46E5] bg-[#EEF2FF]'
                          : 'text-[#52525B] hover:bg-[#FAF9F7] hover:text-[#18181B]'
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
              href={productConfig.appStoreUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 px-4 h-10 rounded-lg bg-[#18181B] hover:bg-[#27272A] text-white text-sm font-semibold shadow-xs transition-colors'
              aria-label={t('downloadAria')}
            >
              <FontAwesomeIcon name='fab fa-apple' className='text-base' />
              <span>{t('downloadForMac')}</span>
            </a>
          </div>

          {/* Mobile & Tablet Menu Button */}
          <button
            type='button'
            onClick={() => setIsOpen((prev) => !prev)}
            className='lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F1EC] transition-colors cursor-pointer'
            aria-label={isOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {isOpen && (
        <div className='lg:hidden bg-[#FAF9F7] border-b border-[#E7E3DC] px-4 pt-3 pb-5 space-y-3'>
          <div className='flex flex-col'>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className='py-3 px-3 rounded-lg text-base font-medium text-[#18181B] hover:bg-[#F3F1EC] transition-colors'
              >
                {t(item.labelKey)}
              </a>
            ))}
          </div>

          <div className='md:hidden pt-2 border-t border-[#E7E3DC]'>
            <div className='flex flex-wrap gap-1.5 mb-4'>
              {LOCALE_OPTIONS.map((opt) => (
                <Link
                  key={opt.code}
                  href='/file-sortify'
                  locale={opt.code}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                    opt.code === locale
                      ? 'bg-[#EEF2FF] text-[#4F46E5] border-[#4F46E5]/30'
                      : 'bg-white text-[#52525B] border-[#E7E3DC]'
                  }`}
                >
                  {opt.label}
                </Link>
              ))}
            </div>

            <a
              href={productConfig.appStoreUrl}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => setIsOpen(false)}
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#18181B] hover:bg-[#27272A] text-white text-base font-semibold shadow-xs transition-colors'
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
