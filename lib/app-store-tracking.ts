import type { AppStoreProductSlug } from './seo';

export const APP_STORE_CLICK_EVENT = 'app_store_click';

/**
 * Returns href + Umami declarative click-tracking attributes for App Store CTAs.
 * Keeps `src` aligned between the server redirect log and Umami event payload,
 * and stays compatible with both Server and Client Components.
 */
export function getTrackedAppStoreLinkProps(
  product: AppStoreProductSlug,
  src: string,
  locale: string,
  baseUrl: string = `/api/app-store/${product}`,
) {
  const sep = baseUrl.includes('?') ? '&' : '?';

  return {
    href: `${baseUrl}${sep}src=${encodeURIComponent(src)}`,
    'data-umami-event': APP_STORE_CLICK_EVENT,
    'data-umami-event-product': product,
    'data-umami-event-src': src,
    'data-umami-event-locale': locale,
  } as const;
}
