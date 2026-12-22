'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Globe } from 'lucide-react';
import { Link, LOCALE_OPTIONS } from '@/i18n/routing';

export interface LanguageMenuStyles {
  button: string;
  menu: string;
  itemActive: string;
  itemIdle: string;
}

interface LanguageMenuProps {
  href: string;
  styles: LanguageMenuStyles;
}

export default function LanguageMenu({ href, styles }: LanguageMenuProps) {
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const currentLangLabel =
    LOCALE_OPTIONS.find((item) => item.code === locale)?.label ?? 'EN';

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={menuRef}
      className='relative'
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type='button'
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1.5 px-3 h-10 rounded-lg text-xs font-medium border border-transparent transition-colors cursor-pointer ${styles.button}`}
        aria-label='Select language'
        aria-haspopup='menu'
        aria-expanded={open}
      >
        <Globe className='w-3.5 h-3.5' />
        <span>{currentLangLabel}</span>
      </button>

      {open && (
        <div
          role='menu'
          className={`absolute right-0 mt-2 w-32 rounded-xl border py-1.5 z-50 ${styles.menu}`}
        >
          {LOCALE_OPTIONS.map((opt) => (
            <Link
              key={opt.code}
              href={href}
              locale={opt.code}
              role='menuitem'
              className={`block px-3.5 py-2 text-xs font-medium transition-colors ${
                opt.code === locale ? styles.itemActive : styles.itemIdle
              }`}
              onClick={() => setOpen(false)}
            >
              {opt.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
