'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Globe, Menu, X } from 'lucide-react';
import FontAwesomeIcon from '@/app/components/FontAwesomeIcon';
import { navItems } from '../data/page-data';
import { productConfig, siteConfig } from '../data/site-config';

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

export default function HairstyleNavigation() {
  const t = useTranslations('AIHairstyle.nav');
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
    <header className='sticky top-0 z-50 bg-[#FFFBF8]/88 backdrop-blur-xl border-b border-[#EFE2DA]'>
      <nav
        aria-label='Primary'
        className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4'
      >
        {/* Brand */}
        <a
          href='#'
          className='flex items-center gap-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8564B] rounded-lg pr-2'
        >
          <Image
            src={siteConfig.logo}
            alt={t('logoAlt')}
            width={36}
            height={36}
            className='w-9 h-9 rounded-[10px] shadow-xs border border-[#EFE2DA]'
            priority
          />
          <div className='flex items-center gap-2'>
            <span className='hs-display text-base sm:text-lg font-bold text-[#2A1917]'>
              {t('brand')}
            </span>
            <span className='hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAF0EA] text-[#8E443B] border border-[#E6B8A2]/50'>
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
              className='text-sm font-medium text-[#6C554F] hover:text-[#2A1917] transition-colors py-2'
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
                className='inline-flex items-center gap-1.5 px-3 h-10 rounded-lg text-xs font-medium text-[#6C554F] hover:text-[#2A1917] hover:bg-[#FAF0EA] border border-transparent hover:border-[#EFE2DA] transition-colors cursor-pointer'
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
                  className='absolute right-0 mt-2 w-32 bg-white rounded-xl border border-[#EFE2DA] shadow-lg py-1.5 z-50'
                >
                  {LOCALE_OPTIONS.map((opt) => (
                    <Link
                      key={opt.code}
                      href='/ai-hairstyle-studio'
                      locale={opt.code}
                      role='menuitem'
                      className={`block px-3.5 py-2 text-xs font-medium transition-colors ${
                        opt.code === locale
                          ? 'text-[#B8564B] bg-[#FAF0EA] font-semibold'
                          : 'text-[#6C554F] hover:bg-[#FFFBF8] hover:text-[#2A1917]'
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
              className='inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-[#2A1917] hover:bg-[#3F2724] text-white text-sm font-semibold shadow-xs transition-colors'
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
            className='lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#6C554F] hover:text-[#2A1917] hover:bg-[#FAF0EA] transition-colors cursor-pointer'
            aria-label={isOpen ? t('closeMenu') : t('openMenu')}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className='w-5 h-5' /> : <Menu className='w-5 h-5' />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      {isOpen && (
        <div className='lg:hidden bg-[#FFFBF8] border-b border-[#EFE2DA] px-4 pt-3 pb-5 space-y-3'>
          <div className='flex flex-col'>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className='py-3 px-3 rounded-lg text-base font-medium text-[#2A1917] hover:bg-[#FAF0EA] transition-colors'
              >
                {t(item.labelKey)}
              </a>
            ))}
          </div>

          <div className='md:hidden pt-2 border-t border-[#EFE2DA]'>
            <div className='flex flex-wrap gap-1.5 mb-4'>
              {LOCALE_OPTIONS.map((opt) => (
                <Link
                  key={opt.code}
                  href='/ai-hairstyle-studio'
                  locale={opt.code}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                    opt.code === locale
                      ? 'bg-[#FAF0EA] text-[#B8564B] border-[#E6B8A2]'
                      : 'bg-white text-[#6C554F] border-[#EFE2DA]'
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
              className='w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#2A1917] hover:bg-[#3F2724] text-white text-base font-semibold shadow-xs transition-colors'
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
