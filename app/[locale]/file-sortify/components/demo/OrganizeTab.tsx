'use client';

import { useTranslations } from 'next-intl';
import {
  Folder,
  FolderPlus,
  Pencil,
  Play,
  Plus,
  Square,
  Undo2,
} from 'lucide-react';
import { DESKTOP_BASE, DOWNLOADS_BASE, type LiveToast } from './types';

interface OrganizeTabProps {
  demoProMode: boolean;
  monitoringOn: boolean;
  pendingCount: number;
  organizedCount: number;
  liveToast: LiveToast | null;
  onAddFolder: () => void;
  onOpenPreview: () => void;
  onToggleMonitoring: () => void;
  onSimulateIncoming: () => void;
  onOpenHistory: () => void;
}

export default function OrganizeTab({
  demoProMode,
  monitoringOn,
  pendingCount,
  organizedCount,
  liveToast,
  onAddFolder,
  onOpenPreview,
  onToggleMonitoring,
  onSimulateIncoming,
  onOpenHistory,
}: OrganizeTabProps) {
  const t = useTranslations('FileSortify.demo');

  return (
    <div className='space-y-5'>
      <div className='flex flex-wrap items-start justify-between gap-3 border-b border-[#F3F4F6] pb-3.5'>
        <div>
          <h2 className='text-lg font-bold text-[#1A1A1A]'>
            {t('organize.title')}
          </h2>
          <p className='text-xs text-[#6B7280] mt-0.5'>{t('organize.desc')}</p>
        </div>
        <button
          type='button'
          onClick={onAddFolder}
          className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-medium transition-colors cursor-pointer'
        >
          <FolderPlus className='w-3.5 h-3.5' />
          <span>{t('organize.addFolder')}</span>
          {!demoProMode && (
            <span className='fs-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-white/25 text-white'>
              PRO
            </span>
          )}
        </button>
      </div>

      {/* Live auto-sort notification toast when Pro monitoring simulates a file */}
      {liveToast && (
        <div className='flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46]'>
          <span className='font-medium'>
            {t('autoSortedToast', {
              file: liveToast.fileName,
              folder: t(`categories.${liveToast.category}`),
            })}
          </span>
          <button
            type='button'
            onClick={onOpenHistory}
            className='font-semibold underline hover:text-[#047857] shrink-0 cursor-pointer'
          >
            {t('viewInHistory')}
          </button>
        </div>
      )}

      <p className='text-xs font-semibold text-[#374151]'>
        {t('organize.configuredPaths', {
          count: demoProMode ? 2 : 1,
        })}
      </p>

      {/* Path Card #1: Downloads */}
      <div className='rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-2xs space-y-3.5'>
        <div className='flex items-center justify-between gap-2'>
          <div className='flex items-center gap-1.5'>
            <h3 className='text-sm font-bold text-[#1A1A1A]'>
              {t('organize.downloadsName')}
            </h3>
            <Pencil className='w-3.5 h-3.5 text-[#9CA3AF]' aria-hidden='true' />
          </div>
          <span
            className={`fs-mono text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
              monitoringOn
                ? 'bg-[#DCFCE7] text-[#15803D]'
                : 'bg-[#F3F4F6] text-[#6B7280]'
            }`}
          >
            {monitoringOn
              ? t('organize.statusMonitoring')
              : t('organize.statusStopped')}
          </span>
        </div>

        <div className='px-3 py-2 rounded-lg bg-[#F5F6F8] border border-[#E5E7EB] fs-mono text-xs text-[#4B5563] truncate'>
          {DOWNLOADS_BASE}
        </div>

        <div className='space-y-1.5 text-xs'>
          <div className='flex items-center justify-between'>
            <span className='text-[#6B7280]'>{t('organize.pendingFiles')}:</span>
            <span
              className={`fs-mono font-semibold ${
                pendingCount > 0 ? 'text-[#D97706]' : 'text-[#059669]'
              }`}
            >
              {pendingCount > 0
                ? t('fileCount', { count: pendingCount })
                : t('organize.cleanStateShort')}
            </span>
          </div>
          <div className='flex items-center justify-between'>
            <span className='text-[#6B7280]'>
              {t('organize.filesOrganized')}:
            </span>
            <span className='fs-mono font-semibold text-[#111827]'>
              {organizedCount}
            </span>
          </div>
          <div className='flex items-center justify-between'>
            <span className='text-[#6B7280]'>{t('organize.lastOrganized')}:</span>
            <span className='font-medium text-[#111827]'>
              {organizedCount > 0 ? t('organize.justNow') : t('organize.never')}
            </span>
          </div>
        </div>

        <div className='flex flex-wrap items-center gap-2 pt-1'>
          <button
            type='button'
            onClick={onOpenPreview}
            className='inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-semibold transition-colors cursor-pointer min-h-[36px]'
          >
            <Folder className='w-3.5 h-3.5' />
            <span>{t('organize.btnOrganize')}</span>
          </button>

          <button
            type='button'
            onClick={onToggleMonitoring}
            className='inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#F3F4F6] text-[#374151] border border-[#D1D5DB] text-xs font-medium transition-colors cursor-pointer min-h-[36px]'
          >
            {monitoringOn ? (
              <Square className='w-3 h-3 fill-current' />
            ) : (
              <Play className='w-3 h-3 fill-current' />
            )}
            <span>
              {monitoringOn
                ? t('organize.btnStopMonitoring')
                : t('organize.btnStartMonitoring')}
            </span>
            {!demoProMode && !monitoringOn && (
              <span className='fs-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#EEF2FF] text-[#4F46E5]'>
                PRO
              </span>
            )}
          </button>

          {monitoringOn && (
            <button
              type='button'
              onClick={onSimulateIncoming}
              className='inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#115E59] border border-[#99F6E4] text-xs font-semibold transition-colors cursor-pointer min-h-[36px]'
            >
              <Plus className='w-3.5 h-3.5' />
              <span>{t('organize.btnSimulateNew')}</span>
            </button>
          )}

          {organizedCount > 0 && (
            <button
              type='button'
              onClick={onOpenHistory}
              className='inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] border border-[#FECACA] text-xs font-semibold transition-colors cursor-pointer min-h-[36px]'
            >
              <Undo2 className='w-3.5 h-3.5' />
              <span>{t('organize.btnOpenHistory')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Path Card #2: Desktop (unlocked in Pro Demo mode) */}
      {demoProMode && (
        <div className='rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-2xs space-y-2.5'>
          <div className='flex items-center justify-between gap-2'>
            <h3 className='text-sm font-bold text-[#1A1A1A]'>
              {t('organize.desktopName')}
            </h3>
            <span className='fs-mono text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D]'>
              {t('organize.statusMonitoring')}
            </span>
          </div>
          <div className='px-3 py-2 rounded-lg bg-[#F5F6F8] border border-[#E5E7EB] fs-mono text-xs text-[#4B5563] truncate'>
            {DESKTOP_BASE}
          </div>
        </div>
      )}
    </div>
  );
}
