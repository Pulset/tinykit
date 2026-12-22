import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/ai-hairstyle-studio/terms';
  const alternates = buildLocaleAlternates(path, locale, ['en']);

  return {
    title: 'Terms of Service - AI Hairstyle Studio',
    description:
      'AI Hairstyle Studio Terms of Service - Legal terms and conditions for using AI Hairstyle Studio iOS application. Free download with in-app purchases, privacy protection, virtual hairstyle try-on.',
    keywords:
      'terms of service, ai hairstyle, virtual hairstyle, hair try on, hair salon app, ios app terms, user agreement, hairstyle simulator',
    alternates,
    openGraph: {
      title: 'Terms of Service - AI Hairstyle Studio',
      description:
        'AI Hairstyle Studio Terms of Service - Legal terms and conditions for using AI Hairstyle Studio.',
      url: `${SITE_URL}${alternates.canonical}`,
      type: 'website',
    },
    twitter: {
      title: 'Terms of Service - AI Hairstyle Studio',
      description:
        'AI Hairstyle Studio Terms of Service - Legal terms and conditions.',
      card: 'summary',
    },
  };
}

export default function TermsAgreementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
