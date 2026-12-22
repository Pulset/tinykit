'use client';

import { useTranslations } from 'next-intl';
import { Clock, Eye, Folder, FolderPlus } from 'lucide-react';

interface DashboardTabProps {
  demoProMode: boolean;
  monitoringOn: boolean;
  organizedCount: number;
  onOpenPreview: () => void;
  onToggleMonitoring: () => void;
}

export default function DashboardTab({
  demoProMode,
  monitoringOn,
  organizedCount,
  onOpenPreview,
  onToggleMonitoring,
}: DashboardTabProps) {
  const t = useTranslations('FileSortify.demo');

  return (
    <div className='space-y-5'>
      <div className='border-b border-[#F3F4F6] pb-3.5'>
        <h2 className='text-lg font-bold text-[#1A1A1A]'>
          {t('dashboard.title')}
        </h2>
        <p className='text-xs text-[#6B7280] mt-0.5'>{t('dashboard.desc')}</p>
      </div>

      {/* 2x2 Stat Cards Grid */}
      <div className='grid grid-cols-2 gap-3'>
        <div className='rounded-xl border border-[#E5E7EB] bg-white p-3.5 flex items-center gap-3'>
          <div className='w-10 h-10 rounded-xl bg-[#007AFF] text-white flex items-center justify-center shrink-0'>
            <Folder className='w-5 h-5' />
          </div>
          <div className='min-w-0'>
            <p className='fs-mono text-lg font-bold text-[#111827] leading-tight'>
              {organizedCount}
            </p>
            <p className='text-[11px] text-[#6B7280] truncate'>
              {t('organize.filesOrganized')}
            </p>
          </div>
        </div>

        <div className='rounded-xl border border-[#E5E7EB] bg-white p-3.5 flex items-center gap-3'>
          <div className='w-10 h-10 rounded-xl bg-[#22C55E] text-white flex items-center justify-center shrink-0'>
            <Clock className='w-5 h-5' />
          </div>
          <div className='min-w-0'>
            <p className='text-sm font-bold text-[#111827] leading-tight truncate'>
              {organizedCount > 0 ? t('organize.justNow') : t('organize.never')}
            </p>
            <p className='text-[11px] text-[#6B7280] truncate'>
              {t('organize.lastOrganized')}
            </p>
          </div>
        </div>

        <div className='rounded-xl border border-[#E5E7EB] bg-white p-3.5 flex items-center gap-3'>
          <div className='w-10 h-10 rounded-xl bg-[#F59E0B] text-white flex items-center justify-center shrink-0'>
            <Eye className='w-5 h-5' />
          </div>
          <div className='min-w-0'>
            <p className='text-sm font-bold text-[#111827] leading-tight truncate'>
              {monitoringOn
                ? t('organize.statusMonitoring')
                : t('organize.statusStopped')}
            </p>
            <p className='text-[11px] text-[#6B7280] truncate'>
              {t('dashboard.monitoringStatus')}
            </p>
          </div>
        </div>

        <div className='rounded-xl border border-[#E5E7EB] bg-white p-3.5 flex items-center gap-3'>
          <div className='w-10 h-10 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0'>
            <FolderPlus className='w-5 h-5' />
          </div>
          <div className='min-w-0'>
            <p className='fs-mono text-lg font-bold text-[#111827] leading-tight'>
              {demoProMode ? 2 : 1}
            </p>
            <p className='text-[11px] text-[#6B7280] truncate'>
              {t('dashboard.folderPath')}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <p className='text-xs font-semibold text-[#374151] mb-2.5'>
          {t('dashboard.quickActions')}
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
          <button
            type='button'
            onClick={onOpenPreview}
            className='flex items-center gap-3 p-3.5 rounded-xl border border-[#E5E7EB] hover:border-[#007AFF] hover:bg-[#F8FAFF] transition-colors text-left cursor-pointer'
          >
            <span className='w-9 h-9 rounded-lg bg-[#F3F4F6] text-[#374151] flex items-center justify-center shrink-0'>
              <Folder className='w-4 h-4' />
            </span>
            <div className='min-w-0'>
              <p className='text-xs font-semibold text-[#111827]'>
                {t('organize.btnOrganize')}
              </p>
              <p className='text-[11px] text-[#6B7280] truncate'>
                {t('dashboard.organizeDesc')}
              </p>
            </div>
          </button>

          <button
            type='button'
            onClick={onToggleMonitoring}
            className='flex items-center gap-3 p-3.5 rounded-xl border border-[#E5E7EB] hover:border-[#4F46E5] hover:bg-[#F8FAFF] transition-colors text-left cursor-pointer'
          >
            <span className='w-9 h-9 rounded-lg bg-[#F3F4F6] text-[#374151] flex items-center justify-center shrink-0'>
              <Eye className='w-4 h-4' />
            </span>
            <div className='min-w-0'>
              <p className='text-xs font-semibold text-[#111827] flex items-center gap-1.5'>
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
              </p>
              <p className='text-[11px] text-[#6B7280] truncate'>
                {t('dashboard.monitorDesc')}
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
