import { ArrowLeft } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import PrivacyContentZh from './PrivacyContentZh';

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (locale === 'zh') {
    return <PrivacyContentZh />;
  }

  const [t, tFooter] = await Promise.all([
    getTranslations({ locale, namespace: 'Legal' }),
    getTranslations({ locale, namespace: 'ToothTrail.footer' }),
  ]);

  const showNotice = locale !== 'en';

  return (
    <div className='min-h-screen bg-[#F8F7F4] text-[#141923]'>
      <div className='max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8'>
        <div className='mb-4'>
          <Link
            href='/toothtrail'
            className='inline-flex items-center gap-2 text-sm font-medium text-[#2C6F94] hover:text-[#141923] transition-colors'
          >
            <ArrowLeft className='w-4 h-4' />
            <span>{tFooter('backHome')}</span>
          </Link>
        </div>

        <div className='bg-white rounded-2xl shadow-lg overflow-hidden border border-[#E5E2DB]'>
          {/* Header */}
          <div className='bg-gradient-to-r from-[#1E4F6B] via-[#2C6F94] to-[#3B8BB6] text-white p-6 sm:p-8 text-center'>
            <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-2'>
              ToothTrail Privacy Policy
            </h1>
            <p className='text-sm sm:text-base text-sky-100'>
              Effective Date: December 31, 2026 | Version: 1.0
            </p>
          </div>

          <div className='p-5 sm:p-8 md:p-12'>
            {/* Language Notice Banner for untranslated non-English locales */}
            {showNotice && (
              <div className='bg-amber-50 border-l-4 border-amber-400 p-4 mb-6 rounded-r-lg'>
                <p className='text-sm sm:text-base text-amber-800'>
                  {t('languageNotice')}
                </p>
              </div>
            )}

            {/* Controlling Language */}
            <div className='bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-6 rounded-r-lg'>
              <p className='text-sm sm:text-base text-emerald-800 leading-relaxed'>
                <strong>Controlling Language:</strong> This Privacy Policy is
                written in English. Any translation is provided for convenience
                only. In the event of any conflict or inconsistency between the
                English version and a translation, the English version shall
                govern.
              </p>
            </div>

            {/* Core Privacy Commitments */}
            <div className='bg-[#ECFDF5] border-l-4 border-[#2D8F63] p-4 sm:p-6 mb-6 rounded-r-lg'>
              <h2 className='text-sm sm:text-base font-semibold text-[#16573A] mb-3'>
                ToothTrail&apos;s Core Privacy Commitments:
              </h2>
              <ul className='space-y-2 list-disc list-inside text-sm sm:text-base text-[#16573A]'>
                <li>
                  <strong>Data Not Collected:</strong> Consistent with our Apple
                  App Store Privacy Label, we do not collect, transmit, sell, or
                  share your dental records, attachments, or personal data.
                </li>
                <li>
                  <strong>No account, no TinyKit cloud servers:</strong> Start
                  using the App immediately with zero registration and no
                  developer-operated backend storing your health entries.
                </li>
                <li>
                  <strong>On-device &amp; private iCloud only:</strong> Records
                  and attachments stay locally on your device and optionally
                  sync via your personal Apple iCloud container.
                </li>
                <li>
                  <strong>Zero ads &amp; zero tracking SDKs:</strong> The iOS /
                  iPadOS App contains no advertising SDKs, behavioral trackers,
                  or third-party analytics libraries.
                </li>
                <li>
                  <strong>Complete data sovereignty:</strong> Export a full
                  local <code>.json</code> backup (including attachments) or
                  delete all records inside the App at any time.
                </li>
              </ul>
            </div>

            {/* Non-Medical Notice */}
            <div className='bg-amber-50 border border-amber-200 p-4 mb-8 rounded-lg'>
              <p className='text-sm text-amber-900 leading-relaxed'>
                <strong>Important Notice:</strong> ToothTrail is intended for
                personal record-keeping only. It is <strong>not</strong> a
                medical device and does not provide medical advice, diagnosis,
                or treatment.
              </p>
            </div>

            <p className='text-gray-700 mb-10 leading-relaxed'>
              This Privacy Policy explains how <strong>ToothTrail</strong>{' '}
              (&quot;the App&quot;), developed and operated by{' '}
              <strong>TinyKit</strong> (&quot;we,&quot; &quot;us,&quot; or
              &quot;our&quot;), handles your information on iOS and iPadOS.
              Please read this Policy carefully before using the App.
            </p>

            {/* 1. Data We Do Not Collect */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                1. Data We Do Not Collect
              </h2>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                ToothTrail is architected on a strict{' '}
                <span className='bg-[#EBF4F9] text-[#1E4F6B] px-2 py-0.5 rounded font-semibold'>
                  zero-collection, privacy-first design
                </span>
                . TinyKit does <strong>not</strong> collect, access, store on
                our servers, sell, or share any of the following from the App:
              </p>
              <ul className='space-y-3 list-disc pl-6 text-gray-700'>
                <li>
                  <strong className='text-[#141923]'>
                    Dental &amp; Health Records:
                  </strong>{' '}
                  Treatment types, dates, tooth numbers, notes, dentist or
                  clinic names, treatment costs, currencies, or orthodontic
                  timelines you enter.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Attachments &amp; Media:
                  </strong>{' '}
                  Dental X-rays, receipts, implant warranty cards, photos, or
                  PDF documents you attach to records.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Personal Identity &amp; Contact Information:
                  </strong>{' '}
                  No user account is required, and the App does not ask for your
                  name, email address, phone number, or date of birth.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Analytics, Ads &amp; Device Identifiers:
                  </strong>{' '}
                  The App includes no third-party advertising networks,
                  analytics SDKs, cross-app tracking, location tracking, or
                  remote telemetry.
                </li>
              </ul>
            </section>

            {/* 2. Local Storage & Private iCloud Sync */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                2. Local Storage &amp; Optional Private iCloud Sync
              </h2>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                All dental records and attachments you create in ToothTrail are
                stored locally on your device using Apple&apos;s SwiftData
                storage framework, alongside simple local preferences
                (numbering standard, default currency, appearance mode, and
                onboarding completion).
              </p>

              <div className='overflow-x-auto mb-6'>
                <table className='w-full border-collapse text-sm'>
                  <thead>
                    <tr className='bg-[#F8F7F4]'>
                      <th className='border border-[#E5E2DB] px-4 py-3 text-left font-semibold text-[#141923]'>
                        Data Type
                      </th>
                      <th className='border border-[#E5E2DB] px-4 py-3 text-left font-semibold text-[#141923]'>
                        Where It Lives
                      </th>
                      <th className='border border-[#E5E2DB] px-4 py-3 text-left font-semibold text-[#141923]'>
                        Who Can Access It
                      </th>
                    </tr>
                  </thead>
                  <tbody className='text-gray-700'>
                    <tr>
                      <td className='border border-[#E5E2DB] px-4 py-3 font-medium text-[#141923]'>
                        Treatment Records &amp; Attachments
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        On-device SwiftData database &amp; your private Apple
                        iCloud container (
                        <code>iCloud.com.tinykit.toothtrail</code>)
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        Only you on your signed-in Apple devices. TinyKit has no
                        access to your private iCloud database.
                      </td>
                    </tr>
                    <tr className='bg-[#FAF9F6]'>
                      <td className='border border-[#E5E2DB] px-4 py-3 font-medium text-[#141923]'>
                        App Preferences
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        Local iOS UserDefaults (Universal/FDI numbering, default
                        currency, Light/Dark/System theme)
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        Stored solely on your device.
                      </td>
                    </tr>
                    <tr>
                      <td className='border border-[#E5E2DB] px-4 py-3 font-medium text-[#141923]'>
                        Temporary Export Files
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        App temporary sandbox directory when generating PDFs,
                        2.5D map images, or JSON backups
                      </td>
                      <td className='border border-[#E5E2DB] px-4 py-3'>
                        Created offline on-device and shared only to destinations
                        you explicitly pick in the iOS Share Sheet.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className='text-gray-700 leading-relaxed'>
                If you are signed in to iCloud on your device and iCloud is
                enabled for ToothTrail in iOS Settings, Apple&apos;s CloudKit
                automatically syncs your records across your own iPhone and iPad
                devices using your private iCloud database. If iCloud is signed
                out, disabled, or unavailable, ToothTrail continues working
                completely offline using local on-device storage. Apple&apos;s
                handling of iCloud data is governed by{' '}
                <a
                  href='https://www.apple.com/legal/privacy/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  Apple&apos;s Privacy Policy
                </a>
                .
              </p>
            </section>

            {/* 3. Device Permissions */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                3. Device Permissions
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                ToothTrail requests device permissions only when you actively
                invoke an optional feature:
              </p>
              <ul className='space-y-3 list-disc pl-6 text-gray-700'>
                <li>
                  <strong className='text-[#141923]'>Camera (Optional):</strong>{' '}
                  Used solely when you tap to capture a photo of a dental X-ray,
                  receipt, or implant warranty card to attach to your private
                  record. The App never accesses the camera in the background.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Photo Library &amp; Files Picker (System Pickers):
                  </strong>{' '}
                  When attaching existing images or PDFs, or restoring a local{' '}
                  <code>.json</code> backup, ToothTrail uses Apple&apos;s
                  privacy-preserving system pickers so the App receives access
                  only to the specific items you choose.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Silent CloudKit Sync Notifications:
                  </strong>{' '}
                  Standard iOS background remote-notification capability is
                  declared solely so Apple CloudKit can notify your devices to
                  sync private iCloud updates; ToothTrail never sends marketing
                  push notifications.
                </li>
              </ul>
            </section>

            {/* 4. Exports & Sharing */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                4. Exports &amp; User-Initiated Sharing
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                When you export a <strong>1-Page Dentist Summary PDF</strong>, a{' '}
                <strong>2.5D Map Share Card image</strong>, or a{' '}
                <strong>Full Local Backup (.json)</strong>, the file is rendered
                100% locally on your device. You control whether optional cost
                amounts or personal notes appear in exported outputs. Once you
                share a file via AirDrop, email, messaging apps, cloud drives,
                or printing, the recipient and chosen service handle that file
                under their own privacy practices.
              </p>
            </section>

            {/* 5. In-App Purchases & Apple Services */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                5. App Store Purchases &amp; Subscriptions
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                ToothTrail is distributed through the Apple App Store and offers
                optional In-App Purchases for <strong>ToothTrail Pro</strong>{' '}
                (a one-time <strong>Lifetime</strong> unlock or an auto-renewing{' '}
                <strong>Annual</strong> subscription with an optional free trial
                for eligible users). All billing, payment processing, free-trial
                eligibility, subscription management, Restore Purchases, and
                cryptographic receipt verification are handled directly by{' '}
                <strong>Apple Inc.</strong> via iOS StoreKit 2 frameworks.
                TinyKit never receives your Apple Account credentials, payment
                card details, or billing address.
              </p>
            </section>

            {/* 6. Support Emails & Website */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                6. Support Communications &amp; Marketing Website
              </h2>
              <ul className='space-y-3 list-disc pl-6 text-gray-700'>
                <li>
                  <strong className='text-[#141923]'>Support Emails:</strong>{' '}
                  If you voluntarily email us at{' '}
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                  >
                    support@tinykit.app
                  </a>
                  , we use your email address and message solely to respond to
                  your question or troubleshoot technical issues. Please do not
                  send unredacted personal dental X-rays, health records, or
                  sensitive medical information by email. You may request
                  deletion of your support correspondence at any time.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Website (www.tinykit.app):
                  </strong>{' '}
                  When you browse our website in a web browser, our hosting and
                  privacy-focused, cookie-free aggregated analytics (Vercel
                  Analytics, Vercel Speed Insights, and Umami) may record
                  anonymous page-view and performance metrics. These website
                  metrics are completely separate from, and do not exist in, the
                  ToothTrail iOS / iPadOS App.
                </li>
              </ul>
            </section>

            {/* 7. International Data Transfers */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                7. International Data Transfers
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                Because TinyKit does not collect or store your App data on our
                servers, using ToothTrail involves{' '}
                <strong>no data transfers to TinyKit</strong>. Any optional
                iCloud synchronization or App Store purchase processing is
                handled directly by Apple Inc. according to Apple&apos;s
                regional privacy and data residency terms.
              </p>
            </section>

            {/* 8. Your Rights & Data Deletion */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                8. Your Privacy Rights &amp; Deleting Your Data
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                Because your dental records reside solely on your device and
                your private iCloud account, you have direct, immediate control:
              </p>
              <ul className='space-y-2 list-disc pl-6 text-gray-700 mb-6'>
                <li>
                  <strong>Delete Individual Records or All Data:</strong> Delete
                  any single treatment record and its attachments inside the
                  tooth detail screen, or clear all records via{' '}
                  <strong>Settings → Reset All Records</strong>.
                </li>
                <li>
                  <strong>Export Your Archive:</strong> Export a complete,
                  human-readable <code>.json</code> backup anytime via{' '}
                  <strong>Settings → Export Full Backup (.json)</strong>.
                </li>
                <li>
                  <strong>Disable or Remove iCloud Data:</strong> Manage iCloud
                  sync or delete ToothTrail&apos;s private iCloud data anytime
                  in iOS{' '}
                  <strong>
                    Settings → [Your Name] → iCloud → Manage Storage
                  </strong>
                  , or uninstall the App to remove local sandbox data.
                </li>
              </ul>
              <p className='text-gray-700 leading-relaxed'>
                <strong>
                  Regional Rights (GDPR, UK GDPR, CCPA/CPRA &amp; PIPL):
                </strong>{' '}
                We do not sell, rent, or share personal information for
                cross-context behavioral advertising. For any personal
                information you voluntarily provided via support email, you may
                exercise your rights to access, correct, export, or delete it by
                contacting{' '}
                <a
                  href='mailto:support@tinykit.app'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  support@tinykit.app
                </a>
                ; we will respond within 30 days.
              </p>
            </section>

            {/* 9. Children's Privacy */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                9. Children&apos;s Privacy
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                ToothTrail is designed for adult permanent dentition (32 adult
                teeth) and is not directed to children under 13 (or the minimum
                age of digital consent in your jurisdiction). We do not
                knowingly collect personal information from children. If you
                believe a child has sent us personal information via support
                email, please contact us and we will promptly delete it.
              </p>
            </section>

            {/* 10. Updates & Contact */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                10. Changes to This Policy &amp; Contact Us
              </h2>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                We may update this Privacy Policy from time to time to reflect
                App updates or legal requirements. When we do, we will revise
                the &quot;Effective Date&quot; and &quot;Last Updated&quot; date
                on this page.
              </p>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                If you have questions about this Privacy Policy or our privacy
                practices, please contact us:
              </p>
              <ul className='space-y-2 text-gray-700'>
                <li>
                  <strong className='text-[#141923]'>Email:</strong>{' '}
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline ml-1'
                  >
                    support@tinykit.app
                  </a>
                </li>
                <li>
                  <strong className='text-[#141923]'>Developer:</strong>{' '}
                  <span className='ml-1'>TinyKit</span>
                </li>
                <li>
                  <strong className='text-[#141923]'>Related Policy:</strong>{' '}
                  <Link
                    href='/toothtrail/terms'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline ml-1'
                  >
                    Terms of Use (EULA)
                  </Link>
                </li>
              </ul>
            </section>

            {/* Footer */}
            <div className='text-center pt-8 border-t border-[#E5E2DB]'>
              <p className='text-gray-600 mb-2'>
                <strong>Last Updated:</strong> December 31, 2026
              </p>
              <p className='text-gray-600 mb-2'>
                <strong>Version:</strong> 1.0
              </p>
              <p className='text-gray-500 italic text-sm'>
                Thank you for trusting ToothTrail with your private dental
                history.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
