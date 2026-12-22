# AGENTS.md

This file provides guidance for AI coding agents working in this repository.

## Development Commands

- `npm run dev` - Start development server (Next.js 16 with Turbopack)
- `npm run build` - Build production bundle and statically prerender all locale pages
- `npm start` - Start production server
- `npm run lint` - Run ESLint (`eslint-config-next` v16)
- `npx tsc --noEmit` - Run TypeScript strict type checking
- `npm run indexnow:dry` - Preview all indexable URLs for IndexNow submission
- `npm run indexnow` - Submit all indexable URLs to IndexNow

## Architecture Overview

TinyKit is a multi-product Next.js 16 (App Router) marketing site hosting four products (plus an external link to FateCharts):
- **TidyTally** (`/tidytally`) - Offline macOS bill, receipt, and e-invoice organizer
- **File Sortify** (`/file-sortify`) - macOS automatic Downloads/folder organizer
- **AI Hairstyle Studio** (`/ai-hairstyle-studio`, with 308 redirects from `/hairstyle`) - iOS AI hairstyle & color try-on app
- **SleepFlow** (`/sleepflow`) - iOS white noise & AI ambient soundscape app (with ISR revalidation for live App Store ratings and Web Audio preview)

The site supports 9 locales (`en`, `zh`, `ja`, `es`, `pt`, `de`, `ru`, `ko`, `fr`) via `next-intl` with `localePrefix: 'as-needed'` and full static generation (`SSG`) across all page routes.

### Project Structure
```
app/
├── [locale]/                        # Internationalized routes (all SSG)
│   ├── layout.tsx                   # Root layout, Organization JSON-LD, analytics, empty root NextIntlClientProvider
│   ├── page.tsx                     # Homepage (brand & product showcase)
│   ├── tidytally/                   # TidyTally landing + privacy/terms
│   ├── file-sortify/                # File Sortify landing + privacy/terms (interactive demo in components/demo/)
│   ├── ai-hairstyle-studio/         # AI Hairstyle Studio landing + privacy/terms
│   ├── hairstyle/                   # 308 permanent redirects to /ai-hairstyle-studio preserving locale
│   └── sleepflow/                   # SleepFlow landing + privacy/terms (EN + ZH legal) + Web Audio engine
├── api/
│   ├── app-store/[product]/route.ts # Geo-aware App Store redirect with ?src= click attribution logging
│   └── indexnow/route.ts            # IndexNow verification (GET) & authenticated submission (POST via INDEXNOW_ADMIN_SECRET)
├── components/                      # Shared components
│   ├── AppleIcon.tsx                # Inline Apple logo SVG (Server & Client compatible)
│   ├── LanguageMenu.tsx             # Accessible keyboard/pointer language dropdown menu
│   └── PerformanceTracker.tsx       # Web Vitals reporting to Umami
├── fonts/                           # Shared next/font/google modules (plus-jakarta.ts, jetbrains-mono.ts)
├── globals.css                      # Tailwind CSS v4 base styles & smooth scroll
├── icon.png / favicon.ico / apple-icon.png
├── manifest.ts                      # Web App Manifest
├── robots.ts                        # robots.txt
└── sitemap.ts                       # Dynamic sitemap driven by lib/routes.ts
docs/                                # Legal policy drafts and reference docs
i18n/
├── routing.ts                       # Locale list, LOCALE_OPTIONS, next-intl navigation wrappers
└── request.ts                       # next-intl request config
lib/
├── i18n-messages.ts                 # Helper to pick per-product client translation namespaces
├── performance-tracking.ts          # Web Vitals -> Umami tracker
├── routes.ts                        # Single source of truth for indexable routes, lastModified, and localized locales
├── seo.ts                           # Shared SITE_URL, OG_LOCALE_MAP (pt -> pt_BR), buildLocaleAlternates
└── use-early-preload.ts             # Tiered below-the-fold high-res image preloader (800px rootMargin + idle prefetch)
messages/                            # 9 locale JSON files (must keep key parity across all 9 locales)
proxy.ts                             # Next.js 16 proxy (next-intl locale routing)
scripts/submit-indexnow.ts           # CLI script sharing lib/routes.ts
```

## Key Conventions

### Rendering, RSC & i18n
- Every `page.tsx` under `app/[locale]/` must call `setRequestLocale(locale)` so all pages remain statically generated (`● SSG`).
- Keep non-interactive sections and legal pages as **Server Components** (do not add `'use client'` unless using React state, effects, or browser APIs).
- Root `app/[locale]/layout.tsx` passes `messages={{}}` to `NextIntlClientProvider`. Each product's `page.tsx` wraps its tree with a scoped `NextIntlClientProvider` using `pickProductMessages()` containing only namespaces needed by that page's Client Components.
- Always update all 9 files in `messages/*.json` when adding or changing translation keys.

### Styling & Media
- **Tailwind CSS v4** with `@import 'tailwindcss'` in `app/globals.css`. Each product scopes its visual system in its own CSS file (`tidytally.css`, `file-sortify.css`, `hairstyle.css`, `sleepflow.css`).
- Use `lucide-react` for UI icons and `@/app/components/AppleIcon` for Apple badges. Do not introduce FontAwesome.
- High-resolution product screenshots and portraits are served from `https://cdn.tinykit.app` via native `<img>` with tiered `fetchPriority` (`high` only for above-the-fold primary LCP images, `low` + `useEarlyPreload` for below-the-fold sections) to preserve Retina clarity without blocking LCP.

### SEO, Routing & APIs
- Update `lib/routes.ts` whenever adding routes or translating legal pages—`app/sitemap.ts`, `app/api/indexnow/route.ts`, and `scripts/submit-indexnow.ts` all read from it.
- Untranslated legal page locales canonicalize to the default English page via `buildLocaleAlternates(path, locale, availableLocales)` in `lib/seo.ts`.
- `POST /api/indexnow` requires the `INDEXNOW_ADMIN_SECRET` environment variable as a Bearer token and validates that submitted URLs belong to `https://www.tinykit.app`.
- App Store links route through `/api/app-store/{product}?src={placement}` with `target='_blank' rel='noopener noreferrer'`.

### Adding a New Product
1. Create `app/[locale]/{product}/` with `layout.tsx`, `page.tsx`, `{product}.css`, `data/site-config.ts`, `data/page-data.ts`, `components/`, `privacy/`, and `terms/`.
2. Use shared helpers from `lib/seo.ts`, `app/fonts/`, `app/components/LanguageMenu.tsx`, and `app/components/AppleIcon.tsx`.
3. Call `setRequestLocale(locale)` and scope client translations with `pickProductMessages()` in `page.tsx`.
4. Register the product's App Store ID in `app/api/app-store/[product]/route.ts`.
5. Add routes and `lastModified` dates to `lib/routes.ts`.
6. Add translations across all 9 files in `messages/*.json`.
7. Add the product card to `app/[locale]/page.tsx`.
