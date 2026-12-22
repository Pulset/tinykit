import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/sleepflow/privacy';
  const alternates = buildLocaleAlternates(path, locale, ['en', 'zh']);
  const isZh = locale === 'zh';

  const title = isZh
    ? '隐私政策 - SleepFlow'
    : 'Privacy Policy - SleepFlow';
  const description = isZh
    ? 'SleepFlow 隐私政策——了解我们如何在白噪音与 AI 声景生成服务中秉持最小必要原则收集、使用并保护您的个人信息。'
    : 'SleepFlow Privacy Policy - Learn how we collect, use, and protect your information when using the white noise and AI sound generation app. Data minimization, your rights, and international transfer details.';

  return {
    title,
    description,
    keywords: isZh
      ? 'SleepFlow 隐私政策, 白噪音隐私, AI 音频隐私, 个人信息保护'
      : 'privacy policy, SleepFlow, white noise app privacy, AI audio privacy, mobile app privacy, data security',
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

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
