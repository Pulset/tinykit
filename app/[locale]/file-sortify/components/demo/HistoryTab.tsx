'use client';

import { useTranslations } from 'next-intl';
import {
  ChevronDown,
  ChevronUp,
  FileText,
  Folder,
  History,
  Undo2,
} from 'lucide-react';
import type { HistoryEntry } from './types';

interface HistoryTabProps {
  historyEntries: HistoryEntry[];
  expandedHistoryId: string | null;
  onToggleExpand: (id: string | null) => void;
  onUndoSingle: (id: string) => void;
  onUndoAll: () => void;
  onStartOrganizeFromEmpty: () => void;
}

export default function HistoryTab({
  historyEntries,
  expandedHistoryId,
  onToggleExpand,
  onUndoSingle,
  onUndoAll,
  onStartOrganizeFromEmpty,
}: HistoryTabProps) {
  const t = useTranslations('FileSortify.demo');

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3 border-b border-[#F3F4F6] pb-3.5'>
        <div className='flex items-center gap-3'>
          <div
            className='w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 shadow-xs'
            style={{
              background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
            }}
          >
            <History className='w-5 h-5' />
          </div>
          <div>
            <h2 className='text-base font-bold text-[#1A1A1A]'>
              {t('history.title')}{' '}
              <span className='text-xs font-medium text-[#6B7280]'>
                ({historyEntries.length})
              </span>
            </h2>
            <p className='text-[11px] text-[#9CA3AF] italic'>
              {t('history.limitNote')}
            </p>
          </div>
        </div>

        {historyEntries.length > 0 && (
          <button
            type='button'
            onClick={onUndoAll}
            className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#FEF2F2] text-[#374151] hover:text-[#DC2626] border border-[#E5E7EB] hover:border-[#FECACA] text-xs font-medium transition-colors cursor-pointer'
          >
            <Undo2 className='w-3.5 h-3.5' />
            <span>{t('history.undoAll')}</span>
          </button>
        )}
      </div>

      {historyEntries.length === 0 ? (
        <div className='py-10 text-center space-y-3'>
          <p className='text-sm font-semibold text-[#374151]'>
            {t('history.emptyTitle')}
          </p>
          <p className='text-xs text-[#6B7280]'>{t('history.emptyDesc')}</p>
          <button
            type='button'
            onClick={onStartOrganizeFromEmpty}
            className='inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-semibold cursor-pointer'
          >
            <Folder className='w-3.5 h-3.5' />
            <span>{t('history.emptyCta')}</span>
          </button>
        </div>
      ) : (
        <div className='space-y-2.5 max-h-[320px] overflow-y-auto pr-1'>
          {historyEntries.map((entry) => {
            const isExpanded = expandedHistoryId === entry.id;
            return (
              <div
                key={entry.id}
                className='rounded-xl border border-[#E5E7EB] bg-white p-3 space-y-2.5'
              >
                <div className='flex items-center justify-between gap-2'>
                  <div className='flex items-center gap-2.5 min-w-0'>
                    <span className='w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0'>
                      <FileText className='w-4 h-4' />
                    </span>
                    <div className='min-w-0'>
                      <p className='text-xs font-semibold text-[#111827] truncate'>
                        {entry.file.name}
                      </p>
                      <div className='flex items-center gap-2 mt-0.5'>
                        <span className='fs-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#DBEAFE] text-[#1D4ED8]'>
                          {t(`categories.${entry.file.category}`)}
                        </span>
                        <span className='text-[10px] text-[#6B7280]'>
                          {t('organize.justNow')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className='flex items-center gap-1.5 shrink-0'>
                    <button
                      type='button'
                      onClick={() =>
                        onToggleExpand(isExpanded ? null : entry.id)
                      }
                      aria-label={t('history.togglePaths')}
                      className='w-7 h-7 rounded-md border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F4F6] flex items-center justify-center cursor-pointer'
                    >
                      {isExpanded ? (
                        <ChevronUp className='w-3.5 h-3.5' />
                      ) : (
                        <ChevronDown className='w-3.5 h-3.5' />
                      )}
                    </button>
                    <button
                      type='button'
                      onClick={() => onUndoSingle(entry.id)}
                      className='inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FEE2E2] hover:bg-[#FECACA] text-[#DC2626] text-[11px] font-semibold transition-colors cursor-pointer'
                    >
                      <Undo2 className='w-3 h-3' />
                      <span>{t('history.undo')}</span>
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className='pt-2 border-t border-[#F3F4F6] space-y-2'>
                    <div>
                      <p className='fs-mono text-[9px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1'>
                        {t('history.originalPath')}
                      </p>
                      <p className='fs-mono text-[11px] text-[#374151] px-2.5 py-1.5 rounded-md bg-[#F9FAFB] border border-[#E5E7EB] truncate'>
                        {entry.originalPath}
                      </p>
                    </div>
                    <div>
                      <p className='fs-mono text-[9px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1'>
                        {t('history.currentLocation')}
                      </p>
                      <p className='fs-mono text-[11px] text-[#374151] px-2.5 py-1.5 rounded-md bg-[#F9FAFB] border border-[#E5E7EB] truncate'>
                        {entry.currentPath}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
