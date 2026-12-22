'use client';

import { track } from '@vercel/analytics';
import { productConfig } from '../data/site-config';

export type AppStoreClickSource =
  | 'nav'
  | 'nav_mobile'
  | 'hero'
  | 'pricing_free'
  | 'pricing_premium'
  | 'download'
  | 'sticky_mobile'
  | 'footer';

export function getTrackedAppStoreUrl(
  source: AppStoreClickSource,
  baseUrl: string = productConfig.appStoreUrl,
): string {
  const sep = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${sep}src=${encodeURIComponent(source)}`;
}

export function trackAppStoreClick(
  source: AppStoreClickSource,
  locale: string,
) {
  try {
    track('sleepflow_app_store_click', { source, locale });
  } catch {
    // Analytics must never interrupt navigation.
  }
}

export function trackAudioPreview(
  action: 'mixer_play' | 'mixer_preset' | 'library_sound',
  target: string,
  locale: string,
) {
  try {
    track('sleepflow_audio_preview', { action, target, locale });
  } catch {
    // Non-blocking analytics event.
  }
}
