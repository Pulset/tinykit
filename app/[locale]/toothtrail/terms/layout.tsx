import { Metadata } from 'next';
import { buildLocaleAlternates, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const path = '/toothtrail/terms';
  const alternates = buildLocaleAlternates(path, locale, ['en', 'zh']);
  const isZh = locale === 'zh';

  const title = isZh
    ? '用户协议（服务条款） - ToothTrail'
    : 'Terms of Use (EULA) - ToothTrail';
  const description = isZh
    ? 'ToothTrail 用户协议与服务条款——涵盖非医疗诊断免责声明、Pro 买断与自动续期年订阅规则、本地与 iCloud 备份责任及 Apple App Store 条款。'
    : 'ToothTrail Terms of Use (EULA) — Terms governing your use of the ToothTrail iOS/iPadOS dental history app, including non-medical disclaimers, Lifetime Pro & auto-renewing Annual subscriptions, data backups, and Apple App Store terms.';

  return {
    title,
    description,
    keywords: isZh
      ? 'ToothTrail 用户协议, 服务条款, EULA, 非医疗免责声明, 自动续费规则, 买断版条款'
      : 'ToothTrail terms of use, EULA, terms of service, dental app disclaimer, auto-renewal terms, lifetime purchase terms',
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
