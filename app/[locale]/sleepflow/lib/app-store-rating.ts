export interface AppStoreRating {
  ratingValue: string;
  ratingCount: number;
}

const SLEEPFLOW_APP_ID = '6777714786';
const MIN_DISPLAY_REVIEWS = 5;
const MIN_DISPLAY_RATING = 4.0;

/**
 * Fetches live App Store rating metadata via Apple's public iTunes Lookup API.
 * Returns null until the app has enough genuine public ratings (zero fabrication).
 */
export async function fetchSleepFlowRating(
  locale: string,
): Promise<AppStoreRating | null> {
  const country = locale === 'zh' ? 'cn' : locale === 'ja' ? 'jp' : 'us';

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(
      `https://itunes.apple.com/lookup?id=${SLEEPFLOW_APP_ID}&country=${country}`,
      {
        signal: controller.signal,
        next: { revalidate: 86400 },
      },
    );
    clearTimeout(timeout);

    if (!res.ok) return null;
    const data = (await res.json()) as {
      results?: Array<{
        averageUserRating?: number;
        userRatingCount?: number;
      }>;
    };
    const app = data.results?.[0];
    const avg = Number(app?.averageUserRating ?? 0);
    const count = Number(app?.userRatingCount ?? 0);

    if (
      !Number.isFinite(avg) ||
      !Number.isFinite(count) ||
      count < MIN_DISPLAY_REVIEWS ||
      avg < MIN_DISPLAY_RATING
    ) {
      return null;
    }

    return {
      ratingValue: avg.toFixed(1),
      ratingCount: Math.round(count),
    };
  } catch {
    return null;
  }
}
