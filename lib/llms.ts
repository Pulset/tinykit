import enMessages from '@/messages/en.json';
import { productConfig as toothTrailConfig } from '@/app/[locale]/toothtrail/data/site-config';
import { productConfig as tidyTallyConfig } from '@/app/[locale]/tidytally/data/site-config';
import { productConfig as fileSortifyConfig } from '@/app/[locale]/file-sortify/data/site-config';
import { productConfig as aiHairstyleConfig } from '@/app/[locale]/ai-hairstyle-studio/data/site-config';
import { productConfig as sleepFlowConfig } from '@/app/[locale]/sleepflow/data/site-config';
import {
  ALL_LOCALES,
  getAppStoreUrl,
  SITE_URL,
  SUPPORT_EMAIL,
  TWITTER_URL,
} from './seo';

type IndexedRecord<T> = Record<string, T> | readonly T[];

function valuesOf<T>(input: IndexedRecord<T>): T[] {
  return Array.isArray(input) ? [...input] : Object.values(input);
}

function formatFaqSection(
  items: IndexedRecord<{ question: string; answer: string }>,
): string {
  return valuesOf(items)
    .map((item) => `#### ${item.question}\n${item.answer}`)
    .join('\n\n');
}

function formatBulletList(items: IndexedRecord<string>): string {
  return valuesOf(items)
    .map((line) => `- ${line}`)
    .join('\n');
}

export function buildLlmsTxt(): string {
  const { Index, ToothTrail, TidyTally, FileSortify, AIHairstyle, SleepFlow } =
    enMessages;

  return `# TinyKit

> TinyKit is an independent software studio building minimalist, practical, and privacy-respecting macOS and iOS apps with zero clutter.

- Website: ${SITE_URL}
- Support Email: ${SUPPORT_EMAIL}
- X / Twitter: ${TWITTER_URL}
- Supported Website Locales (${ALL_LOCALES.length}): ${ALL_LOCALES.join(', ')} (English at root; localized pages under \`/{locale}/...\`)
- Complete Reference for LLMs: ${SITE_URL}/llms-full.txt

## Products

- [ToothTrail](${SITE_URL}/toothtrail): Zero-data-collected 2.5D personal dental history map for iOS & iPadOS (17.0+). Track all 32 permanent teeth across 9 stacked treatment states, scrub your timeline with Time Machine, switch Universal (#1–#32) & FDI (11–48), and export a 1-page Dentist PDF or local JSON backup. Free (up to 5 records, forever readable/exportable); $24.99 one-time Lifetime Pro or $12.99/year Annual Pro (7-day free trial). App Store: ${getAppStoreUrl('toothtrail')}
- [TidyTally](${SITE_URL}/tidytally): 100% offline macOS (14.0+, Apple Silicon & Intel) bill, receipt, and e-invoice organizer (ZUGFeRD, XRechnung, Factur-X, China OFD/XML). Free to try on 5 real documents; $19.99 one-time Pro Lifetime unlock, no subscription. App Store: ${getAppStoreUrl('tidytally')}
- [File Sortify](${SITE_URL}/file-sortify): 100% local macOS (13.0+, Apple Silicon & Intel) automatic Downloads and folder organizer with dry-run Organize Preview, custom rules, 1-click undo, and real-time folder monitoring. Free (20 files/month + unlimited preview/undo/rules); $9.99 one-time Pro Lifetime unlock, no subscription. App Store: ${getAppStoreUrl('file-sortify')}
- [AI Hairstyle Studio](${SITE_URL}/ai-hairstyle-studio): iOS AI virtual haircut and hair color try-on app with AI Pick smart matching, 70+ women's and men's hairstyles, 30+ hair colors, side-by-side comparison, and HD salon export. Free preview with optional non-expiring credit packs or subscriptions. App Store: ${getAppStoreUrl('ai-hairstyle-studio')}
- [SleepFlow](${SITE_URL}/sleepflow): Ad-free, no-login iOS (17.6+, iPhone & iPad) white noise and AI ambient soundscape app with one-sentence AI loops, 21 built-in sounds (16 free offline), a 3-layer seamless mixer, and a gentle fade-out sleep timer. App Store: ${getAppStoreUrl('sleepflow')}
- [FateCharts](https://fatecharts.com): ${Index.fateChartsDesc}

## Product Summaries

- **ToothTrail (v${toothTrailConfig.version})**: ${ToothTrail.meta.jsonLdDescription}
- **TidyTally (v${tidyTallyConfig.version})**: ${TidyTally.meta.jsonLdDescription}
- **File Sortify (v${fileSortifyConfig.version})**: ${FileSortify.meta.jsonLdDescription}
- **AI Hairstyle Studio (v${aiHairstyleConfig.version})**: ${AIHairstyle.meta.jsonLdDescription}
- **SleepFlow (v${sleepFlowConfig.version})**: ${SleepFlow.meta.jsonLdDescription}

## Legal & Policies

- [ToothTrail Privacy Policy](${SITE_URL}/toothtrail/privacy)
- [ToothTrail Terms of Use](${SITE_URL}/toothtrail/terms)
- [TidyTally Privacy Policy](${SITE_URL}/tidytally/privacy)
- [TidyTally Terms of Service](${SITE_URL}/tidytally/terms)
- [File Sortify Privacy Policy](${SITE_URL}/file-sortify/privacy)
- [File Sortify Terms of Service](${SITE_URL}/file-sortify/terms)
- [AI Hairstyle Studio Privacy Policy](${SITE_URL}/ai-hairstyle-studio/privacy)
- [AI Hairstyle Studio Terms of Service](${SITE_URL}/ai-hairstyle-studio/terms)
- [SleepFlow Privacy Policy](${SITE_URL}/sleepflow/privacy)
- [SleepFlow Terms of Service](${SITE_URL}/sleepflow/terms)

## Optional

- [Full LLM Documentation](${SITE_URL}/llms-full.txt): Complete product specifications, feature lists, pricing breakdowns, comparison tables, and all FAQs.
- [XML Sitemap](${SITE_URL}/sitemap.xml): Canonical index of all localized URLs across ${ALL_LOCALES.length} languages.
`;
}

export function buildLlmsFullTxt(): string {
  const {
    Index,
    Metadata,
    ToothTrail,
    TidyTally,
    FileSortify,
    AIHairstyle,
    SleepFlow,
  } = enMessages;

  const toothTrailFeatures = valuesOf(ToothTrail.features.items)
    .map((item) => `- **${item.title}**: ${item.desc}`)
    .join('\n');

  const toothTrailStates = valuesOf(ToothTrail.states.items)
    .map((item) => `- **${item.label}**: ${item.desc}`)
    .join('\n');

  const toothTrailCompare = valuesOf(ToothTrail.privacy.compareRows)
    .map((row) => `| ${row.label} | ${row.ours} | ${row.others} |`)
    .join('\n');

  const tidyFeatures = valuesOf(TidyTally.features.items)
    .map((item) => `- **${item.title}**: ${item.desc}`)
    .join('\n');

  const tidyLayers = valuesOf(TidyTally.formats.layers)
    .map((layer) => `- **${layer.step} — ${layer.title}** (${layer.speed}): ${layer.desc}`)
    .join('\n');

  const tidyRegions = valuesOf(TidyTally.formats.regions)
    .map((region) => `- **${region.tag} (${region.title})**: ${region.desc}`)
    .join('\n');

  const tidyCompare = valuesOf(TidyTally.privacy.compareRows)
    .map((row) => `| ${row.label} | ${row.tidy} | ${row.cloud} |`)
    .join('\n');

  const fileSortifyFeatures = valuesOf(FileSortify.features.items)
    .map((item) => `- **${item.title}**: ${item.description}`)
    .join('\n');

  const fileSortifyCompare = valuesOf(FileSortify.privacy.compareRows)
    .map((row) => `| ${row.label} | ${row.ours} | ${row.theirs} |`)
    .join('\n');

  const hairstyleFeatures = valuesOf(AIHairstyle.features.items)
    .map((item) => `- **${item.title}**: ${item.description}`)
    .join('\n');

  const hairstyleSteps = valuesOf(AIHairstyle.howItWorks.steps)
    .map((step, i) => `${i + 1}. **${step.title}**: ${step.description}`)
    .join('\n');

  const sleepFlowFeatures = valuesOf(SleepFlow.features.items)
    .map((item) => `- **${item.title}**: ${item.description}`)
    .join('\n');

  const sleepFlowSounds = Object.values(SleepFlow.features.sounds).join(', ');

  return `# TinyKit — Full Product Reference for LLMs

> ${Metadata.description}

- Organization: TinyKit
- Website: ${SITE_URL}
- Support Email: ${SUPPORT_EMAIL}
- X / Twitter: ${TWITTER_URL}
- Supported Languages (${ALL_LOCALES.length}): ${ALL_LOCALES.join(', ')}
- Concise Index: ${SITE_URL}/llms.txt

## Product Matrix

| Product | Platform | Architecture / Privacy | Pricing Model | Official Page | App Store |
| --- | --- | --- | --- | --- | --- |
| ToothTrail | iOS 17.0+ (iPhone & iPad) | Zero data collected, on-device + private iCloud, no account | Free (5 records, forever readable) + $24.99 Lifetime or $12.99/yr Pro | ${SITE_URL}/toothtrail | ${getAppStoreUrl('toothtrail')} |
| TidyTally | macOS 14.0+ (Apple Silicon & Intel) | 100% offline on-device, outgoing network disabled, no account | Free (5 real docs) + $19.99 one-time Pro | ${SITE_URL}/tidytally | ${getAppStoreUrl('tidytally')} |
| File Sortify | macOS 13.0+ (Apple Silicon & Intel) | 100% local offline, macOS App Sandbox, no account | Free (20 files/mo) + $9.99 one-time Pro | ${SITE_URL}/file-sortify | ${getAppStoreUrl('file-sortify')} |
| AI Hairstyle Studio | iOS (iPhone) | Secure portrait processing, private deletable History | Free preview + credit packs or subscriptions | ${SITE_URL}/ai-hairstyle-studio | ${getAppStoreUrl('ai-hairstyle-studio')} |
| SleepFlow | iOS 17.6+ (iPhone & iPad) | Zero ads, no login required, built-in sounds work offline | Free (16 sounds + 3-layer mixer) + optional Premium | ${SITE_URL}/sleepflow | ${getAppStoreUrl('sleepflow')} |
| FateCharts | Web | Free Bazi chart calculator & AI readings | Free + web service | https://fatecharts.com | N/A |

---

## 0. ToothTrail

- **Tagline**: ${ToothTrail.meta.title}
- **URL**: ${SITE_URL}/toothtrail
- **App Store**: ${getAppStoreUrl('toothtrail')}
- **Platform**: iOS 17.0+ (iPhone & iPad)
- **Version**: ${toothTrailConfig.version}
- **Category**: HealthAndFitnessApplication (2.5D Personal Dental History Map)
- **Target Audience**: ${ToothTrail.meta.targetAudience}
- **Use Cases**: ${ToothTrail.meta.useCases}
- **Privacy Policy**: ${SITE_URL}/toothtrail/privacy
- **Terms of Use**: ${SITE_URL}/toothtrail/terms

### Summary
${ToothTrail.meta.jsonLdDescription}

### 9 Visual Treatment States
${toothTrailStates}

### Key Features
${toothTrailFeatures}

### Privacy & Comparison
| Dimension | ToothTrail | Typical Health / Dental Apps |
| --- | --- | --- |
${toothTrailCompare}

### Pricing
- **${ToothTrail.pricing.free.name} (${ToothTrail.pricing.free.price})** — ${ToothTrail.pricing.free.period}:
${formatBulletList(ToothTrail.pricing.free.features)}
- **${ToothTrail.pricing.lifetime.name} (${ToothTrail.pricing.lifetime.price})** — ${ToothTrail.pricing.lifetime.period}:
${formatBulletList(ToothTrail.pricing.lifetime.features)}
- **${ToothTrail.pricing.annual.name} (${ToothTrail.pricing.annual.price})** — ${ToothTrail.pricing.annual.period}:
${formatBulletList(ToothTrail.pricing.annual.features)}
- **Disclaimer**: ${ToothTrail.pricing.disclaimer}

### Frequently Asked Questions
${formatFaqSection(ToothTrail.faq.items)}

---

## 1. TidyTally

- **Tagline**: ${TidyTally.meta.title}
- **URL**: ${SITE_URL}/tidytally
- **App Store**: ${getAppStoreUrl('tidytally')}
- **Platform**: macOS 14.0 (Sonoma) or later, Apple Silicon & Intel
- **Version**: ${tidyTallyConfig.version}
- **Category**: UtilitiesApplication (Receipt, Bill & E-Invoice Organizer)
- **Privacy Policy**: ${SITE_URL}/tidytally/privacy
- **Terms of Service**: ${SITE_URL}/tidytally/terms

### Summary
${TidyTally.meta.jsonLdDescription}

### 3-Layer Local Parsing Engine
${tidyLayers}

### Regional Workflows
${tidyRegions}

### Key Features
${tidyFeatures}

### Privacy & Comparison vs. Cloud Receipt SaaS
| Dimension | TidyTally | Cloud SaaS Tools |
| --- | --- | --- |
${tidyCompare}

### Pricing
- **${TidyTally.pricing.free.name} (${TidyTally.pricing.free.price})** — ${TidyTally.pricing.free.period}:
${formatBulletList(TidyTally.pricing.free.features)}
- **${TidyTally.pricing.pro.name} (${TidyTally.pricing.pro.price})** — ${TidyTally.pricing.pro.period}:
${formatBulletList(TidyTally.pricing.pro.features)}

### Frequently Asked Questions
${formatFaqSection(TidyTally.faq.items)}

---

## 2. File Sortify

- **Tagline**: ${FileSortify.meta.title}
- **URL**: ${SITE_URL}/file-sortify
- **App Store**: ${getAppStoreUrl('file-sortify')}
- **Platform**: macOS 13.0 (Ventura) or later, Universal (Apple Silicon & Intel)
- **Version**: ${fileSortifyConfig.version}
- **Category**: UtilitiesApplication (Automatic File & Folder Organizer)
- **Target Audience**: ${FileSortify.meta.targetAudience}
- **Use Cases**: ${FileSortify.meta.useCases}
- **Privacy Policy**: ${SITE_URL}/file-sortify/privacy
- **Terms of Service**: ${SITE_URL}/file-sortify/terms

### Summary
${FileSortify.meta.jsonLdDescription}

### Key Features
${fileSortifyFeatures}

### Privacy & Comparison vs. Subscription Cleaners
| Dimension | File Sortify | Typical Subscriptions |
| --- | --- | --- |
${fileSortifyCompare}

### Pricing
- **${FileSortify.pricing.free.name} (${FileSortify.pricing.free.price})** — ${FileSortify.pricing.free.period}:
${formatBulletList(FileSortify.pricing.free.features)}
- **${FileSortify.pricing.pro.name} (${FileSortify.pricing.pro.price} ${FileSortify.pricing.pro.unit})** — ${FileSortify.pricing.pro.period}:
${formatBulletList(FileSortify.pricing.pro.features)}
- **Early Buyer Note**: ${FileSortify.pricing.legacyNoteBody}

### Frequently Asked Questions
${formatFaqSection(FileSortify.faq.items)}

---

## 3. AI Hairstyle Studio

- **Tagline**: ${AIHairstyle.meta.title}
- **URL**: ${SITE_URL}/ai-hairstyle-studio
- **App Store**: ${getAppStoreUrl('ai-hairstyle-studio')}
- **Platform**: iOS (iPhone)
- **Version**: ${aiHairstyleConfig.version}
- **Category**: LifestyleApplication (AI Virtual Haircut & Hair Color Try-On)
- **Target Audience**: ${AIHairstyle.meta.targetAudience}
- **Use Cases**: ${AIHairstyle.meta.useCases}
- **Privacy Policy**: ${SITE_URL}/ai-hairstyle-studio/privacy
- **Terms of Service**: ${SITE_URL}/ai-hairstyle-studio/terms

### Summary
${AIHairstyle.meta.jsonLdDescription}

### How It Works
${hairstyleSteps}

### Key Features
${hairstyleFeatures}

### Pricing
- **${AIHairstyle.pricing.free.name} (${AIHairstyle.pricing.free.priceLabel})** — ${AIHairstyle.pricing.free.desc}:
${formatBulletList(AIHairstyle.pricing.free.features)}
- **${AIHairstyle.pricing.credits.name} (${AIHairstyle.pricing.credits.priceLabel})** — ${AIHairstyle.pricing.credits.desc}:
${formatBulletList(AIHairstyle.pricing.credits.features)}
- **${AIHairstyle.pricing.subscription.name} (${AIHairstyle.pricing.subscription.priceLabel})** — ${AIHairstyle.pricing.subscription.desc}:
${formatBulletList(AIHairstyle.pricing.subscription.features)}

### Frequently Asked Questions
${formatFaqSection(AIHairstyle.faq.items)}

---

## 4. SleepFlow

- **Tagline**: ${SleepFlow.meta.title}
- **URL**: ${SITE_URL}/sleepflow
- **App Store**: ${getAppStoreUrl('sleepflow')}
- **Platform**: iOS 17.6+ (iPhone & iPad)
- **Version**: ${sleepFlowConfig.version}
- **Category**: HealthAndFitnessApplication (AI Sleep Sounds & White Noise Mixer)
- **Target Audience**: ${SleepFlow.meta.targetAudience}
- **Use Cases**: ${SleepFlow.meta.useCases}
- **Privacy Policy**: ${SITE_URL}/sleepflow/privacy
- **Terms of Service**: ${SITE_URL}/sleepflow/terms

### Summary
${SleepFlow.meta.jsonLdDescription}

### Key Features
${sleepFlowFeatures}

### 21 Built-In Curated Sounds
${SleepFlow.features.librarySubtitle}
Sounds: ${sleepFlowSounds}.

### Pricing
- **${SleepFlow.pricing.free.name} (${SleepFlow.pricing.free.priceLabel})** — ${SleepFlow.pricing.free.desc}:
${formatBulletList(SleepFlow.pricing.free.features)}
- **${SleepFlow.pricing.premium.name} (${SleepFlow.pricing.premium.priceLabel})** — ${SleepFlow.pricing.premium.desc}:
${formatBulletList(SleepFlow.pricing.premium.features)}
- **Disclaimer**: ${SleepFlow.pricing.disclaimer}

### Frequently Asked Questions
${formatFaqSection(SleepFlow.faq.items)}

---

## 5. FateCharts (Partner / External Web Product)

- **URL**: https://fatecharts.com
- **Summary**: ${Index.fateChartsDesc}
`;
}
