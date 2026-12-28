'use client';

import { track } from '@vercel/analytics';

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
