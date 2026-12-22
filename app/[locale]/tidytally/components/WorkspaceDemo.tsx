'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  Check,
  FileSpreadsheet,
  FileText,
  FolderOutput,
  Lock,
  Printer,
  Scissors,
  ShieldCheck,
  Sparkles,
  Undo2,
} from 'lucide-react';
import {
  demoInvoiceRows,
  formatDemoFilename,
  presetTokens,
  type DemoInvoiceRow,
  type PresetKey,
} from '../data/page-data';

type FilterMode = 'all' | 'duplicates' | 'ocr';
type InspectorTab = 'card' | 'excel' | 'a4';

function getInitialPreset(locale: string): PresetKey {
  if (locale === 'zh') return 'cn';
  if (locale === 'de' || locale === 'fr') return 'eu';
  return 'tax';
}

function getInitialRowId(locale: string): string {
  if (locale === 'zh') return 'starbucks';
  if (locale === 'de' || locale === 'fr') return 'db';
  return 'aws';
}

export default function WorkspaceDemo() {
  const t = useTranslations('TidyTally.demo');
  const locale = useLocale();

  const [preset, setPreset] = useState<PresetKey>(() =>
    getInitialPreset(locale),
  );
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedId, setSelectedId] = useState<string>(() =>
    getInitialRowId(locale),
  );
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('card');
  const [showAppliedNotice, setShowAppliedNotice] = useState(false);

  const visibleRows = demoInvoiceRows.filter((row) => {
    if (filter === 'duplicates') return row.statusType === 'duplicate';
    if (filter === 'ocr') return row.statusType === 'ocr';
    return true;
  });

  const selectedRow: DemoInvoiceRow =
    demoInvoiceRows.find((r) => r.id === selectedId) ?? demoInvoiceRows[0];

  const renderStatusPill = (row: DemoInvoiceRow) => {
    switch (row.statusType) {
      case 'pdf':
        return (
          <span className='inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#ECFDF5] text-[#065F46] whitespace-nowrap'>
            {t('statusPdf')}
          </span>
        );
      case 'zugferd':
        return (
          <span className='inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#ECFDF5] text-[#065F46] whitespace-nowrap'>
            {t('statusZugferd')}
          </span>
        );
      case 'ofd':
        return (
          <span className='inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#ECFDF5] text-[#065F46] whitespace-nowrap'>
            {t('statusOfd')}
          </span>
        );
      case 'duplicate':
        return (
          <span className='inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#FEF2F2] text-[#991B1B] whitespace-nowrap'>
            {t('statusDuplicate')}
          </span>
        );
      case 'ocr':
        return (
          <span className='inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#FFFBEB] text-[#92400E] whitespace-nowrap'>
            {t('statusOcr')}
          </span>
        );
    }
  };

  return (
    <div id='workspace' className='scroll-mt-24'>
      {/* Interactive hint caption */}
      <p className='text-center text-xs sm:text-sm text-[#4E5666] mb-4 flex items-center justify-center gap-1.5'>
        <Sparkles className='w-3.5 h-3.5 text-[#0058BC] shrink-0' />
        <span>{t('interactiveHint')}</span>
      </p>

      {/* Native macOS Window Container */}
      <div className='bg-white rounded-2xl border border-[#D4D9E2] tt-window-shadow overflow-hidden text-left'>
        {/* Top Unified macOS Toolbar */}
        <div className='bg-[#F5F5F7] border-b border-[#E2E4E9] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5'>
          {/* Left: Traffic Lights + Preset Switcher */}
          <div className='flex items-center gap-3 flex-wrap'>
            <div className='flex items-center gap-1.5' aria-hidden='true'>
              <span className='w-3 h-3 rounded-full bg-[#FF5F57] border border-black/10' />
              <span className='w-3 h-3 rounded-full bg-[#FEBC2E] border border-black/10' />
              <span className='w-3 h-3 rounded-full bg-[#28C840] border border-black/10' />
            </div>

            <div className='h-4 w-px bg-[#D8DCE3] hidden sm:block' />

            <div
              className='flex items-center gap-1 bg-[#EBEBEF] p-0.5 rounded-lg'
              role='group'
              aria-label={t('presetLabel')}
            >
              {(['tax', 'eu', 'cn'] as PresetKey[]).map((key) => (
                <button
                  key={key}
                  type='button'
                  aria-pressed={preset === key}
                  onClick={() => {
                    setPreset(key);
                    setShowAppliedNotice(false);
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors min-h-[28px] ${
                    preset === key
                      ? 'bg-white text-[#141821] shadow-xs'
                      : 'text-[#4E5666] hover:text-[#141821]'
                  }`}
                >
                  {t(`presets.${key}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Segmented Filter */}
          <div className='flex items-center gap-1 bg-[#EBEBEF] p-0.5 rounded-lg text-xs'>
            {(
              [
                ['all', t('filterAll')],
                ['duplicates', t('filterDuplicates')],
                ['ocr', t('filterReview')],
              ] as [FilterMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                type='button'
                aria-pressed={filter === mode}
                onClick={() => {
                  setFilter(mode);
                  if (mode === 'duplicates') setSelectedId('uber');
                  if (mode === 'ocr') setSelectedId('atelier');
                }}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors min-h-[28px] ${
                  filter === mode
                    ? 'bg-white text-[#141821] shadow-xs'
                    : 'text-[#4E5666] hover:text-[#141821]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Rule Strip: Token Pills + Archive + Mode */}
        <div className='bg-[#F7F7F9] border-b border-[#E2E4E9] px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs'>
          <div className='flex items-center gap-1.5 flex-wrap'>
            <span className='text-[#4E5666] font-medium mr-1'>
              {t('patternLabel')}:
            </span>
            {presetTokens[preset].map((token, idx) => (
              <span key={token} className='inline-flex items-center gap-1'>
                <span className='tt-mono px-2 py-0.5 rounded-md bg-[#E8F2FF] text-[#003D82] border border-[#0058BC]/20 font-medium text-[11px]'>
                  {token}
                </span>
                {idx < presetTokens[preset].length - 1 && (
                  <span className='tt-mono text-[#9CA3AF]'>_</span>
                )}
              </span>
            ))}
          </div>

          <div className='hidden md:flex items-center gap-3 text-[11px] text-[#4E5666]'>
            <span className='inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white border border-[#E2E4E9]'>
              <FolderOutput className='w-3 h-3 text-[#0058BC]' />
              <span>
                {t('sortLabel')}: <strong className='text-[#141821]'>{t('sortValue')}</strong>
              </span>
            </span>
            <span className='inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white border border-[#E2E4E9]'>
              <span>
                {t('modeLabel')}: <strong className='text-[#141821]'>{t('modeValue')}</strong>
              </span>
            </span>
          </div>
        </div>

        {/* Main Split Workspace: Left Table (62%) + Right Inspector (38%) */}
        <div className='grid grid-cols-1 lg:grid-cols-12 min-h-[380px]'>
          {/* Left Data Table */}
          <div className='lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#E2E4E9] divide-y divide-[#EEF0F4]'>
            {/* Table Header (desktop) */}
            <div className='hidden sm:grid grid-cols-12 gap-2 px-4 py-2 bg-[#FAFAFC] text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]'>
              <div className='col-span-6'>{t('colPreview')}</div>
              <div className='col-span-2'>{t('colVendor')}</div>
              <div className='col-span-2 text-right'>{t('colAmount')}</div>
              <div className='col-span-2 text-right'>{t('colStatus')}</div>
            </div>

            {visibleRows.map((row) => {
              const isSelected = row.id === selectedRow.id;
              const newName = formatDemoFilename(row, preset);
              return (
                <button
                  key={row.id}
                  type='button'
                  onClick={() => {
                    setSelectedId(row.id);
                    setInspectorTab('card');
                  }}
                  className={`w-full text-left px-3 sm:px-4 py-3 transition-colors block ${
                    isSelected
                      ? 'bg-[#EBF4FF]'
                      : 'bg-white hover:bg-[#F8FAFC]'
                  }`}
                >
                  <div className='grid grid-cols-1 sm:grid-cols-12 gap-2 items-center'>
                    {/* Checkbox + Original -> Renamed */}
                    <div className='sm:col-span-6 flex items-start gap-2.5 min-w-0'>
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border ${
                          row.checkedByDefault
                            ? 'bg-[#0058BC] border-[#0058BC] text-white'
                            : 'bg-white border-[#CBD5E1]'
                        }`}
                        aria-hidden='true'
                      >
                        {row.checkedByDefault && (
                          <Check className='w-3 h-3 stroke-[3]' />
                        )}
                      </span>
                      <div className='min-w-0 flex-1'>
                        <div className='flex items-center gap-1.5 text-[11px] text-[#6B7280] tt-mono truncate'>
                          <span className='truncate'>{row.originalName}</span>
                          {row.companionBadge && (
                            <span className='px-1.5 py-0.2 rounded bg-[#EBEBEF] text-[#374151] font-semibold text-[10px] shrink-0'>
                              {row.companionBadge}
                            </span>
                          )}
                        </div>
                        <div
                          className={`tt-mono text-xs font-semibold truncate mt-0.5 ${
                            row.checkedByDefault
                              ? 'text-[#141821]'
                              : 'text-[#9CA3AF] line-through'
                          }`}
                        >
                          → {newName}
                        </div>
                      </div>
                    </div>

                    {/* Vendor / Amount / Status row on mobile, columns on desktop */}
                    <div className='sm:col-span-2 flex sm:block items-center justify-between pl-6 sm:pl-0'>
                      <span className='text-xs font-medium text-[#141821] truncate block'>
                        {row.vendor}
                      </span>
                      <span className='sm:hidden tt-mono text-xs font-semibold text-[#141821]'>
                        {row.amount}
                      </span>
                    </div>

                    <div className='hidden sm:block sm:col-span-2 text-right tt-mono text-xs font-semibold text-[#141821]'>
                      {row.amount}
                    </div>

                    <div className='sm:col-span-2 flex justify-start sm:justify-end pl-6 sm:pl-0'>
                      {renderStatusPill(row)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Inspector */}
          <div className='lg:col-span-5 bg-[#FAFAFC] p-4 flex flex-col justify-between gap-4'>
            {/* Inspector Mode Switcher */}
            <div>
              <div
                className='grid grid-cols-3 gap-1 bg-[#EBEBEF] p-1 rounded-lg mb-4'
                role='tablist'
                aria-label={t('interactiveHint')}
              >
                <button
                  type='button'
                  role='tab'
                  aria-selected={inspectorTab === 'card'}
                  onClick={() => setInspectorTab('card')}
                  className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-1.5 px-1.5 sm:px-2 rounded-md text-[11px] sm:text-xs font-medium leading-tight transition-colors ${
                    inspectorTab === 'card'
                      ? 'bg-white text-[#141821] shadow-xs'
                      : 'text-[#4E5666] hover:text-[#141821]'
                  }`}
                >
                  <FileText className='w-3.5 h-3.5 shrink-0' />
                  <span className='text-center'>{t('tabCard')}</span>
                </button>
                <button
                  type='button'
                  role='tab'
                  aria-selected={inspectorTab === 'excel'}
                  onClick={() => setInspectorTab('excel')}
                  className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-1.5 px-1.5 sm:px-2 rounded-md text-[11px] sm:text-xs font-medium leading-tight transition-colors ${
                    inspectorTab === 'excel'
                      ? 'bg-white text-[#141821] shadow-xs'
                      : 'text-[#4E5666] hover:text-[#141821]'
                  }`}
                >
                  <FileSpreadsheet className='w-3.5 h-3.5 shrink-0' />
                  <span className='text-center'>{t('tabExcel')}</span>
                </button>
                <button
                  type='button'
                  role='tab'
                  aria-selected={inspectorTab === 'a4'}
                  onClick={() => setInspectorTab('a4')}
                  className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-1.5 px-1.5 sm:px-2 rounded-md text-[11px] sm:text-xs font-medium leading-tight transition-colors ${
                    inspectorTab === 'a4'
                      ? 'bg-white text-[#141821] shadow-xs'
                      : 'text-[#4E5666] hover:text-[#141821]'
                  }`}
                >
                  <Printer className='w-3.5 h-3.5 shrink-0' />
                  <span className='text-center'>{t('tabA4')}</span>
                </button>
              </div>

              {/* TAB 1: Structured Invoice Card & Metadata */}
              {inspectorTab === 'card' && (
                <div className='space-y-3'>
                  {/* Verification Status Banner */}
                  <div className='flex items-center gap-2 px-3 py-2 rounded-lg bg-[#ECFDF5] border border-[#10B981]/25 text-[#065F46] text-xs font-medium'>
                    <ShieldCheck className='w-4 h-4 shrink-0 text-[#059669]' />
                    <span className='truncate'>
                      {selectedRow.isStructured
                        ? t('cardVerifiedBanner')
                        : t('cardLocalBanner')}
                    </span>
                  </div>

                  {/* Crisp Paper Invoice Card */}
                  <div className='bg-white rounded-xl border border-[#E2E4E9] p-3.5 shadow-2xs space-y-3'>
                    <div className='flex items-start justify-between gap-2 pb-2.5 border-b border-dashed border-[#E2E4E9]'>
                      <div className='min-w-0'>
                        <div className='text-[10px] font-semibold uppercase tracking-wider text-[#0058BC]'>
                          {selectedRow.isStructured
                            ? 'E-INVOICE'
                            : 'RECEIPT / BILL'}
                        </div>
                        <div className='text-sm font-bold text-[#141821] truncate'>
                          {selectedRow.vendor}
                        </div>
                        <div className='text-[11px] text-[#6B7280] truncate'>
                          {selectedRow.sellerDetail}
                        </div>
                      </div>
                      <div className='text-right shrink-0'>
                        <div className='tt-mono text-base font-bold text-[#141821]'>
                          {selectedRow.amount}
                        </div>
                        <div className='tt-mono text-[11px] text-[#6B7280]'>
                          {selectedRow.date}
                        </div>
                      </div>
                    </div>

                    {/* Editable-looking Metadata Grid */}
                    <div className='grid grid-cols-2 gap-2.5 text-xs'>
                      <div className='bg-[#F8F9FB] rounded-lg px-2.5 py-1.5 border border-[#EEF0F4]'>
                        <div className='text-[10px] text-[#6B7280]'>
                          {t('fieldInvoiceNo')}
                        </div>
                        <div className='tt-mono font-medium text-[#141821] truncate'>
                          {selectedRow.invoiceNo}
                        </div>
                      </div>
                      <div className='bg-[#F8F9FB] rounded-lg px-2.5 py-1.5 border border-[#EEF0F4]'>
                        <div className='text-[10px] text-[#6B7280]'>
                          {t('fieldTax')}
                        </div>
                        <div className='tt-mono font-medium text-[#141821]'>
                          {selectedRow.tax}
                        </div>
                      </div>
                      <div className='bg-[#F8F9FB] rounded-lg px-2.5 py-1.5 border border-[#EEF0F4]'>
                        <div className='text-[10px] text-[#6B7280]'>
                          {t('fieldCategory')}
                        </div>
                        <div className='font-medium text-[#141821] truncate'>
                          {locale === 'zh'
                            ? selectedRow.categoryZh
                            : selectedRow.category}
                        </div>
                      </div>
                      <div className='bg-[#F8F9FB] rounded-lg px-2.5 py-1.5 border border-[#EEF0F4]'>
                        <div className='text-[10px] text-[#6B7280]'>
                          {t('fieldDate')}
                        </div>
                        <div className='tt-mono font-medium text-[#141821]'>
                          {selectedRow.date}
                        </div>
                      </div>
                    </div>

                    <div className='flex items-center justify-between pt-1 text-[11px] text-[#6B7280] tt-mono'>
                      <span>{selectedRow.parseTime}</span>
                      <span className='text-[#059669] font-medium'>
                        {selectedRow.currency}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Live Excel (.xlsx) Export Preview */}
              {inspectorTab === 'excel' && (
                <div className='bg-white rounded-xl border border-[#E2E4E9] overflow-hidden shadow-2xs'>
                  <div className='px-3 py-2 bg-[#ECFDF5] border-b border-[#10B981]/20 flex items-center justify-between text-xs font-semibold text-[#065F46]'>
                    <span className='inline-flex items-center gap-1.5 truncate'>
                      <FileSpreadsheet className='w-3.5 h-3.5 shrink-0' />
                      {t('excelSummaryTitle')}
                    </span>
                  </div>
                  <div className='divide-y divide-[#EEF0F4] text-xs'>
                    <div className='grid grid-cols-12 px-3 py-1.5 bg-[#F8F9FB] text-[10px] font-semibold text-[#6B7280] uppercase'>
                      <span className='col-span-4'>{t('excelColDate')}</span>
                      <span className='col-span-5'>{t('excelColVendor')}</span>
                      <span className='col-span-3 text-right'>
                        {t('excelColAmount')}
                      </span>
                    </div>
                    {demoInvoiceRows
                      .filter((r) => r.checkedByDefault)
                      .map((r) => (
                        <div
                          key={r.id}
                          className='grid grid-cols-12 px-3 py-1.5 items-center'
                        >
                          <span className='col-span-4 tt-mono text-[11px] text-[#4E5666]'>
                            {r.date}
                          </span>
                          <span className='col-span-5 font-medium text-[#141821] truncate'>
                            {r.vendor}
                          </span>
                          <span className='col-span-3 text-right tt-mono font-semibold text-[#141821]'>
                            {r.amount}
                          </span>
                        </div>
                      ))}
                    <div className='px-3 py-2 bg-[#F0FDF4] space-y-1 tt-mono text-[11px]'>
                      <div className='flex justify-between text-[#065F46]'>
                        <span>{t('excelTotalUsd')}</span>
                        <span className='font-bold'>$42.50</span>
                      </div>
                      <div className='flex justify-between text-[#065F46]'>
                        <span>{t('excelTotalEur')}</span>
                        <span className='font-bold'>€329.00</span>
                      </div>
                      <div className='flex justify-between text-[#065F46]'>
                        <span>{t('excelTotalCny')}</span>
                        <span className='font-bold'>
                          ¥128.00{locale === 'zh' ? '（壹佰贰拾捌元整）' : ''}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Live A4 2-Up Merge Print Preview */}
              {inspectorTab === 'a4' && (
                <div className='bg-[#EEF0F4] rounded-xl p-3.5 border border-[#E2E4E9]'>
                  <div className='text-[11px] font-medium text-[#4E5666] mb-2.5 text-center'>
                    {t('a4SheetLabel')}
                  </div>
                  {/* Miniature A4 Paper */}
                  <div className='max-w-[230px] mx-auto bg-white rounded-md border border-[#D4D9E2] shadow-sm p-3 space-y-2.5'>
                    {/* Top Receipt Slot */}
                    <div className='rounded border border-[#E2E4E9] bg-[#FAFAFC] p-2.5'>
                      <div className='flex items-center justify-between text-[10px] font-semibold text-[#141821]'>
                        <span>AWS Cloud</span>
                        <span className='tt-mono'>$42.50</span>
                      </div>
                      <div className='mt-1.5 space-y-1'>
                        <div className='h-1.5 w-3/4 rounded bg-[#E2E4E9]' />
                        <div className='h-1.5 w-1/2 rounded bg-[#EEF0F4]' />
                      </div>
                    </div>

                    {/* Dashed Cut Line + Scissors */}
                    <div className='flex items-center gap-1.5 py-0.5'>
                      <Scissors className='w-3 h-3 text-[#6B7280] shrink-0' />
                      <div className='flex-1 border-t border-dashed border-[#9CA3AF]' />
                      <span className='text-[9px] uppercase tracking-wider text-[#6B7280]'>
                        {t('a4CutLine')}
                      </span>
                      <div className='flex-1 border-t border-dashed border-[#9CA3AF]' />
                    </div>

                    {/* Bottom Receipt Slot */}
                    <div className='rounded border border-[#E2E4E9] bg-[#FAFAFC] p-2.5'>
                      <div className='flex items-center justify-between text-[10px] font-semibold text-[#141821]'>
                        <span>Deutsche Bahn</span>
                        <span className='tt-mono'>€89.00</span>
                      </div>
                      <div className='mt-1.5 space-y-1'>
                        <div className='h-1.5 w-4/5 rounded bg-[#E2E4E9]' />
                        <div className='h-1.5 w-2/5 rounded bg-[#EEF0F4]' />
                      </div>
                    </div>
                  </div>
                  <div className='text-[11px] font-medium text-[#065F46] mt-2.5 text-center'>
                    {t('a4Savings')}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className='bg-[#F5F5F7] border-t border-[#E2E4E9] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5'>
          <div className='flex items-center gap-3 text-xs text-[#4E5666] flex-wrap'>
            <span className='font-medium text-[#141821]'>
              {t('footerSelected')}
            </span>
            <span className='inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] text-[11px] font-medium'>
              <Lock className='w-3 h-3' />
              {t('footerOffline')}
            </span>
          </div>

          <div className='flex items-center gap-2 flex-wrap'>
            <button
              type='button'
              onClick={() => setShowAppliedNotice(false)}
              className='inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#4E5666] hover:bg-[#EBEBEF] transition-colors'
            >
              <Undo2 className='w-3.5 h-3.5' />
              <span>{t('btnUndo')}</span>
            </button>
            <button
              type='button'
              onClick={() => setInspectorTab('excel')}
              className='inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white border border-[#D4D9E2] text-xs font-medium text-[#141821] hover:bg-[#F8F9FB] transition-colors'
            >
              <FileSpreadsheet className='w-3.5 h-3.5 text-[#059669]' />
              <span>{t('btnExport')}</span>
            </button>
            <button
              type='button'
              onClick={() => setShowAppliedNotice(true)}
              className='inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0058BC] hover:bg-[#006EE6] text-white text-xs font-semibold shadow-2xs transition-colors'
            >
              <span>{t('btnApply')}</span>
            </button>
          </div>
        </div>

        {/* Subtle Interactive Toast */}
        {showAppliedNotice && (
          <div className='px-4 py-2.5 bg-[#ECFDF5] border-t border-[#10B981]/30 flex items-center justify-between gap-2 text-xs text-[#065F46]'>
            <span className='font-medium'>{t('appliedToast')}</span>
            <a
              href='#pricing'
              aria-label={t('appliedToast')}
              className='font-semibold underline shrink-0 hover:text-[#047857]'
            >
              <span aria-hidden='true'>→</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
