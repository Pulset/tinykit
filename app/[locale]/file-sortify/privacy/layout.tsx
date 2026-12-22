import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/file-sortify/privacy';
  const alternates = buildLocaleAlternates(path, locale, ['en']);

  return {
    title: 'Privacy Policy - File Sortify',
    description:
      'File Sortify Privacy Policy - Learn how we protect your data and privacy. No personal information collection, all data stored locally.',
    keywords: 'privacy policy, file sortify, data protection, mac app privacy',
    alternates,
    openGraph: {
      title: 'Privacy Policy - File Sortify',
      description:
        'File Sortify Privacy Policy - We never collect personal information. All data stays local on your Mac.',
      url: `${SITE_URL}${alternates.canonical}`,
      type: 'website',
    },
    twitter: {
      title: 'Privacy Policy - File Sortify',
      description:
        'File Sortify Privacy Policy - We never collect personal information. All data stays local on your Mac.',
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
