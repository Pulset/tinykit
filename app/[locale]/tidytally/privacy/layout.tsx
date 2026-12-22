import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/tidytally/privacy';
  const alternates = buildLocaleAlternates(path, locale, ['en']);

  return {
    title: 'Privacy Policy - TidyTally',
    description:
      'TidyTally Privacy Policy - 100% offline macOS bill, receipt, and e-invoice organizer. Zero data collection, zero cloud uploads, and zero outgoing network connections for file processing.',
    keywords:
      'privacy policy, TidyTally, offline receipt renamer privacy, macOS invoice app privacy, e-invoice privacy, ZUGFeRD, XRechnung, data security',
    alternates,
    openGraph: {
      title: 'Privacy Policy - TidyTally',
      description:
        'TidyTally Privacy Policy - 100% offline document parsing, renaming, and Excel export on your Mac. Zero data collection and zero cloud uploads.',
      url: `${SITE_URL}${alternates.canonical}`,
      type: 'website',
    },
    twitter: {
      title: 'Privacy Policy - TidyTally',
      description:
        'TidyTally Privacy Policy - 100% offline macOS receipt & e-invoice utility with zero data collection.',
      card: 'summary',
    },
  };
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
