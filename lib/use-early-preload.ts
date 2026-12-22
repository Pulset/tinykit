'use client';

import { useEffect, useState, type RefObject } from 'react';

const preloadedUrls = new Set<string>();

function warmImageUrls(urls: readonly string[]) {
  if (typeof window === 'undefined') return;
  for (const url of urls) {
    if (!url || preloadedUrls.has(url)) continue;
    preloadedUrls.add(url);
    const img = new window.Image();
    img.decoding = 'async';
    img.src = url;
  }
}

function isSaveDataEnabled(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
    .connection;
  return Boolean(conn?.saveData);
}

/**
 * Keeps below-the-fold high-res images out of the initial LCP critical path,
 * then preloads full-resolution originals as soon as either:
 * 1) the user scrolls within `rootMargin` (default 800px) of the section, or
 * 2) initial page load finishes and the browser becomes idle (unless Save-Data is on).
 */
export function useEarlyPreload(
  sectionRef: RefObject<HTMLElement | null>,
  urls: readonly string[],
  rootMargin = '800px 0px',
): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;

    let cancelled = false;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    let observer: IntersectionObserver | null = null;

    const trigger = () => {
      if (cancelled) return;
      cancelled = true;
      setReady(true);
    };

    const el = sectionRef.current;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            trigger();
          }
        },
        { rootMargin },
      );
      observer.observe(el);
    }

    const scheduleIdle = () => {
      if (cancelled || isSaveDataEnabled()) return;
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(trigger, { timeout: 1500 });
      } else {
        timerId = setTimeout(trigger, 350);
      }
    };

    if (!isSaveDataEnabled()) {
      if (document.readyState === 'complete') {
        scheduleIdle();
      } else {
        window.addEventListener('load', scheduleIdle, { once: true });
      }
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('load', scheduleIdle);
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        clearTimeout(timerId);
      }
    };
  }, [ready, rootMargin, sectionRef]);

  useEffect(() => {
    if (!ready) return;
    warmImageUrls(urls);
  }, [ready, urls]);

  return ready;
}
