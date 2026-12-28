'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Check, Undo2, X } from 'lucide-react';
import { getTrackedAppStoreLinkProps } from '@/lib/app-store-tracking';
import type { DemoCategoryKey, DemoFile } from '../../data/page-data';
import { productConfig } from '../../data/site-config';
import { DOWNLOADS_BASE, type PaywallReason } from './types';

interface OrganizePreviewModalProps {
  previewDoneCount: number | null;
  pendingCount: number;
  demoProMode: boolean;
  organizedCount: number;
  remainingQuota: number;
  quotaPct: number;
  groupedPending: Array<{ category: DemoCategoryKey; items: DemoFile[] }>;
  onClose: () => void;
  onViewHistory: () => void;
  onConfirm: () => void;
}

export function OrganizePreviewModal({
  previewDoneCount,
  pendingCount,
  demoProMode,
  organizedCount,
  remainingQuota,
  quotaPct,
  groupedPending,
  onClose,
  onViewHistory,
  onConfirm,
}: OrganizePreviewModalProps) {
  const t = useTranslations('FileSortify.demo');

  return (
    <div
      className='absolute inset-0 z-20 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5'
      role='dialog'
      aria-modal='true'
      aria-label={t('preview.title')}
    >
      <div className='bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] w-full max-w-lg max-h-[92%] flex flex-col overflow-hidden'>
        {/* Modal Header */}
        <div className='px-5 py-3.5 border-b border-[#E5E7EB] flex items-start justify-between gap-3'>
          <div className='min-w-0'>
            <h3 className='text-sm sm:text-base font-bold text-[#111827]'>
              {t('preview.title')}
            </h3>
            <p className='fs-mono text-[11px] text-[#6B7280] truncate'>
              {t('organize.downloadsName')} · {DOWNLOADS_BASE}
            </p>
          </div>
          <button
            type='button'
            onClick={onClose}
            aria-label={t('preview.close')}
            className='w-7 h-7 rounded-md hover:bg-[#F3F4F6] text-[#6B7280] flex items-center justify-center cursor-pointer'
          >
            <X className='w-4 h-4' />
          </button>
        </div>

        {/* Modal Body */}
        <div className='p-5 overflow-y-auto space-y-3.5'>
          {previewDoneCount !== null ? (
            <div className='py-4 text-center space-y-3'>
              <div className='w-12 h-12 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mx-auto'>
                <Check className='w-6 h-6' />
              </div>
              <h4 className='text-base font-bold text-[#111827]'>
                {t('preview.doneTitle', { count: previewDoneCount })}
              </h4>
              <p className='text-xs text-[#6B7280]'>{t('preview.doneHint')}</p>
              <div className='flex flex-wrap items-center justify-center gap-2 pt-2'>
                <button
                  type='button'
                  onClick={onViewHistory}
                  className='inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold cursor-pointer'
                >
                  <Undo2 className='w-3.5 h-3.5' />
                  <span>{t('preview.viewHistoryUndo')}</span>
                </button>
                <button
                  type='button'
                  onClick={onClose}
                  className='px-4 py-2 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-semibold cursor-pointer'
                >
                  {t('preview.close')}
                </button>
              </div>
            </div>
          ) : pendingCount === 0 ? (
            <div className='py-6 text-center space-y-2'>
              <p className='text-sm font-bold text-[#111827]'>
                {t('preview.cleanTitle')}
              </p>
              <p className='text-xs text-[#6B7280]'>{t('preview.cleanDesc')}</p>
            </div>
          ) : (
            <>
              {!demoProMode && (
                <div className='rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-3 space-y-1.5'>
                  <div className='flex items-center justify-between text-[11px]'>
                    <span className='text-[#4B5563]'>
                      {t('preview.usedSummary', { used: organizedCount })}
                    </span>
                    <strong className='fs-mono text-[#004AC6]'>
                      {t('preview.remainingSummary', {
                        remaining: remainingQuota,
                      })}
                    </strong>
                  </div>
                  <div className='h-1.5 rounded-full bg-[#E5E7EB] overflow-hidden'>
                    <div
                      className='h-full rounded-full'
                      style={{
                        width: `${quotaPct}%`,
                        background: 'linear-gradient(90deg, #007AFF, #5856D6)',
                      }}
                    />
                  </div>
                </div>
              )}

              <p className='text-xs font-semibold text-[#111827]'>
                {t('preview.matchedSummary', { count: pendingCount })}
              </p>

              <div className='space-y-2'>
                {groupedPending.map(({ category, items }) => (
                  <div
                    key={category}
                    className='rounded-xl border border-[#E5E7EB] bg-[#FAFAFB] p-2.5 space-y-1.5'
                  >
                    <div className='flex items-center justify-between text-xs'>
                      <span className='font-semibold text-[#111827]'>
                        {t(`categories.${category}`)}
                      </span>
                      <span className='fs-mono text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#E5E7EB] text-[#4B5563]'>
                        {t('fileCount', { count: items.length })}
                      </span>
                    </div>
                    <div className='flex flex-wrap gap-1'>
                      {items.map((f) => (
                        <span
                          key={f.id}
                          className='fs-mono text-[10px] px-2 py-0.5 rounded bg-white border border-[#E5E7EB] text-[#4B5563]'
                        >
                          {f.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        {previewDoneCount === null && (
          <div className='px-5 py-3 border-t border-[#E5E7EB] bg-[#F9FAFB] flex items-center justify-end gap-2'>
            <button
              type='button'
              onClick={onClose}
              className='px-3.5 py-2 rounded-lg bg-white hover:bg-[#F3F4F6] text-[#374151] border border-[#D1D5DB] text-xs font-medium cursor-pointer'
            >
              {t('preview.cancel')}
            </button>
            {pendingCount > 0 && (
              <button
                type='button'
                onClick={onConfirm}
                className='px-4 py-2 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-semibold cursor-pointer'
              >
                {t('preview.organizeMatching', { count: pendingCount })}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface PaywallModalProps {
  reason: PaywallReason;
  onClose: () => void;
  onEnableDemoPro: () => void;
}

export function PaywallModal({
  reason,
  onClose,
  onEnableDemoPro,
}: PaywallModalProps) {
  const t = useTranslations('FileSortify.demo');
  const locale = useLocale();

  return (
    <div
      className='absolute inset-0 z-20 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5'
      role='dialog'
      aria-modal='true'
      aria-label={t('paywall.title')}
    >
      <div className='bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] w-full max-w-sm overflow-hidden relative'>
        <button
          type='button'
          onClick={onClose}
          aria-label={t('preview.close')}
          className='absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer z-10'
        >
          <X className='w-4 h-4' />
        </button>

        <div
          className='px-5 pt-6 pb-5 text-white text-center'
          style={{
            background:
              'linear-gradient(135deg, #1E1B4B 0%, #312E81 55%, #0F766E 100%)',
          }}
        >
          <span className='inline-block fs-mono text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 mb-2'>
            PRO
          </span>
          <h3 className='text-base font-bold'>
            {t(`paywall.headline.${reason}`)}
          </h3>
          <p className='text-xs text-white/80 mt-1'>
            {t('paywall.oneTimeBadge')}
          </p>
        </div>

        <div className='p-5 space-y-4'>
          <ul className='space-y-2 text-xs text-[#374151]'>
            {[0, 1, 2].map((i) => (
              <li key={i} className='flex items-start gap-2'>
                <Check className='w-4 h-4 text-[#0D9488] shrink-0 mt-0.5' />
                <span>{t(`paywall.benefits.${i}`)}</span>
              </li>
            ))}
          </ul>

          <div className='space-y-2'>
            <a
              {...getTrackedAppStoreLinkProps(
                'file-sortify',
                'demo_paywall',
                locale,
                productConfig.appStoreUrl,
              )}
              target='_blank'
              rel='noopener noreferrer'
              className='w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-semibold transition-colors'
            >
              {t('paywall.ctaAppStore')}
            </a>
            <button
              type='button'
              onClick={onEnableDemoPro}
              className='w-full inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#EEF2FF] hover:bg-[#E0E7FF] text-[#4338CA] text-xs font-semibold transition-colors cursor-pointer'
            >
              {t('paywall.ctaTryDemoPro')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
