'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  FileText,
  Folder,
  FolderPlus,
  History,
  LayoutGrid,
  Pencil,
  Play,
  Plus,
  Sparkles,
  Square,
  Star,
  Undo2,
  X,
  Zap,
} from 'lucide-react';
import {
  DEMO_CATEGORY_ORDER,
  defaultDemoRules,
  demoDownloadsQueue,
  demoIncomingDownloads,
  type DemoCategoryKey,
  type DemoFile,
} from '../data/page-data';
import { productConfig } from '../data/site-config';

type AppTab = 'dashboard' | 'organize' | 'rules' | 'history';
type PaywallReason = 'manual' | 'monitoring' | 'multi_folder';

interface HistoryEntry {
  id: string;
  file: DemoFile;
  originalPath: string;
  currentPath: string;
  autoSorted?: boolean;
}

const DOWNLOADS_BASE = '/Users/alex/Downloads';
const DESKTOP_BASE = '/Users/alex/Desktop';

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
  const [liveToast, setLiveToast] = useState<{
    fileName: string;
    category: DemoCategoryKey;
  } | null>(null);

  // In-window real OrganizePreviewModal state
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewDoneCount, setPreviewDoneCount] = useState<number | null>(null);

  // In-window real PaywallModal state
  const [paywallReason, setPaywallReason] = useState<PaywallReason | null>(
    null,
  );

  // Rules view tab + demo custom extension addition
  const [rulesSubTab, setRulesSubTab] = useState<'view' | 'manage'>('view');
  const [customExtAdded, setCustomExtAdded] = useState(false);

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
      {/* Interactive hint caption */}
      <p className='text-center text-xs sm:text-sm text-[#52525B] mb-4 flex items-center justify-center gap-1.5'>
        <Sparkles className='w-3.5 h-3.5 text-[#4F46E5] shrink-0' />
        <span>{t('interactiveHint')}</span>
      </p>

      {/* Authentic 1:1 macOS File Sortify v1.1.0 Window */}
      <div className='relative bg-white rounded-2xl border border-[#D5CFC4] fs-window-shadow overflow-hidden text-left'>
        {/* macOS Unified Titlebar (matches real app screenshots) */}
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

        {/* Real App Shell: Left Sidebar + Right View Container */}
        <div className='grid grid-cols-1 md:grid-cols-12 min-h-[470px] bg-[#F8F9FA]'>
          {/* Exact Real Sidebar (Sidebar.tsx) */}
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

            {/* Real Sidebar Footer: Upgrade to Pro or Pro Unlocked pill */}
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
            {/* Real Stitch Quota Bar (shown on Dashboard & Organize when Free) */}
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

            {/* ==================== TAB: ORGANIZE (Real OrganizeView.tsx) ==================== */}
            {activeTab === 'organize' && (
              <div className='space-y-5'>
                <div className='flex flex-wrap items-start justify-between gap-3 border-b border-[#F3F4F6] pb-3.5'>
                  <div>
                    <h2 className='text-lg font-bold text-[#1A1A1A]'>
                      {t('organize.title')}
                    </h2>
                    <p className='text-xs text-[#6B7280] mt-0.5'>
                      {t('organize.desc')}
                    </p>
                  </div>
                  <button
                    type='button'
                    onClick={handleAddFolderClick}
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
                      onClick={() => setActiveTab('history')}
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

                {/* Real Path Card #1: Downloads */}
                <div className='rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-2xs space-y-3.5'>
                  <div className='flex items-center justify-between gap-2'>
                    <div className='flex items-center gap-1.5'>
                      <h3 className='text-sm font-bold text-[#1A1A1A]'>
                        {t('organize.downloadsName')}
                      </h3>
                      <Pencil
                        className='w-3.5 h-3.5 text-[#9CA3AF]'
                        aria-hidden='true'
                      />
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

                  {/* Real Gray Path Box */}
                  <div className='px-3 py-2 rounded-lg bg-[#F5F6F8] border border-[#E5E7EB] fs-mono text-xs text-[#4B5563] truncate'>
                    {DOWNLOADS_BASE}
                  </div>

                  {/* Real Stats Rows */}
                  <div className='space-y-1.5 text-xs'>
                    <div className='flex items-center justify-between'>
                      <span className='text-[#6B7280]'>
                        {t('organize.pendingFiles')}:
                      </span>
                      <span
                        className={`fs-mono font-semibold ${
                          pendingFiles.length > 0
                            ? 'text-[#D97706]'
                            : 'text-[#059669]'
                        }`}
                      >
                        {pendingFiles.length > 0
                          ? t('fileCount', { count: pendingFiles.length })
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
                      <span className='text-[#6B7280]'>
                        {t('organize.lastOrganized')}:
                      </span>
                      <span className='font-medium text-[#111827]'>
                        {organizedCount > 0
                          ? t('organize.justNow')
                          : t('organize.never')}
                      </span>
                    </div>
                  </div>

                  {/* Real Path Action Buttons Row */}
                  <div className='flex flex-wrap items-center gap-2 pt-1'>
                    <button
                      type='button'
                      onClick={handleOpenOrganizePreview}
                      className='inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-semibold transition-colors cursor-pointer min-h-[36px]'
                    >
                      <Folder className='w-3.5 h-3.5' />
                      <span>{t('organize.btnOrganize')}</span>
                    </button>

                    <button
                      type='button'
                      onClick={handleMonitoringClick}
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
                        onClick={handleSimulateIncoming}
                        className='inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#115E59] border border-[#99F6E4] text-xs font-semibold transition-colors cursor-pointer min-h-[36px]'
                      >
                        <Plus className='w-3.5 h-3.5' />
                        <span>{t('organize.btnSimulateNew')}</span>
                      </button>
                    )}

                    {organizedCount > 0 && (
                      <button
                        type='button'
                        onClick={() => setActiveTab('history')}
                        className='inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] border border-[#FECACA] text-xs font-semibold transition-colors cursor-pointer min-h-[36px]'
                      >
                        <Undo2 className='w-3.5 h-3.5' />
                        <span>{t('organize.btnOpenHistory')}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Real Path Card #2: Desktop (unlocked in Pro Demo mode!) */}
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
            )}

            {/* ==================== TAB: DASHBOARD (Real Dashboard.tsx) ==================== */}
            {activeTab === 'dashboard' && (
              <div className='space-y-5'>
                <div className='border-b border-[#F3F4F6] pb-3.5'>
                  <h2 className='text-lg font-bold text-[#1A1A1A]'>
                    {t('dashboard.title')}
                  </h2>
                  <p className='text-xs text-[#6B7280] mt-0.5'>
                    {t('dashboard.desc')}
                  </p>
                </div>

                {/* Real 2x2 Stat Cards Grid (matches 05-local-privacy-dashboard.webp) */}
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
                        {organizedCount > 0
                          ? t('organize.justNow')
                          : t('organize.never')}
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

                {/* Real Quick Actions */}
                <div>
                  <p className='text-xs font-semibold text-[#374151] mb-2.5'>
                    {t('dashboard.quickActions')}
                  </p>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                    <button
                      type='button'
                      onClick={handleOpenOrganizePreview}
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
                      onClick={handleMonitoringClick}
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
            )}

            {/* ==================== TAB: RULES (Real RulesView.tsx) ==================== */}
            {activeTab === 'rules' && (
              <div className='space-y-4'>
                <div className='flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F4F6] pb-3.5'>
                  <div>
                    <h2 className='text-lg font-bold text-[#1A1A1A]'>
                      {t('rules.title')}
                    </h2>
                    <p className='text-xs text-[#6B7280] mt-0.5'>
                      {t('rules.desc')}
                    </p>
                  </div>
                  <span className='fs-mono text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#F0FDFA] text-[#115E59] border border-[#99F6E4]'>
                    {t('rules.freeUnlockedTag')}
                  </span>
                </div>

                {/* Real Segmented Tab Bar */}
                <div className='grid grid-cols-2 p-1 rounded-xl bg-[#F3F4F6] text-xs font-medium'>
                  <button
                    type='button'
                    onClick={() => setRulesSubTab('view')}
                    className={`py-2 rounded-lg transition-all cursor-pointer ${
                      rulesSubTab === 'view'
                        ? 'bg-white text-[#111827] shadow-2xs font-semibold'
                        : 'text-[#6B7280] hover:text-[#111827]'
                    }`}
                  >
                    {t('rules.viewRules')}
                  </button>
                  <button
                    type='button'
                    onClick={() => setRulesSubTab('manage')}
                    className={`py-2 rounded-lg transition-all cursor-pointer ${
                      rulesSubTab === 'manage'
                        ? 'bg-white text-[#111827] shadow-2xs font-semibold'
                        : 'text-[#6B7280] hover:text-[#111827]'
                    }`}
                  >
                    + {t('rules.manageRules')}
                  </button>
                </div>

                {rulesSubTab === 'view' ? (
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                    {defaultDemoRules.map((rule) => {
                      const exts =
                        rule.id === 'designCode' && customExtAdded
                          ? [...rule.extensions, '.framer']
                          : rule.extensions;
                      return (
                        <div
                          key={rule.id}
                          className='rounded-xl border border-[#E5E7EB] bg-white p-3.5'
                        >
                          <p className='text-xs font-bold text-[#111827] mb-1'>
                            {t(`categories.${rule.id}`)}
                          </p>
                          <p className='fs-mono text-[11px] text-[#6B7280] leading-relaxed'>
                            {exts.join(', ')}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className='rounded-xl border border-[#E5E7EB] bg-[#FAFAFB] p-4 space-y-3'>
                    <p className='text-xs font-semibold text-[#111827]'>
                      {t('rules.tryCustomTitle')}
                    </p>
                    <p className='text-xs text-[#6B7280]'>
                      {t('rules.tryCustomDesc')}
                    </p>
                    <button
                      type='button'
                      onClick={() => setCustomExtAdded((v) => !v)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        customExtAdded
                          ? 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]'
                          : 'bg-[#007AFF] hover:bg-[#0066D6] text-white'
                      }`}
                    >
                      {customExtAdded ? (
                        <>
                          <Check className='w-3.5 h-3.5' />
                          <span>{t('rules.addedExtFeedback')}</span>
                        </>
                      ) : (
                        <>
                          <Plus className='w-3.5 h-3.5' />
                          <span>{t('rules.addExtBtn')}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB: HISTORY (Real HistoryView.tsx) ==================== */}
            {activeTab === 'history' && (
              <div className='space-y-4'>
                <div className='flex flex-wrap items-center justify-between gap-3 border-b border-[#F3F4F6] pb-3.5'>
                  <div className='flex items-center gap-3'>
                    <div
                      className='w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 shadow-xs'
                      style={{
                        background:
                          'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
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
                      onClick={handleUndoAll}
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
                    <p className='text-xs text-[#6B7280]'>
                      {t('history.emptyDesc')}
                    </p>
                    <button
                      type='button'
                      onClick={() => {
                        setActiveTab('organize');
                        handleOpenOrganizePreview();
                      }}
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
                                  setExpandedHistoryId(
                                    isExpanded ? null : entry.id,
                                  )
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
                                onClick={() => handleUndoSingle(entry.id)}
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
            )}
          </div>
        </div>

        {/* ==================== REAL IN-WINDOW ORGANIZE PREVIEW MODAL ==================== */}
        {previewOpen && (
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
                  onClick={() => setPreviewOpen(false)}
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
                    <p className='text-xs text-[#6B7280]'>
                      {t('preview.doneHint')}
                    </p>
                    <div className='flex flex-wrap items-center justify-center gap-2 pt-2'>
                      <button
                        type='button'
                        onClick={() => {
                          setPreviewOpen(false);
                          setActiveTab('history');
                        }}
                        className='inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold cursor-pointer'
                      >
                        <Undo2 className='w-3.5 h-3.5' />
                        <span>{t('preview.viewHistoryUndo')}</span>
                      </button>
                      <button
                        type='button'
                        onClick={() => setPreviewOpen(false)}
                        className='px-4 py-2 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-semibold cursor-pointer'
                      >
                        {t('preview.close')}
                      </button>
                    </div>
                  </div>
                ) : pendingFiles.length === 0 ? (
                  <div className='py-6 text-center space-y-2'>
                    <p className='text-sm font-bold text-[#111827]'>
                      {t('preview.cleanTitle')}
                    </p>
                    <p className='text-xs text-[#6B7280]'>
                      {t('preview.cleanDesc')}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Real Modal Quota Box */}
                    {!demoProMode && (
                      <div className='rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-3 space-y-1.5'>
                        <div className='flex items-center justify-between text-[11px]'>
                          <span className='text-[#4B5563]'>
                            {t('preview.usedSummary', {
                              used: organizedCount,
                            })}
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
                              background:
                                'linear-gradient(90deg, #007AFF, #5856D6)',
                            }}
                          />
                        </div>
                      </div>
                    )}

                    <p className='text-xs font-semibold text-[#111827]'>
                      {t('preview.matchedSummary', {
                        count: pendingFiles.length,
                      })}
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
                    onClick={() => setPreviewOpen(false)}
                    className='px-3.5 py-2 rounded-lg bg-white hover:bg-[#F3F4F6] text-[#374151] border border-[#D1D5DB] text-xs font-medium cursor-pointer'
                  >
                    {t('preview.cancel')}
                  </button>
                  {pendingFiles.length > 0 && (
                    <button
                      type='button'
                      onClick={handleConfirmOrganize}
                      className='px-4 py-2 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] text-white text-xs font-semibold cursor-pointer'
                    >
                      {t('preview.organizeMatching', {
                        count: pendingFiles.length,
                      })}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== REAL IN-WINDOW PAYWALL MODAL PREVIEW ==================== */}
        {paywallReason && (
          <div
            className='absolute inset-0 z-20 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5'
            role='dialog'
            aria-modal='true'
            aria-label={t('paywall.title')}
          >
            <div className='bg-white rounded-2xl shadow-2xl border border-[#E5E7EB] w-full max-w-sm overflow-hidden relative'>
              <button
                type='button'
                onClick={() => setPaywallReason(null)}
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
                  {t(`paywall.headline.${paywallReason}`)}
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
                    href={`${productConfig.appStoreUrl}?src=demo_paywall`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-semibold transition-colors'
                  >
                    {t('paywall.ctaAppStore')}
                  </a>
                  <button
                    type='button'
                    onClick={handleEnableDemoPro}
                    className='w-full inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#EEF2FF] hover:bg-[#E0E7FF] text-[#4338CA] text-xs font-semibold transition-colors cursor-pointer'
                  >
                    {t('paywall.ctaTryDemoPro')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
