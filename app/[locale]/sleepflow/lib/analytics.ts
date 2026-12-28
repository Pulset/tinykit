'use client';

export function trackAudioPreview(
  action: 'mixer_play' | 'mixer_preset' | 'library_sound',
  target: string,
  locale: string,
) {
  try {
    if (typeof window !== 'undefined' && window.umami) {
      window.umami.track('sleepflow_audio_preview', { action, target, locale });
    }
  } catch {
    // Non-blocking analytics event.
  }
}
