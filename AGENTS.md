# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server (Next.js dev mode with Turbopack)
- `npm run build` - Build production version
- `npm start` - Start production server
- `npm run lint` - Run ESLint for code linting

## Architecture Overview

This is a multi-product Next.js 16 marketing site for TinyKit, currently hosting two products:
- **File Sortify** - Mac file organization app
- **AI Hairstyle Studio** - iOS AI-powered hairstyle try-on app

The site uses Next.js App Router with internationalization (i18n) support for 9 languages.

### Project Structure
```
app/
├── [locale]/                    # Internationalized routes
│   ├── layout.tsx               # Root layout with metadata and analytics
│   ├── page.tsx                 # Homepage (brand/product showcase)
│   ├── file-sortify/            # File Sortify product pages
│   │   ├── layout.tsx           # Product-specific layout
│   │   ├── page.tsx             # Main landing page
│   │   ├── privacy/             # Privacy policy
│   │   └── terms/               # Terms of service
│   └── ai-hairstyle-studio/     # AI Hairstyle Studio product pages
│       ├── layout.tsx           # Product-specific layout with schema
│       ├── page.tsx             # Main landing page
│       ├── components/           # Product-specific components
│       ├── data/                # Product-specific data
│       ├── privacy/             # Privacy policy
│       └── terms/               # Terms of service
├── components/                  # Shared React components
├── data/                        # Shared configuration (not currently used)
├── globals.css                  # Global styles and Tailwind imports
└── lib/                         # Utility functions (if any)
i18n/
├── routing.ts                   # i18n routing configuration
└── request.ts                  # i18n request handling
messages/                        # Translation files (en.json, zh.json, etc.)
middleware.ts                    # next-intl middleware
```

### Internationalization (i18n)
- **Supported locales**: en, zh, ja, es, pt, de, ru, ko, fr (9 languages)
- **Default locale**: en
- **Locale prefix strategy**: 'as-needed' (no prefix for default locale)
- **Translation files**: Located in `messages/` directory, keyed by namespace
- **Usage**: All text uses `next-intl` with translation keys from JSON files
- **Routing**: Middleware handles locale detection and routing

### Product-Specific Architecture
Each product directory contains:
- **layout.tsx**: Product-specific metadata (title, description, OpenGraph, Twitter Cards, structured data/JSON-LD)
- **page.tsx**: Main landing page with hero, features, how-it-works, screenshots, testimonials, pricing
- **data/**: Product configuration
  - `site-config.ts`: Product metadata (title, description, keywords, logo, stats)
  - `page-data.ts`: Page content (features, how-it-works, screenshots, testimonials, nav items)
- **components/**: Product-specific UI components
- **privacy/**, **terms/**: Legal pages with shared layouts

### Key Components
- **Navigation** (`app/components/Navigation.tsx`): Sticky header with mobile responsive menu using Lucide icons. Uses translation keys for i18n.
- **FeatureCard** (`app/components/FeatureCard.tsx`): Reusable card component for showcasing app features
- **UserAvatar** (`app/components/UserAvatar.tsx`): Avatar component with different size options
- **FontAwesomeIcon** (`app/components/FontAwesomeIcon.tsx`): Wrapper component for FontAwesome icons
- **Icon** (`app/components/Icon.tsx`): Component for Lucide React icons
- **SmoothScroll** (`app/components/SmoothScroll.tsx`): Client-side smooth scrolling
- **StructuredData** (`app/components/StructuredData.tsx`): JSON-LD schema for SEO
- **PerformanceTracker** (`app/components/PerformanceTracker.tsx`): Web Vitals tracking

### Data Management Pattern
The site uses a decentralized configuration approach where each product has its own data directory:
- Product-specific configs in `app/[locale]/{product}/data/`
- Each product has its own `site-config.ts` and `page-data.ts`
- Product page data uses translation keys for i18n support

### Styling
- **Tailwind CSS v4** with inline `@theme` configuration
- Custom utility classes in `globals.css`: `btn-purple-600`, `gradient-bg`, `hero-gradient`
- Custom animations: `float-animation`, `feature-card` hover effects
- **FontAwesome icons** for brand consistency (React integration)
- **Lucide React icons** for UI elements
- Responsive design with mobile-first approach
- Dark mode support via `prefers-color-scheme`

### SEO & Analytics
- **Sitemap**: Generated dynamically (see `SEO_GUIDE.md`)
- **Robots.txt**: Configured for search engines
- **Structured Data**: JSON-LD schemas for Organization, SoftwareApplication, WebSite, BreadcrumbList
- **Metadata**: Comprehensive metadata including OpenGraph, Twitter Cards, robots configuration
- **Analytics**: Vercel Analytics, Speed Insights, Umami analytics
- **Performance tracking**: Core Web Vitals monitoring

### Technologies
- **Next.js 16** with App Router and Turbopack
- **React 19** with Server Components
- **TypeScript 5**
- **next-intl** for internationalization
- **Tailwind CSS v4** (PostCSS-based)
- **@tailwindcss/postcss** v4
- **FontAwesome** (React integration)
- **Lucide React** icons
- **Vercel** Analytics & Speed Insights
- **react-compare-slider** (for before/after comparisons)
- **next-sitemap** for sitemap generation

### Content Sections (Standard Product Page Template)
Each product landing page includes:
- Hero section with app download CTA
- Features grid with icons
- How it works (step-by-step)
- App screenshots/gallery
- Pricing (varies by product)
- Customer testimonials
- Footer with links

### Path Aliases
Uses `@/*` path alias for imports from the root directory.

### Adding a New Product
When adding a new product:
1. Create directory: `app/[locale]/{new-product}/`
2. Add `layout.tsx` with product metadata and JSON-LD schemas
3. Add `page.tsx` following the template from existing products
4. Create `data/` subdirectory with `site-config.ts` and `page-data.ts`
5. Add product-specific components if needed
6. Add `privacy/` and `terms/` subdirectories
7. Update `sitemap.xml` with new product routes
8. Add translation keys to all `messages/*.json` files
9. Update root layout navigation if needed

### Important Files
- `next.config.ts`: Next.js configuration with image domains and turbopack
- `middleware.ts`: next-intl middleware for i18n routing
- `i18n/routing.ts`: Locale configuration and navigation helpers
- `messages/`: All translation files (must update all 9 languages when adding content)
- `SEO_GUIDE.md`: Comprehensive SEO optimization guide
- `globals.css`: Global styles, Tailwind config, custom utilities