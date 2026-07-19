import { NextResponse } from 'next/server';

const appIds = {
  'file-sortify': '6754158420',
  'ai-hairstyle-studio': '6756533779',
  sleepflow: '6777714786',
} as const;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ product: string }> },
) {
  const { product } = await params;
  const appId = appIds[product as keyof typeof appIds];

  if (!appId) {
    return new Response('App not found', { status: 404 });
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
