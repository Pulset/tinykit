'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import {
  CheckCircle2,
  Folder,
  History,
  LayoutGrid,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import {
  DEMO_CATEGORY_ORDER,
  demoDownloadsQueue,
  demoIncomingDownloads,
  type DemoCategoryKey,
  type DemoFile,
} from '../data/page-data';
import DashboardTab from './demo/DashboardTab';
import { OrganizePreviewModal, PaywallModal } from './demo/DemoModals';
import HistoryTab from './demo/HistoryTab';
import OrganizeTab from './demo/OrganizeTab';
import RulesTab from './demo/RulesTab';
import {
  DOWNLOADS_BASE,
  type AppTab,
  type HistoryEntry,
  type LiveToast,
  type PaywallReason,
} from './demo/types';

export default function OrganizerDemo() {
  const t = useTranslations('FileSortify.demo');

  const [activeTab, setActiveTab] = useState<AppTab>('organize');
  const [demoProMode, setDemoProMode] = useState(false);
  const [monitoringOn, setMonitoringOn] = useState(false);

  const [pendingFiles, setPendingFiles] =
    useState<DemoFile[]>(demoDownloadsQueue);
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>([]);
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(
    null,
  );
  const [incomingCursor, setIncomingCursor] = useState(0);
  const [liveToast, setLiveToast] = useState<LiveToast | null>(null);

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewDoneCount, setPreviewDoneCount] = useState<number | null>(null);
  const [paywallReason, setPaywallReason] = useState<PaywallReason | null>(
    null,
  );

  const organizedCount = historyEntries.length;
  const remainingQuota = Math.max(0, 20 - organizedCount);
  const quotaPct = Math.round((remainingQuota / 20) * 100);

  const groupedPending = useMemo(() => {
    const map = new Map<DemoCategoryKey, DemoFile[]>();
    for (const key of DEMO_CATEGORY_ORDER) {
      map.set(key, []);
    }
    for (const f of pendingFiles) {
      const list = map.get(f.category) ?? [];
      list.push(f);
      map.set(f.category, list);
    }
    return DEMO_CATEGORY_ORDER.map((key) => ({
      category: key,
      items: map.get(key) ?? [],
    })).filter((g) => g.items.length > 0);
  }, [pendingFiles]);

  const handleOpenOrganizePreview = () => {
    setPreviewDoneCount(null);
    setPreviewOpen(true);
  };

  const handleConfirmOrganize = () => {
    if (pendingFiles.length === 0) return;
    const movedEntries: HistoryEntry[] = pendingFiles.map((file) => ({
      id: `hist-${file.id}-${Date.now()}`,
      file,
      originalPath: `${DOWNLOADS_BASE}/${file.name}`,
      currentPath: `${DOWNLOADS_BASE}/${file.folderNameEn}/${file.name}`,
    }));
    setHistoryEntries((prev) => [...movedEntries, ...prev]);
    setExpandedHistoryId(movedEntries[0]?.id ?? null);
    setPendingFiles([]);
    setPreviewDoneCount(movedEntries.length);
  };

  const handleUndoSingle = (entryId: string) => {
    const target = historyEntries.find((e) => e.id === entryId);
    if (!target) return;
    setHistoryEntries((prev) => prev.filter((e) => e.id !== entryId));
    setPendingFiles((prev) => [target.file, ...prev]);
  };

  const handleUndoAll = () => {
    if (historyEntries.length === 0) return;
    setPendingFiles(demoDownloadsQueue);
    setHistoryEntries([]);
    setExpandedHistoryId(null);
    setLiveToast(null);
  };

  const handleMonitoringClick = () => {
    if (!demoProMode && !monitoringOn) {
      setPaywallReason('monitoring');
      return;
    }
    setMonitoringOn((prev) => !prev);
    setLiveToast(null);
  };

  const handleAddFolderClick = () => {
    if (!demoProMode) {
      setPaywallReason('multi_folder');
    }
  };

  const handleEnableDemoPro = () => {
    const reason = paywallReason;
    setDemoProMode(true);
    setPaywallReason(null);
    if (reason === 'monitoring') {
      setMonitoringOn(true);
    }
  };

  const handleSimulateIncoming = () => {
    const template =
      demoIncomingDownloads[incomingCursor % demoIncomingDownloads.length];
    const uniqueFile: DemoFile = {
      ...template,
      id: `${template.id}-${incomingCursor}`,
    };
    setIncomingCursor((c) => c + 1);
    const entry: HistoryEntry = {
      id: `hist-${uniqueFile.id}`,
      file: uniqueFile,
      originalPath: `${DOWNLOADS_BASE}/${uniqueFile.name}`,
      currentPath: `${DOWNLOADS_BASE}/${uniqueFile.folderNameEn}/${uniqueFile.name}`,
      autoSorted: true,
    };
    setHistoryEntries((prev) => [entry, ...prev]);
    setExpandedHistoryId(entry.id);
    setLiveToast({ fileName: uniqueFile.name, category: uniqueFile.category });
  };

  const sidebarItems: {
    id: AppTab;
    label: string;
    icon: typeof LayoutGrid;
    badge?: number;
  }[] = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: LayoutGrid },
    { id: 'organize', label: t('nav.organize'), icon: Folder },
    { id: 'rules', label: t('nav.rules'), icon: CheckCircle2 },
    {
      id: 'history',
      label: t('nav.history'),
      icon: History,
      badge: historyEntries.length > 0 ? historyEntries.length : undefined,
    },
  ];

  return (
    <div id='workspace' className='scroll-mt-24'>
      <p className='text-center text-xs sm:text-sm text-[#52525B] mb-4 flex items-center justify-center gap-1.5'>
        <Sparkles className='w-3.5 h-3.5 text-[#4F46E5] shrink-0' />
        <span>{t('interactiveHint')}</span>
      </p>

      <div className='relative bg-white rounded-2xl border border-[#D5CFC4] fs-window-shadow overflow-hidden text-left'>
        {/* macOS Unified Titlebar */}
        <div className='bg-[#F5F5F7] border-b border-[#E5E7EB] px-4 py-2.5 flex items-center justify-between gap-2'>
          <div className='flex items-center gap-1.5' aria-hidden='true'>
            <span className='w-3 h-3 rounded-full bg-[#FF5F57] border border-black/10' />
            <span className='w-3 h-3 rounded-full bg-[#FEBC2E] border border-black/10' />
            <span className='w-3 h-3 rounded-full bg-[#28C840] border border-black/10' />
          </div>

          <span className='text-xs font-semibold text-[#374151]'>
            File Sortify
          </span>

          <div className='flex items-center gap-2'>
            {monitoringOn && (
              <span className='inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#18181B] text-white'>
                <span className='w-1.5 h-1.5 rounded-full bg-[#22C55E] fs-pulse' />
                <span className='hidden sm:inline'>{t('monitoringLive')}</span>
              </span>
            )}
            <span className='fs-mono text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white border border-[#E5E7EB] text-[#6B7280]'>
              v1.1.0
            </span>
          </div>
        </div>

        {/* App Shell: Left Sidebar + Right View Container */}
        <div className='grid grid-cols-1 md:grid-cols-12 min-h-[470px] bg-[#F8F9FA]'>
          <aside className='md:col-span-3 bg-[#F8F9FA] border-b md:border-b-0 md:border-r border-[#E5E7EB] p-3 flex flex-col justify-between gap-3'>
            <nav
              aria-label='App demo views'
              className='grid grid-cols-2 sm:grid-cols-4 md:grid-cols-1 gap-1'
            >
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type='button'
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer min-h-[40px] ${
                      isActive
                        ? 'bg-[#007AFF] text-white shadow-xs'
                        : 'text-[#4B5563] hover:bg-[#ECEEF2] hover:text-[#111827]'
                    }`}
                  >
                    <span className='flex items-center gap-2.5 min-w-0'>
                      <Icon className='w-4 h-4 shrink-0' />
                      <span className='truncate'>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`fs-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/25 text-white'
                            : 'bg-[#E5E7EB] text-[#374151]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className='pt-2 border-t border-[#E5E7EB]/80'>
              {demoProMode ? (
                <div className='flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#EEF2FF] border border-[#C7D2FE] text-xs font-semibold text-[#4338CA]'>
                  <span className='flex items-center gap-1.5'>
                    <Star className='w-3.5 h-3.5 fill-current' />
                    <span>{t('proUnlockedDemo')}</span>
                  </span>
                  <button
                    type='button'
                    onClick={() => {
                      setDemoProMode(false);
                      setMonitoringOn(false);
                    }}
                    className='text-[10px] underline hover:text-[#1E1B4B] cursor-pointer'
                  >
                    {t('switchFree')}
                  </button>
                </div>
              ) : (
                <button
                  type='button'
                  onClick={() => setPaywallReason('manual')}
                  className='w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-white shadow-xs transition-all hover:brightness-105 cursor-pointer'
                  style={{
                    background:
                      'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
                  }}
                >
                  <Star className='w-3.5 h-3.5 fill-current' />
                  <span>{t('upgradeToPro')}</span>
                </button>
              )}
            </div>
          </aside>

          {/* Main App Content Pane */}
          <div className='md:col-span-9 bg-white p-5 sm:p-6 overflow-y-auto'>
            {!demoProMode &&
              (activeTab === 'dashboard' || activeTab === 'organize') && (
                <div className='flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 mb-5 rounded-xl bg-white border border-[#C3C6D7] shadow-2xs'>
                  <div className='flex items-center gap-2.5 min-w-0'>
                    <span className='w-7 h-7 rounded-lg bg-[#F3F3FE] text-[#004AC6] flex items-center justify-center shrink-0'>
                      <Zap className='w-3.5 h-3.5 fill-current' />
                    </span>
                    <div className='flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs'>
                      <span className='text-[#191B23]'>
                        {t('quotaLabel')}{' '}
                        <strong className='fs-mono font-semibold text-[#004AC6]'>
                          {remainingQuota} / 20
                        </strong>
                      </span>
                      <span
                        className='w-14 h-1.5 rounded-full bg-[#EDEDF9] overflow-hidden inline-block'
                        aria-hidden='true'
                      >
                        <span
                          className='block h-full rounded-full transition-all duration-300'
                          style={{
                            width: `${quotaPct}%`,
                            background:
                              'linear-gradient(90deg, #007AFF, #5856D6)',
                          }}
                        />
                      </span>
                      <span className='text-[11px] text-[#434655] hidden sm:inline'>
                        {t('quotaResetShort')}
                      </span>
                    </div>
                  </div>
                  <button
                    type='button'
                    onClick={() => setPaywallReason('manual')}
                    className='px-2.5 h-7 rounded-md text-[11px] font-medium text-white cursor-pointer hover:brightness-105 transition-all'
                    style={{
                      background:
                        'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
                    }}
                  >
                    {t('upgradeToPro')}
                  </button>
                </div>
              )}

            {activeTab === 'organize' && (
              <OrganizeTab
                demoProMode={demoProMode}
                monitoringOn={monitoringOn}
                pendingCount={pendingFiles.length}
                organizedCount={organizedCount}
                liveToast={liveToast}
                onAddFolder={handleAddFolderClick}
                onOpenPreview={handleOpenOrganizePreview}
                onToggleMonitoring={handleMonitoringClick}
                onSimulateIncoming={handleSimulateIncoming}
                onOpenHistory={() => setActiveTab('history')}
              />
            )}

            {activeTab === 'dashboard' && (
              <DashboardTab
                demoProMode={demoProMode}
                monitoringOn={monitoringOn}
                organizedCount={organizedCount}
                onOpenPreview={handleOpenOrganizePreview}
                onToggleMonitoring={handleMonitoringClick}
              />
            )}

            {activeTab === 'rules' && <RulesTab />}

            {activeTab === 'history' && (
              <HistoryTab
                historyEntries={historyEntries}
                expandedHistoryId={expandedHistoryId}
                onToggleExpand={setExpandedHistoryId}
                onUndoSingle={handleUndoSingle}
                onUndoAll={handleUndoAll}
                onStartOrganizeFromEmpty={() => {
                  setActiveTab('organize');
                  handleOpenOrganizePreview();
                }}
              />
            )}
          </div>
        </div>

        {previewOpen && (
          <OrganizePreviewModal
            previewDoneCount={previewDoneCount}
            pendingCount={pendingFiles.length}
            demoProMode={demoProMode}
            organizedCount={organizedCount}
            remainingQuota={remainingQuota}
            quotaPct={quotaPct}
            groupedPending={groupedPending}
            onClose={() => setPreviewOpen(false)}
            onViewHistory={() => {
              setPreviewOpen(false);
              setActiveTab('history');
            }}
            onConfirm={handleConfirmOrganize}
          />
        )}

        {paywallReason && (
          <PaywallModal
            reason={paywallReason}
            onClose={() => setPaywallReason(null)}
            onEnableDemoPro={handleEnableDemoPro}
          />
        )}
      </div>
    </div>
  );
}
