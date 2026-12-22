'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Plus } from 'lucide-react';
import { defaultDemoRules } from '../../data/page-data';

export default function RulesTab() {
  const t = useTranslations('FileSortify.demo');
  const [rulesSubTab, setRulesSubTab] = useState<'view' | 'manage'>('view');
  const [customExtAdded, setCustomExtAdded] = useState(false);

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F4F6] pb-3.5'>
        <div>
          <h2 className='text-lg font-bold text-[#1A1A1A]'>
            {t('rules.title')}
          </h2>
          <p className='text-xs text-[#6B7280] mt-0.5'>{t('rules.desc')}</p>
        </div>
        <span className='fs-mono text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#F0FDFA] text-[#115E59] border border-[#99F6E4]'>
          {t('rules.freeUnlockedTag')}
        </span>
      </div>

      {/* Segmented Tab Bar */}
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
          <p className='text-xs text-[#6B7280]'>{t('rules.tryCustomDesc')}</p>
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
  );
}
