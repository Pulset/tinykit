import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/sleepflow/terms';
  const alternates = buildLocaleAlternates(path, locale, ['en', 'zh']);
  const isZh = locale === 'zh';

  const title = isZh
    ? '用户协议（服务条款） - SleepFlow'
    : 'Terms of Service - SleepFlow';
  const description = isZh
    ? 'SleepFlow 用户协议与服务条款——涵盖 AI 声景生成、自动续期订阅规则、知识产权及用户权利义务说明。'
    : 'SleepFlow Terms of Service - The terms governing your use of the white noise and AI sound generation app, including subscriptions, auto-renewal, AI content, and user responsibilities.';

  return {
    title,
    description,
    keywords: isZh
      ? 'SleepFlow 服务条款, 用户协议, 自动续费规则, AI 音频条款'
      : 'terms of service, SleepFlow, white noise app terms, AI audio terms, subscription terms, auto-renewal',
    alternates,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${alternates.canonical}`,
      type: 'website',
    },
    twitter: {
      title,
      description,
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
