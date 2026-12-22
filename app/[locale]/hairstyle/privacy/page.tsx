import { permanentRedirect } from 'next/navigation';
import { routing } from '@/i18n/routing';

export default async function PrivacyRedirect({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  // Permanent redirect (308) preserving locale
  permanentRedirect(`${prefix}/ai-hairstyle-studio/privacy`);
}
