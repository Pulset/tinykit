import { NextResponse } from 'next/server';
import {
  APP_STORE_IDS,
  getAppStoreUrl,
  type AppStoreProductSlug,
} from '@/lib/seo';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ product: string }> },
) {
  const { product } = await params;

  if (!(product in APP_STORE_IDS)) {
    return new Response('App not found', { status: 404 });
  }

  const slug = product as AppStoreProductSlug;
  const appId = APP_STORE_IDS[slug];
  const country = request.headers.get('x-vercel-ip-country')?.toLowerCase();
  const storefront = country && /^[a-z]{2}$/.test(country) ? country : 'us';
  const rawSrc = new URL(request.url).searchParams.get('src') ?? 'direct';
  const src = /^[a-z0-9_-]{1,32}$/i.test(rawSrc) ? rawSrc : 'unknown';
  const response = NextResponse.redirect(getAppStoreUrl(slug, storefront), 307);
  console.log({ country, product: slug, appId, src });
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}
