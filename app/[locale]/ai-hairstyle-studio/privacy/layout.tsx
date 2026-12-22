import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/ai-hairstyle-studio/privacy';
  const alternates = buildLocaleAlternates(path, locale, ['en']);

  return {
    title: 'Privacy Policy - AI Hairstyle Studio',
    description:
      'AI Hairstyle Studio Privacy Policy - Learn how we protect your photos and personal data. Secure photo processing with transparent data usage.',
    keywords:
      'privacy policy, AI hairstyle studio, photo protection, mobile app privacy, data security',
    alternates,
    openGraph: {
      title: 'Privacy Policy - AI Hairstyle Studio',
      description:
        'AI Hairstyle Studio Privacy Policy - We protect your photos and personal information with industry-standard security measures.',
      url: `${SITE_URL}${alternates.canonical}`,
      type: 'website',
    },
    twitter: {
      title: 'Privacy Policy - AI Hairstyle Studio',
      description:
        'AI Hairstyle Studio Privacy Policy - Secure photo processing and transparent data usage for AI-powered hairstyle generation.',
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
