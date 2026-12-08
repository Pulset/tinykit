import { NextResponse } from 'next/server';

const appIds: Record<string, string> = {
  'file-sortify': '6754158420',
  'ai-hairstyle-studio': '6756533779',
  sleepflow: '6777714786',
  // TODO: Fill in TidyTally's Mac App Store App ID once published
  tidytally: '6844449822',
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ product: string }> },
) {
  const { product } = await params;

  if (!(product in appIds)) {
    return new Response('App not found', { status: 404 });
  }

  const appId = appIds[product];
  if (!appId) {
    const fallbackUrl = new URL(`/${product}#pricing`, request.url);
    const response = NextResponse.redirect(fallbackUrl, 307);
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
  }

  const country = request.headers.get('x-vercel-ip-country')?.toLowerCase();
  const storefront = country && /^[a-z]{2}$/.test(country) ? country : 'us';
  const response = NextResponse.redirect(
    `https://apps.apple.com/${storefront}/app/id${appId}`,
    307,
  );
  console.log({ country, appId });
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}
