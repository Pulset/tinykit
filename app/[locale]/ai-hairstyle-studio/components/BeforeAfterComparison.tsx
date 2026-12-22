'use client';

import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { getPortraitUrl, type LookPreset } from '../data/page-data';

interface BeforeAfterComparisonProps {
  beforeImageName: string;
  presets: LookPreset[];
  activePresetId: string;
  beforeLabel: string;
  afterLabel: string;
  activePresetLabel: string;
  dragHintAria: string;
  beforeAlt: string;
  afterAlt: string;
  theme?: 'light' | 'dark';
  initialPosition?: number;
  priority?: boolean;
  preloadReady?: boolean;
}

export default function BeforeAfterComparison({
  beforeImageName,
  presets,
  activePresetId,
  beforeLabel,
  afterLabel,
  activePresetLabel,
  dragHintAria,
  beforeAlt,
  afterAlt,
  theme = 'light',
  initialPosition = 50,
  priority = false,
  preloadReady = false,
}: BeforeAfterComparisonProps) {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const isDark = theme === 'dark';
  const activePreset =
    presets.find((p) => p.id === activePresetId) ?? presets[0];

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative aspect-[3/4] w-full rounded-[26px] overflow-hidden select-none touch-none cursor-ew-resize group ${
        isDark
          ? 'bg-[#241C1A] ring-1 ring-[#E6B8A2]/25 shadow-2xl shadow-black/50'
          : 'bg-[#F6ECE6] ring-1 ring-[#E6B8A2]/45 hs-card-shadow'
      }`}
    >
      {/* Base Layer: Before Portrait */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={getPortraitUrl(beforeImageName)}
        alt={beforeAlt}
        width={864}
        height={1152}
        loading={priority || preloadReady ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'low'}
        decoding='async'
        draggable={false}
        className='absolute inset-0 w-full h-full object-cover object-top pointer-events-none'
      />

      {/* Clipped Layer: Preloaded After Portraits (cross-fade on preset switch) */}
      <div
        className='absolute inset-0 pointer-events-none'
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        {presets.map((preset) => {
          const isSelected = preset.id === activePreset.id;
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={preset.id}
              src={getPortraitUrl(preset.imageName)}
              alt={isSelected ? afterAlt : ''}
              aria-hidden={!isSelected}
              width={1080}
              height={1440}
              loading={priority || preloadReady ? 'eager' : 'lazy'}
              fetchPriority={priority && isSelected ? 'high' : 'low'}
              decoding='async'
              draggable={false}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ease-out ${
                isSelected ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            />
          );
        })}
      </div>

      {/* Top Labels */}
      <div className='absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none'>
        <span
          className={`px-3.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm backdrop-blur-md ${
            isDark
              ? 'bg-[#1A1413]/75 text-[#F5ECE7] border border-white/15'
              : 'bg-white/90 text-[#2A1917] border border-[#EFE2DA]'
          }`}
        >
          {beforeLabel}
        </span>
        <span
          className={`px-3.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm ${
            isDark
              ? 'bg-[#E6B8A2] text-[#2A1917]'
              : 'bg-[#B8564B] text-white'
          }`}
        >
          {afterLabel}
        </span>
      </div>

      {/* Vertical Split Hairline + Circular Knob */}
      <div
        className='absolute top-0 bottom-0 z-20 pointer-events-none'
        style={{ left: `${position}%` }}
      >
        <div
          className={`absolute top-0 bottom-0 -translate-x-1/2 w-[2px] ${
            isDark
              ? 'bg-[#E6B8A2]/90 shadow-[0_0_12px_rgba(230,184,162,0.5)]'
              : 'bg-white/95 shadow-[0_0_12px_rgba(42,25,23,0.28)]'
          }`}
        />
        <div
          className={`absolute top-[74%] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-150 ${
            isDragging ? 'scale-110' : 'group-hover:scale-105'
          } ${
            isDark
              ? 'bg-[#1A1413] text-[#E6B8A2] border-2 border-[#E6B8A2] shadow-lg shadow-black/50'
              : 'bg-white text-[#2A1917] border-2 border-white shadow-lg shadow-[#2A1917]/25'
          }`}
        >
          <MoveHorizontal className='w-4 h-4' strokeWidth={2.4} />
        </div>
      </div>

      {/* Bottom Active Style Pill */}
      <div className='absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none max-w-[90%]'>
        <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2A1917]/82 backdrop-blur-md text-[#FFF8F4] text-xs sm:text-[13px] font-semibold shadow-lg whitespace-nowrap border border-white/10'>
          <span
            className='w-2.5 h-2.5 rounded-full border border-white/80 shrink-0'
            style={{ backgroundColor: activePreset.swatch }}
          />
          <span className='truncate'>{activePresetLabel}</span>
        </div>
      </div>

      {/* Accessible Range Slider Overlay for Keyboard Users */}
      <input
        type='range'
        min={4}
        max={96}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={dragHintAria}
        className='sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:bottom-2 focus-visible:left-2 focus-visible:z-30'
      />
    </div>
  );
}
