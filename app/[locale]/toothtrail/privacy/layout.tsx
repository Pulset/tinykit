import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/toothtrail/privacy';
  const alternates = buildLocaleAlternates(path, locale, ['en', 'zh']);
  const isZh = locale === 'zh';

  const title = isZh
    ? '隐私政策 - ToothTrail'
    : 'Privacy Policy - ToothTrail';
  const description = isZh
    ? 'ToothTrail 隐私政策——了解 ToothTrail 如何在零账号、零自建服务器、不收集个人数据的前提下，仅在本机与你的私人 iCloud 中安全保护个人牙齿治疗记录。'
    : 'ToothTrail Privacy Policy — Learn how ToothTrail protects your personal dental history with zero data collection, no account required, local storage, and optional private iCloud sync.';

  return {
    title,
    description,
    keywords: isZh
      ? 'ToothTrail 隐私政策, 电子牙历隐私, 不收集数据, 私人 iCloud 同步, 牙科记录隐私'
      : 'ToothTrail privacy policy, dental history app privacy, data not collected, private iCloud dental chart, iOS health privacy',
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
