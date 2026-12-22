import { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/sleepflow/terms';
  const canonicalPath = locale === 'en' ? path : `/${locale}${path}`;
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
      title,
      description,
      url: `https://www.tinykit.app${canonicalPath}`,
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
