import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from '@/i18n/routing';

const INDEXNOW_KEY = '61603048a6d74159ba18880a560ad0d7';
const SITE_HOST = 'www.tinykit.app';
const BASE_URL = `https://${SITE_HOST}`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/IndexNow';
const MAX_URLS_PER_REQUEST = 10000;

function isAuthorized(authHeader: string | null): boolean {
  const adminSecret = process.env.INDEXNOW_ADMIN_SECRET;
  if (!adminSecret || !authHeader) return false;
  const expected = Buffer.from(`Bearer ${adminSecret}`);
  const actual = Buffer.from(authHeader);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

function validateSubmittedUrls(urls: unknown[]): string[] | null {
  if (urls.length === 0 || urls.length > MAX_URLS_PER_REQUEST) {
    return null;
  }
  const validated: string[] = [];
  for (const item of urls) {
    if (typeof item !== 'string') return null;
    try {
      const parsed = new URL(item);
      if (parsed.protocol !== 'https:' || parsed.hostname !== SITE_HOST) {
        return null;
      }
      validated.push(parsed.toString());
    } catch {
      return null;
    }
  }
  return validated;
}

// All site routes
const routes = [
  '',
  '/file-sortify',
  '/ai-hairstyle-studio',
  '/file-sortify/privacy',
  '/file-sortify/terms',
  '/ai-hairstyle-studio/privacy',
  '/ai-hairstyle-studio/terms',
];

/**
 * Generate all URLs for the site (all routes x all locales)
 */
function getAllUrls(): string[] {
  const locales = routing.locales;
  const defaultLocale = routing.defaultLocale;
  const urls: string[] = [];

  for (const route of routes) {
    for (const locale of locales) {
      const prefix = locale === defaultLocale ? '' : `/${locale}`;
      urls.push(`${BASE_URL}${prefix}${route}`);
    }
  }

  return urls;
}

/**
 * GET /api/indexnow
 * Returns the IndexNow key for verification
 */
export async function GET() {
  return new NextResponse(INDEXNOW_KEY, {
    status: 200,
    headers: { 'Content-Type': 'text/plain' },
  });
}

/**
 * POST /api/indexnow
 * Submit URLs to IndexNow
 *
 * Body options:
 *   - { "urls": ["https://..."] }  — submit specific URLs
 *   - {} or no body                 — submit all site URLs
 */
export async function POST(request: NextRequest) {
  try {
    if (!process.env.INDEXNOW_ADMIN_SECRET) {
      return NextResponse.json(
        { error: 'IndexNow admin secret is not configured' },
        { status: 503 },
      );
    }

    // Require dedicated server-side secret (never the public IndexNow key)
    const authHeader = request.headers.get('authorization');
    if (!isAuthorized(authHeader)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let urlList: string[];

    // Parse request body
    const body = await request.json().catch(() => ({}));

    if (body.urls !== undefined) {
      if (!Array.isArray(body.urls)) {
        return NextResponse.json(
          { error: 'Invalid urls: expected an array of HTTPS URLs' },
          { status: 400 },
        );
      }
      const validated = validateSubmittedUrls(body.urls);
      if (!validated) {
        return NextResponse.json(
          {
            error: `Invalid urls: expected 1-${MAX_URLS_PER_REQUEST} HTTPS URLs belonging to ${SITE_HOST}`,
          },
          { status: 400 },
        );
      }
      urlList = validated;
    } else {
      // Submit all URLs
      urlList = getAllUrls();
    }

    // IndexNow API allows max 10,000 URLs per request
    const batchSize = MAX_URLS_PER_REQUEST;
    const results: Array<{ batch: number; status: number; urls: number }> = [];

    for (let i = 0; i < urlList.length; i += batchSize) {
      const batch = urlList.slice(i, i + batchSize);

      const payload = {
        host: SITE_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `${BASE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: batch,
      };

      const response = await fetch(INDEXNOW_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });

      results.push({
        batch: Math.floor(i / batchSize) + 1,
        status: response.status,
        urls: batch.length,
      });
    }

    return NextResponse.json({
      success: true,
      totalUrls: urlList.length,
      results,
    });
  } catch (error) {
    console.error('IndexNow submission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit URLs to IndexNow' },
      { status: 500 }
    );
  }
}
