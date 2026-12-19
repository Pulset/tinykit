'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import {
  Archive,
  CheckCircle2,
  Code2,
  Eye,
  FileText,
  Film,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  Plus,
  Radio,
  Sparkles,
  Undo2,
  Wand2,
} from 'lucide-react';
import {
  DEMO_CATEGORY_ORDER,
  demoFolderFiles,
  demoIncomingDownloads,
  type DemoCategoryKey,
  type DemoFile,
  type DemoFolderId,
} from '../data/page-data';

type StageMode = 'messy' | 'preview' | 'organized';

const CATEGORY_META: Record<
  DemoCategoryKey,
  {
    icon: typeof FileText;
    chipBg: string;
    chipText: string;
    folderBg: string;
    folderIcon: string;
  }
> = {
  documents: {
    icon: FileText,
    chipBg: 'bg-[#EFF6FF]',
    chipText: 'text-[#1D4ED8]',
    folderBg: 'bg-[#EFF6FF] border-[#BFDBFE]',
    folderIcon: 'text-[#0066D6]',
  },
  images: {
    icon: ImageIcon,
    chipBg: 'bg-[#ECFDF5]',
    chipText: 'text-[#047857]',
    folderBg: 'bg-[#ECFDF5] border-[#A7F3D0]',
    folderIcon: 'text-[#059669]',
  },
  archives: {
    icon: Archive,
    chipBg: 'bg-[#FFFBEB]',
    chipText: 'text-[#B45309]',
    folderBg: 'bg-[#FFFBEB] border-[#FDE68A]',
    folderIcon: 'text-[#D97706]',
  },
  media: {
    icon: Film,
    chipBg: 'bg-[#FDF2F8]',
    chipText: 'text-[#BE185D]',
    folderBg: 'bg-[#FDF2F8] border-[#FBCFE8]',
    folderIcon: 'text-[#DB2777]',
  },
  designCode: {
    icon: Code2,
    chipBg: 'bg-[#EEF2FF]',
    chipText: 'text-[#4338CA]',
    folderBg: 'bg-[#EEF2FF] border-[#C7D2FE]',
    folderIcon: 'text-[#4F46E5]',
  },
};

export default function OrganizerDemo() {
  const t = useTranslations('FileSortify.demo');

  const [activeFolder, setActiveFolder] = useState<DemoFolderId>('downloads');
  const [stageByFolder, setStageByFolder] = useState<
    Record<DemoFolderId, StageMode>
  >({
    downloads: 'messy',
    desktop: 'messy',
  });
  const [filesByFolder, setFilesByFolder] = useState<
    Record<DemoFolderId, DemoFile[]>
  >({
    downloads: demoFolderFiles.downloads,
    desktop: demoFolderFiles.desktop,
  });
  const [selectedCategory, setSelectedCategory] =
    useState<DemoCategoryKey | null>(null);
  const [monitoringOn, setMonitoringOn] = useState(false);
  const [incomingCursor, setIncomingCursor] = useState(0);
  const [toast, setToast] = useState<{
    fileName: string;
    category: DemoCategoryKey;
  } | null>(null);

  const stage = stageByFolder[activeFolder];
  const files = filesByFolder[activeFolder];

  const grouped = useMemo(() => {
    const map = new Map<DemoCategoryKey, DemoFile[]>();
    for (const key of DEMO_CATEGORY_ORDER) {
      map.set(key, []);
    }
    for (const f of files) {
      const list = map.get(f.category) ?? [];
      list.push(f);
      map.set(f.category, list);
    }
    return DEMO_CATEGORY_ORDER.map((key) => ({
      category: key,
      items: map.get(key) ?? [],
    })).filter((g) => g.items.length > 0);
  }, [files]);

  const remainingFreeQuota = useMemo(() => {
    const organizedDownloads =
      stageByFolder.downloads === 'organized'
        ? filesByFolder.downloads.length
        : 0;
    return Math.max(0, 20 - organizedDownloads);
  }, [stageByFolder.downloads, filesByFolder.downloads.length]);

  const folderDisplayPath =
    activeFolder === 'downloads' ? '~/Downloads' : '~/Desktop';

  const setCurrentStage = (next: StageMode) => {
    setStageByFolder((prev) => ({ ...prev, [activeFolder]: next }));
    if (next !== 'organized') {
      setSelectedCategory(null);
      setToast(null);
    }
  };

  const handleFolderSwitch = (folder: DemoFolderId) => {
    setActiveFolder(folder);
    setSelectedCategory(null);
    setToast(null);
  };

  const handleOrganizeNow = () => {
    setCurrentStage('organized');
    setSelectedCategory(grouped[0]?.category ?? null);
  };

  const handleUndoAll = () => {
    setFilesByFolder((prev) => ({
      ...prev,
      [activeFolder]: demoFolderFiles[activeFolder],
    }));
    setCurrentStage('messy');
    setToast(null);
  };

  const handleSimulateNewDownload = () => {
    const template =
      demoIncomingDownloads[incomingCursor % demoIncomingDownloads.length];
    const nextFile: DemoFile = {
      ...template,
      id: `${template.id}-${incomingCursor}`,
    };
    setIncomingCursor((c) => c + 1);
    setMonitoringOn(true);
    setFilesByFolder((prev) => ({
      ...prev,
      [activeFolder]: [nextFile, ...prev[activeFolder]],
    }));
    setStageByFolder((prev) => ({ ...prev, [activeFolder]: 'organized' }));
    setSelectedCategory(nextFile.category);
    setToast({ fileName: nextFile.name, category: nextFile.category });
  };

  const activeCategoryGroup =
    grouped.find((g) => g.category === selectedCategory) ?? grouped[0] ?? null;

  return (
    <div id='workspace' className='scroll-mt-24'>
      {/* Interactive hint */}
      <p className='text-center text-xs sm:text-sm text-[#4B5563] mb-4 flex items-center justify-center gap-1.5'>
        <Sparkles className='w-3.5 h-3.5 text-[#0066D6] shrink-0' />
        <span>{t('interactiveHint')}</span>
      </p>

      {/* Native macOS Window Frame */}
      <div className='bg-white rounded-2xl border border-[#D4DAE4] fs-window-shadow overflow-hidden text-left'>
        {/* macOS Unified Titlebar */}
        <div className='bg-[#F5F6F8] border-b border-[#E2E6EE] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2'>
          <div className='flex items-center gap-3'>
            <div className='flex items-center gap-1.5' aria-hidden='true'>
              <span className='w-3 h-3 rounded-full bg-[#FF5F57] border border-black/10' />
              <span className='w-3 h-3 rounded-full bg-[#FEBC2E] border border-black/10' />
              <span className='w-3 h-3 rounded-full bg-[#28C840] border border-black/10' />
            </div>
            <div className='h-4 w-px bg-[#D8DDE6] hidden sm:block' />
            <span className='text-xs font-semibold text-[#111827]'>
              File Sortify
            </span>
            <span className='fs-mono text-[11px] text-[#6B7280] hidden sm:inline'>
              {folderDisplayPath}
            </span>
          </div>

          {/* Live status indicator */}
          <div className='flex items-center gap-2'>
            {monitoringOn && (
              <span className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ECFDF5] text-[#065F46] border border-[#10B981]/30'>
                <span className='w-1.5 h-1.5 rounded-full bg-[#10B981] fs-pulse' />
                <span>{t('monitoringLive')}</span>
              </span>
            )}
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium fs-mono ${
                stage === 'organized'
                  ? 'bg-[#EAF3FF] text-[#004696]'
                  : stage === 'preview'
                    ? 'bg-[#EEF2FF] text-[#4338CA]'
                    : 'bg-[#FFFBEB] text-[#92400E]'
              }`}
            >
              {stage === 'organized'
                ? t('statusOrganized', {
                    files: files.length,
                    folders: grouped.length,
                  })
                : stage === 'preview'
                  ? t('statusPreview', { count: files.length })
                  : t('statusMessy', { count: files.length })}
            </span>
          </div>
        </div>

        {/* App Body: Left Sidebar + Right Workspace */}
        <div className='grid grid-cols-1 lg:grid-cols-12 min-h-[420px]'>
          {/* Sidebar */}
          <aside className='lg:col-span-3 bg-[#F9FAFC] border-b lg:border-b-0 lg:border-r border-[#E2E6EE] p-3.5 sm:p-4 flex flex-col justify-between gap-4'>
            <div>
              <p className='fs-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280] px-2 mb-2'>
                {t('foldersHeading')}
              </p>

              <div className='grid grid-cols-2 lg:grid-cols-1 gap-1.5'>
                <button
                  type='button'
                  onClick={() => handleFolderSwitch('downloads')}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-colors min-h-[44px] ${
                    activeFolder === 'downloads'
                      ? 'bg-[#0066D6] text-white shadow-xs'
                      : 'text-[#374151] hover:bg-[#EEF1F6]'
                  }`}
                >
                  <span className='flex items-center gap-2 min-w-0'>
                    <Folder className='w-4 h-4 shrink-0' />
                    <span className='truncate'>{t('folderDownloads')}</span>
                  </span>
                  <span
                    className={`fs-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                      activeFolder === 'downloads'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#E5E7EB] text-[#4B5563]'
                    }`}
                  >
                    {filesByFolder.downloads.length}
                  </span>
                </button>

                <button
                  type='button'
                  onClick={() => handleFolderSwitch('desktop')}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-colors min-h-[44px] ${
                    activeFolder === 'desktop'
                      ? 'bg-[#0066D6] text-white shadow-xs'
                      : 'text-[#374151] hover:bg-[#EEF1F6]'
                  }`}
                >
                  <span className='flex items-center gap-2 min-w-0'>
                    <Folder className='w-4 h-4 shrink-0' />
                    <span className='truncate'>{t('folderDesktop')}</span>
                  </span>
                  <span
                    className={`fs-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      activeFolder === 'desktop'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#EEF2FF] text-[#4F46E5]'
                    }`}
                  >
                    PRO
                  </span>
                </button>
              </div>
            </div>

            {/* Monthly Free Quota Widget (matches real v1.1.0 Stitch quota bar) */}
            <div className='rounded-xl bg-white border border-[#E2E6EE] p-3'>
              <div className='flex items-center justify-between text-[11px] font-medium text-[#374151] mb-1.5'>
                <span>{t('quotaLabel')}</span>
                <span className='fs-mono font-semibold text-[#0066D6]'>
                  {remainingFreeQuota} / 20
                </span>
              </div>
              <div className='h-1.5 rounded-full bg-[#E5E7EB] overflow-hidden mb-1.5'>
                <div
                  className='h-full rounded-full bg-[#0066D6] transition-all duration-300'
                  style={{ width: `${(remainingFreeQuota / 20) * 100}%` }}
                />
              </div>
              <p className='text-[11px] text-[#6B7280] leading-snug'>
                {t('quotaNote')}
              </p>
            </div>
          </aside>

          {/* Main Workspace Stage */}
          <div className='lg:col-span-9 p-4 sm:p-6 flex flex-col justify-between gap-4'>
            {/* Action Bar */}
            <div>
              <div className='flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E2E6EE]'>
                <div>
                  <div className='flex items-center gap-2'>
                    <h2 className='fs-display text-lg font-bold text-[#111827]'>
                      {activeFolder === 'downloads'
                        ? t('folderDownloads')
                        : t('folderDesktop')}
                    </h2>
                    {activeFolder === 'desktop' && (
                      <span className='fs-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] border border-[#C7D2FE]'>
                        {t('proMultiFolderBadge')}
                      </span>
                    )}
                  </div>
                  <p className='fs-mono text-xs text-[#6B7280]'>
                    {folderDisplayPath}
                  </p>
                </div>

                {/* Primary Controls */}
                <div className='flex flex-wrap items-center gap-2'>
                  {stage === 'messy' && (
                    <>
                      <button
                        type='button'
                        onClick={() => setCurrentStage('preview')}
                        className='inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#004696] text-xs sm:text-sm font-semibold transition-colors cursor-pointer'
                      >
                        <Eye className='w-4 h-4' />
                        <span>{t('btnPreview')}</span>
                      </button>
                      <button
                        type='button'
                        onClick={handleOrganizeNow}
                        className='inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#0066D6] hover:bg-[#007AFF] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer'
                      >
                        <Wand2 className='w-4 h-4' />
                        <span>{t('btnOrganizeNow')}</span>
                      </button>
                    </>
                  )}

                  {stage === 'preview' && (
                    <>
                      <button
                        type='button'
                        onClick={() => setCurrentStage('messy')}
                        className='inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-white hover:bg-[#F3F4F6] text-[#374151] text-xs sm:text-sm font-medium border border-[#D4DAE4] transition-colors cursor-pointer'
                      >
                        <span>{t('btnBack')}</span>
                      </button>
                      <button
                        type='button'
                        onClick={handleOrganizeNow}
                        className='inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#0066D6] hover:bg-[#007AFF] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer'
                      >
                        <CheckCircle2 className='w-4 h-4' />
                        <span>
                          {t('btnConfirmOrganize', { count: files.length })}
                        </span>
                      </button>
                    </>
                  )}

                  {stage === 'organized' && (
                    <>
                      <button
                        type='button'
                        onClick={handleSimulateNewDownload}
                        className='inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#065F46] border border-[#10B981]/30 text-xs sm:text-sm font-semibold transition-colors cursor-pointer'
                      >
                        <Plus className='w-4 h-4' />
                        <span>{t('btnSimulateDownload')}</span>
                        <span className='fs-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/80 text-[#4F46E5]'>
                          PRO
                        </span>
                      </button>
                      <button
                        type='button'
                        onClick={handleUndoAll}
                        className='inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-white hover:bg-[#FEF2F2] text-[#374151] hover:text-[#DC2626] border border-[#D4DAE4] hover:border-[#FECACA] text-xs sm:text-sm font-semibold transition-colors cursor-pointer'
                      >
                        <Undo2 className='w-4 h-4' />
                        <span>{t('btnUndoAll')}</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* STAGE 1: Messy Files Grid */}
              {stage === 'messy' && (
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                  {files.map((file) => {
                    const meta = CATEGORY_META[file.category];
                    const Icon = meta.icon;
                    return (
                      <div
                        key={file.id}
                        className='flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl bg-[#F9FAFC] border border-[#E5E9F0]'
                      >
                        <div className='flex items-center gap-2.5 min-w-0'>
                          <span
                            className={`w-8 h-8 rounded-lg ${meta.chipBg} ${meta.chipText} flex items-center justify-center shrink-0`}
                          >
                            <Icon className='w-4 h-4' />
                          </span>
                          <div className='min-w-0'>
                            <p className='text-xs sm:text-[13px] font-medium text-[#111827] truncate'>
                              {file.name}
                            </p>
                            <p className='fs-mono text-[11px] text-[#6B7280]'>
                              {file.size}
                            </p>
                          </div>
                        </div>
                        <span className='fs-mono text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white border border-[#E2E6EE] text-[#4B5563] shrink-0'>
                          {file.ext}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* STAGE 2: Organize Preview (Dry Run) */}
              {stage === 'preview' && (
                <div className='space-y-3'>
                  <div className='flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#EAF3FF] border border-[#BFDBFE] text-xs sm:text-sm text-[#004696]'>
                    <span className='font-semibold flex items-center gap-2'>
                      <Eye className='w-4 h-4 shrink-0' />
                      {t('previewBanner', {
                        count: files.length,
                        folders: grouped.length,
                      })}
                    </span>
                    <span className='fs-mono text-[11px] font-semibold'>
                      {t('previewZeroDeleted')}
                    </span>
                  </div>

                  <div className='space-y-2'>
                    {grouped.map(({ category, items }) => {
                      const meta = CATEGORY_META[category];
                      const Icon = meta.icon;
                      return (
                        <div
                          key={category}
                          className='px-3.5 py-3 rounded-xl bg-[#F9FAFC] border border-[#E2E6EE]'
                        >
                          <div className='flex items-center justify-between gap-2 mb-2'>
                            <div className='flex items-center gap-2'>
                              <span
                                className={`w-7 h-7 rounded-lg ${meta.chipBg} ${meta.chipText} flex items-center justify-center`}
                              >
                                <Icon className='w-3.5 h-3.5' />
                              </span>
                              <span className='text-sm font-semibold text-[#111827]'>
                                {t(`categories.${category}`)}
                              </span>
                              <span className='fs-mono text-[11px] text-[#6B7280] hidden sm:inline'>
                                → {folderDisplayPath}/
                                {t(`categories.${category}`)}/
                              </span>
                            </div>
                            <span className='fs-mono text-xs font-semibold px-2 py-0.5 rounded-full bg-white border border-[#E2E6EE] text-[#374151]'>
                              {t('fileCount', { count: items.length })}
                            </span>
                          </div>

                          <div className='flex flex-wrap gap-1.5'>
                            {items.map((f) => (
                              <span
                                key={f.id}
                                className='fs-mono text-[11px] px-2 py-0.5 rounded-md bg-white border border-[#E5E7EB] text-[#4B5563]'
                              >
                                {f.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STAGE 3: Organized Finder Folders */}
              {stage === 'organized' && (
                <div className='space-y-4'>
                  {toast && (
                    <div className='flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#ECFDF5] border border-[#10B981]/30 text-xs sm:text-sm text-[#065F46]'>
                      <span className='flex items-center gap-2 font-medium'>
                        <Radio className='w-4 h-4 text-[#059669] shrink-0' />
                        <span>
                          {t('autoSortedToast', {
                            file: toast.fileName,
                            folder: t(`categories.${toast.category}`),
                          })}
                        </span>
                      </span>
                      <span className='fs-mono text-[11px] font-semibold shrink-0'>
                        0.02s
                      </span>
                    </div>
                  )}

                  {/* Category Folder Cards */}
                  <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5'>
                    {grouped.map(({ category, items }) => {
                      const meta = CATEGORY_META[category];
                      const isSelected =
                        activeCategoryGroup?.category === category;
                      return (
                        <button
                          key={category}
                          type='button'
                          onClick={() => setSelectedCategory(category)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? `${meta.folderBg} shadow-xs ring-2 ring-[#0066D6]/20`
                              : 'bg-[#F9FAFC] border-[#E2E6EE] hover:border-[#CBD5E1]'
                          }`}
                        >
                          <FolderOpen
                            className={`w-6 h-6 mb-2 ${meta.folderIcon}`}
                          />
                          <p className='text-xs font-bold text-[#111827] truncate'>
                            {t(`categories.${category}`)}
                          </p>
                          <p className='fs-mono text-[11px] text-[#6B7280]'>
                            {t('fileCount', { count: items.length })}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Folder Inspector */}
                  {activeCategoryGroup && (
                    <div className='rounded-xl bg-[#F9FAFC] border border-[#E2E6EE] p-3.5'>
                      <div className='flex items-center justify-between gap-2 mb-2.5'>
                        <span className='fs-mono text-xs font-semibold text-[#111827]'>
                          {folderDisplayPath}/
                          {t(`categories.${activeCategoryGroup.category}`)}/
                        </span>
                        <span className='inline-flex items-center gap-1 text-[11px] font-medium text-[#059669]'>
                          <CheckCircle2 className='w-3.5 h-3.5' />
                          {t('movedCleanly')}
                        </span>
                      </div>
                      <div className='space-y-1.5'>
                        {activeCategoryGroup.items.map((item) => (
                          <div
                            key={item.id}
                            className='flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-[#E5E7EB] text-xs'
                          >
                            <span className='font-medium text-[#111827] truncate flex items-center gap-2'>
                              <span>{item.name}</span>
                              {item.addedJustNow && (
                                <span className='px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#ECFDF5] text-[#047857]'>
                                  NEW
                                </span>
                              )}
                            </span>
                            <span className='fs-mono text-[11px] text-[#6B7280] shrink-0'>
                              {item.size}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Safety & Undo Strip */}
            <div className='pt-3 border-t border-[#E2E6EE] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5563]'>
              <span className='flex items-center gap-1.5'>
                <CheckCircle2 className='w-3.5 h-3.5 text-[#059669] shrink-0' />
                <span>{t('footerSafety')}</span>
              </span>
              <span className='fs-mono text-[11px] text-[#6B7280]'>
                {t('footerLocalTag')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
