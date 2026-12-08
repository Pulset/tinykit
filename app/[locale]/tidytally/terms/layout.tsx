import { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/tidytally/terms';
  const canonicalPath = locale === 'en' ? path : `/${locale}${path}`;

  return {
    title: 'Terms of Service - TidyTally',
    description:
      'TidyTally Terms of Service - License terms, one-time Pro Lifetime purchase, offline operation, OCR & tax verification disclaimer, and user responsibilities for the macOS app.',
    keywords:
      'terms of service, TidyTally, EULA, macOS app terms, one-time purchase, invoice renamer terms, receipt organizer license',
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
      title: 'Terms of Service - TidyTally',
      description:
        'TidyTally Terms of Service - One-time Pro Lifetime unlock, offline operation, accuracy disclaimer, and Mac App Store terms.',
      url: `https://www.tinykit.app${canonicalPath}`,
      type: 'website',
    },
    twitter: {
      title: 'Terms of Service - TidyTally',
      description:
        'TidyTally Terms of Service - License terms, Pro Lifetime purchase, and user responsibilities.',
      card: 'summary',
    },
  };
}

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
