import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/file-sortify/terms';
  const alternates = buildLocaleAlternates(path, locale, ['en']);

  return {
    title: 'Terms of Service - File Sortify',
    description:
      'File Sortify Terms of Service - Free download on Mac App Store with optional $9.99 one-time Pro lifetime unlock, no subscriptions, 100% local offline operation.',
    keywords:
      'terms of service, tos, file sortify, license agreement, mac app terms, user agreement',
    alternates,
    openGraph: {
      title: 'Terms of Service - File Sortify',
      description:
        'File Sortify Terms of Service - Legal terms and conditions for using File Sortify. One-time purchase, lifetime access, complete privacy protection.',
      url: `${SITE_URL}${alternates.canonical}`,
      type: 'website',
    },
    twitter: {
      title: 'Terms of Service - File Sortify',
      description:
        'File Sortify Terms of Service - Legal terms and conditions for using File Sortify.',
      card: 'summary',
    },
  };
}

export default function UserAgreementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
