import { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/tidytally/privacy';
  const canonicalPath = locale === 'en' ? path : `/${locale}${path}`;

  return {
    title: 'Privacy Policy - TidyTally',
    description:
      'TidyTally Privacy Policy - 100% offline macOS bill, receipt, and e-invoice organizer. Zero data collection, zero cloud uploads, and zero outgoing network connections for file processing.',
    keywords:
      'privacy policy, TidyTally, offline receipt renamer privacy, macOS invoice app privacy, e-invoice privacy, ZUGFeRD, XRechnung, data security',
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: path,
        zh: `/zh${path}`,
        ja: `/ja${path}`,
        es: `/es${path}`,
        pt: `/pt${path}`,
        de: `/de${path}`,
        ru: `/ru${path}`,
        ko: `/ko${path}`,
        fr: `/fr${path}`,
        'x-default': path,
      },
    },
    openGraph: {
      title: 'Privacy Policy - TidyTally',
      description:
        'TidyTally Privacy Policy - 100% offline document parsing, renaming, and Excel export on your Mac. Zero data collection and zero cloud uploads.',
      url: `https://www.tinykit.app${canonicalPath}`,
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
