import { ArrowLeft } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import TermsContentZh from './TermsContentZh';

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (locale === 'zh') {
    return <TermsContentZh />;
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
              ToothTrail Terms of Use (EULA)
            </h1>
            <p className='text-sm sm:text-base text-sky-100'>
              Effective Date: December 31, 2026 | Version: 1.0
            </p>
          </div>

          <div className='p-5 sm:p-8 md:p-12'>
            {/* Language Notice Banner */}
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
                <strong>Controlling Language:</strong> These Terms of Use
                (&quot;Terms&quot;) are written in English. Any translation is
                provided for convenience only. In the event of any conflict or
                inconsistency between the English version and a translation, the
                English version shall govern.
              </p>
            </div>

            {/* Welcome */}
            <div className='bg-[#EBF4F9] border-l-4 border-[#2C6F94] p-5 mb-10 rounded-r-lg'>
              <p className='text-sm sm:text-base text-[#1E4F6B] leading-relaxed'>
                Welcome to <strong>ToothTrail</strong> (&quot;the
                Application&quot; or &quot;the App&quot;), developed and
                operated by <strong>TinyKit</strong> (&quot;we,&quot;
                &quot;us,&quot; or &quot;our&quot;). Please read these Terms
                carefully before downloading, installing, or using the
                Application. By downloading, installing, or using ToothTrail,
                you agree to be bound by these Terms. If you do not agree, do
                not use and uninstall the Application.
              </p>
            </div>

            {/* 1. Acceptance & Modifications */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                1. Acceptance &amp; Modifications
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  By downloading, installing, or using ToothTrail, you confirm
                  that you have read, understood, and accepted these Terms and
                  our{' '}
                  <Link
                    href='/toothtrail/privacy'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                  >
                    Privacy Policy
                  </Link>
                  .
                </li>
                <li>
                  We may revise these Terms from time to time due to legal
                  requirements, Apple App Store policy changes, or product
                  updates. Updated Terms take effect when posted on this page
                  with a revised &quot;Effective Date.&quot; Continuing to use
                  the App after changes take effect constitutes your acceptance
                  of the revised Terms.
                </li>
              </ol>
            </section>

            {/* 2. Description of the Application */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                2. Description of the Application
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                ToothTrail is a personal 2.5D dental history organizer for
                iPhone and iPad (requiring iOS 17.0 / iPadOS 17.0 or later)
                designed to help individuals keep track of treatments across
                their 32 permanent adult teeth. Core features include:
              </p>
              <ul className='space-y-2 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  Interactive 2.5D dental arch map with full-mouth and
                  Upper/Lower focus views across 9 visual treatment states;
                </li>
                <li>
                  Treatment logging with exact, month-only, or year-only dates,
                  optional notes, clinic names, spend tracking, and photo/PDF
                  attachments (up to 5 per record);
                </li>
                <li>
                  Time Machine timeline playback and lossless switching between
                  Universal (#1–#32) and FDI (11–48) tooth numbering systems;
                </li>
                <li>
                  Offline generation of 1-page Dentist Summary PDFs, 2.5D map
                  share cards, and full local <code>.json</code> backup &amp;
                  restore packages, plus optional private iCloud sync.
                </li>
              </ul>
            </section>

            {/* 3. Medical & Non-Diagnostic Disclaimer */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                3. Medical &amp; Non-Diagnostic Disclaimer{' '}
                <span className='text-base font-normal text-amber-700'>
                  (Important)
                </span>
              </h2>
              <div className='bg-amber-50 border-l-4 border-amber-500 p-5 mb-6 rounded-r-lg'>
                <p className='text-sm sm:text-base text-amber-900 leading-relaxed'>
                  <strong>For Personal Record-Keeping Only:</strong> ToothTrail
                  is <strong>NOT</strong> a medical device, clinical diagnostic
                  system, electronic health record (EHR), or health insurance
                  tool, and it does <strong>not</strong> provide medical,
                  dental, or diagnostic advice, recommendations, or treatment.
                </p>
              </div>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>
                    Consult a Licensed Professional:
                  </strong>{' '}
                  Always seek the advice of a licensed dentist or other
                  qualified healthcare provider regarding any oral health
                  symptoms, conditions, diagnoses, or treatment choices. Never
                  disregard or delay professional dental care because of
                  information recorded or displayed in the App.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    User-Entered Information &amp; PDF Summaries:
                  </strong>{' '}
                  All tooth states, dates, notes, and exported Dentist Summary
                  PDFs reflect solely the information you manually enter. You
                  are solely responsible for verifying the accuracy and
                  completeness of your records and exported PDFs before sharing
                  them with any clinician or third party.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Not an Official Clinical Record:
                  </strong>{' '}
                  ToothTrail does not replace official dental charts, clinical
                  radiographs, or statutory medical documentation maintained by
                  your dental clinic.
                </li>
              </ol>
            </section>

            {/* 4. Free Tier, Pro Lifetime & Auto-Renewing Annual Subscription */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                4. Free Plan, Pro Lifetime &amp; Annual Subscriptions{' '}
                <span className='text-base font-normal text-amber-700'>
                  (Important)
                </span>
              </h2>

              <h3 className='text-lg sm:text-xl font-semibold text-[#141923] mb-3'>
                4.1 Free Plan &amp; Zero Data Lock-In
              </h3>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                ToothTrail is free to download. On the Free Plan, you can use
                the 2.5D interactive map, switch between Universal and FDI
                numbering, create up to <strong>5 treatment records</strong>,
                add <strong>1 photo or PDF attachment</strong>, preview Time
                Machine, export a watermarked 1-page Dentist PDF, sync via your
                private iCloud, and export/restore full local JSON backups.{' '}
                <strong>
                  Your existing logged records are never locked behind a
                  paywall:
                </strong>{' '}
                viewing, editing, deleting, and backing up records you already
                created remain available even without Pro or after canceling a
                subscription.
              </p>

              <h3 className='text-lg sm:text-xl font-semibold text-[#141923] mb-3'>
                4.2 ToothTrail Pro — Lifetime (One-Time Purchase)
              </h3>
              <ul className='space-y-2.5 list-disc pl-6 text-gray-700 mb-6 leading-relaxed'>
                <li>
                  <strong>Non-Consumable One-Time Purchase:</strong> ToothTrail
                  Pro Lifetime (<code>com.tinykit.toothtrail.pro.lifetime</code>
                  ) unlocks unlimited treatment records, unlimited photo/PDF
                  attachments, full Time Machine playback, clean watermark-free
                  Dentist PDFs, spend analytics, and 2.5D share cards with a
                  single payment and no recurring charges.
                </li>
                <li>
                  Exact pricing in your local currency is displayed in the App
                  Store purchase sheet before you confirm payment.
                </li>
              </ul>

              <h3 className='text-lg sm:text-xl font-semibold text-[#141923] mb-3'>
                4.3 ToothTrail Pro — Annual Auto-Renewing Subscription
              </h3>
              <ul className='space-y-2.5 list-disc pl-6 text-gray-700 mb-6 leading-relaxed'>
                <li>
                  <strong>Auto-Renewal:</strong> ToothTrail Pro Annual (
                  <code>com.tinykit.toothtrail.pro.annual</code>) is an
                  auto-renewing yearly subscription billed through your Apple
                  Account. Payment is charged to your Apple Account at
                  confirmation of purchase (or at the end of a free trial, if
                  applicable).
                </li>
                <li>
                  <strong>Free Trial (If Eligible):</strong> New eligible
                  subscribers may receive a 7-day free trial as shown on the
                  App Store purchase sheet. Unless canceled at least 24 hours
                  before the trial ends, the subscription automatically converts
                  to a paid annual subscription. Any unused portion of a free
                  trial is forfeited if you purchase a subscription or Lifetime
                  unlock where applicable under Apple&apos;s rules.
                </li>
                <li>
                  <strong>24-Hour Renewal Window &amp; Cancellation:</strong>{' '}
                  Your subscription automatically renews unless auto-renew is
                  turned off at least 24 hours before the end of the current
                  billing period. You can manage or cancel your subscription
                  anytime in iOS{' '}
                  <strong>
                    Settings → [Your Apple Account] → Subscriptions
                  </strong>
                  . After canceling, Pro access continues until the end of the
                  paid period.
                </li>
                <li>
                  <strong>Upgrading from Annual to Lifetime:</strong> Because
                  Apple treats Non-Consumable purchases (Lifetime) and
                  Auto-Renewing Subscriptions (Annual) separately, purchasing
                  Lifetime Pro does <em>not</em> automatically cancel an active
                  Annual subscription. If you purchase Lifetime Pro while an
                  Annual plan is active, please cancel your Annual auto-renewal
                  in Apple Subscriptions Settings to avoid future renewal
                  charges.
                </li>
              </ul>

              <h3 className='text-lg sm:text-xl font-semibold text-[#141923] mb-3'>
                4.4 Restore Purchases, Billing &amp; Refunds
              </h3>
              <p className='text-gray-700 leading-relaxed'>
                You can restore prior Pro purchases on eligible devices signed
                in to the same Apple Account using the &quot;Restore
                Purchases&quot; button inside the App. All billing, taxes,
                promotional codes, and refund requests are handled exclusively
                by Apple Inc. under the{' '}
                <a
                  href='https://www.apple.com/legal/internet-services/itunes/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  Apple Media Services Terms and Conditions
                </a>
                . TinyKit cannot process App Store refunds directly; to request
                a refund, please visit{' '}
                <a
                  href='https://reportaproblem.apple.com/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  reportaproblem.apple.com
                </a>
                .
              </p>
            </section>

            {/* 5. Local Storage, iCloud Sync & User Backups */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                5. Local Storage, iCloud Sync &amp; User Backups
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                Because ToothTrail stores data strictly on your device and
                optionally in your personal Apple iCloud container,{' '}
                <strong>
                  TinyKit has no copy of your records and cannot recover lost,
                  corrupted, or accidentally deleted data.
                </strong>
              </p>
              <ul className='space-y-2.5 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  You are responsible for maintaining periodic backups of
                  important dental records and attachments using the built-in{' '}
                  <strong>Export Full Backup (.json)</strong> feature and/or
                  verifying that your Apple iCloud storage has sufficient
                  available space.
                </li>
                <li>
                  Choosing &quot;Replace All Current Records&quot; during a
                  backup restore or tapping &quot;Reset All Records&quot;
                  permanently removes prior local records; please export a
                  backup first if you wish to preserve existing data.
                </li>
              </ul>
            </section>

            {/* 6. License Grant & Acceptable Use */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                6. License Grant &amp; Acceptable Use
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                Subject to your compliance with these Terms and the Apple Media
                Services Usage Rules, TinyKit grants you a limited,
                non-exclusive, non-transferable, non-sublicensable license to
                download, install, and run ToothTrail on Apple-branded iOS and
                iPadOS devices that you own or control for{' '}
                <strong>personal, non-commercial use</strong>.
              </p>
              <p className='text-gray-700 mb-3 leading-relaxed'>
                Except as expressly permitted by applicable law, you agree not
                to:
              </p>
              <ul className='space-y-2 list-disc pl-6 text-gray-700'>
                <li>
                  Copy, modify, translate, adapt, or create derivative works of
                  the Application or its 2.5D dental artwork;
                </li>
                <li>
                  Reverse engineer, decompile, disassemble, or attempt to
                  extract the source code of the Application;
                </li>
                <li>
                  Circumvent, tamper with, or disable App Store purchase
                  verification or feature entitlement checks;
                </li>
                <li>
                  Rent, lease, lend, sell, redistribute, or use the Application
                  as a commercial clinic EHR or multi-patient medical service;
                </li>
                <li>
                  Use the Application in violation of any applicable laws or
                  regulations.
                </li>
              </ul>
            </section>

            {/* 7. Intellectual Property */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                7. Intellectual Property
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>Our Ownership:</strong>{' '}
                  ToothTrail — including its source code, 2.5D tooth artwork,
                  icons, user interface, layouts, copy, and trademarks — is
                  owned by TinyKit and protected by applicable intellectual
                  property laws.
                </li>
                <li>
                  <strong className='text-[#141923]'>Your Content:</strong> You
                  retain 100% ownership and all rights to the dental records,
                  notes, photos, X-rays, receipts, exported PDFs, share cards,
                  and JSON backups you create or store in the App. TinyKit
                  claims no ownership or license over your personal records.
                </li>
              </ol>
            </section>

            {/* 8. Privacy */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                8. Privacy
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                ToothTrail is built for zero personal data collection. Please
                review our{' '}
                <Link
                  href='/toothtrail/privacy'
                  className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                >
                  Privacy Policy
                </Link>{' '}
                for full details on on-device storage, optional private iCloud
                sync, device permissions, and App Store purchases.
              </p>
            </section>

            {/* 9. Disclaimer of Warranties & Limitation of Liability */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                9. Disclaimer of Warranties &amp; Limitation of Liability
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>
                    Provided &quot;AS IS&quot;:
                  </strong>{' '}
                  To the maximum extent permitted by applicable law, the
                  Application is provided &quot;AS IS&quot; and &quot;AS
                  AVAILABLE,&quot; without warranties of any kind, whether
                  express, implied, or statutory, including implied warranties
                  of merchantability, fitness for a particular purpose,
                  accuracy, or non-infringement.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Limitation of Liability:
                  </strong>{' '}
                  To the maximum extent permitted by applicable law, TinyKit
                  shall not be liable for any indirect, incidental, special,
                  consequential, or punitive damages, or any health outcomes,
                  medical expenses, data loss, iCloud sync interruptions, or
                  inaccuracies in user-entered records arising from your use of
                  or inability to use the Application. To the extent permitted by
                  law, our total cumulative liability for any claim arising out
                  of these Terms or the Application shall not exceed the amount
                  you actually paid for ToothTrail Pro in the twelve (12) months
                  preceding the claim (or the Lifetime purchase price, if
                  higher).
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Non-Waivable Statutory Rights:
                  </strong>{' '}
                  Nothing in these Terms excludes or limits liability that
                  cannot be excluded or limited under mandatory applicable law
                  (including mandatory consumer protection statutes).
                </li>
              </ol>
            </section>

            {/* 10. Apple App Store Terms */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                10. Apple App Store Terms
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                Because you obtain ToothTrail from the Apple App Store, you and
                TinyKit acknowledge and agree that:
              </p>
              <ul className='space-y-3 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  These Terms are concluded solely between you and TinyKit, and{' '}
                  <strong>not with Apple Inc.</strong> TinyKit, not Apple, is
                  solely responsible for the Application and its content.
                </li>
                <li>
                  Apple has no obligation whatsoever to furnish any maintenance
                  or support services with respect to the Application.
                </li>
                <li>
                  In the event of any failure of the Application to conform to
                  any applicable warranty, you may notify Apple, and Apple will
                  refund the purchase price (if any) for the Application or
                  In-App Purchase; to the maximum extent permitted by applicable
                  law, Apple will have no other warranty obligation whatsoever
                  with respect to the Application.
                </li>
                <li>
                  TinyKit, not Apple, is responsible for addressing any claims
                  by you or any third party relating to the Application or your
                  possession and use of it, including product liability claims,
                  regulatory compliance claims, consumer protection or privacy
                  claims, and third-party intellectual property infringement
                  claims.
                </li>
                <li>
                  You represent and warrant that you are not located in a
                  country subject to a U.S. Government embargo or designated as
                  a &quot;terrorist supporting&quot; country, and that you are
                  not listed on any U.S. Government list of prohibited or
                  restricted parties.
                </li>
                <li>
                  Apple and Apple&apos;s subsidiaries are third-party
                  beneficiaries of these Terms, and upon your acceptance of
                  these Terms, Apple will have the right (and will be deemed to
                  have accepted the right) to enforce these Terms against you as
                  a third-party beneficiary.
                </li>
              </ul>
            </section>

            {/* 11. Support, Updates & Termination */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                11. Support, Updates &amp; Termination
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#141923]'>Technical Support:</strong>{' '}
                  We provide reasonable email support for App-related issues via{' '}
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#2C6F94] hover:text-[#1E4F6B] underline'
                  >
                    support@tinykit.app
                  </a>
                  . Support does not include dental, medical, or insurance
                  advisory services.
                </li>
                <li>
                  <strong className='text-[#141923]'>Updates:</strong> Bug
                  fixes, compatibility improvements, and updates are delivered
                  through the Apple App Store. Future iOS/iPadOS updates may
                  require updating the App or operating system.
                </li>
                <li>
                  <strong className='text-[#141923]'>Termination:</strong> You
                  may stop using and uninstall the App at any time. Your license
                  terminates automatically if you materially breach these Terms.
                </li>
              </ol>
            </section>

            {/* 12. Governing Law, General Provisions & Contact */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#141923] mb-6 border-b-2 border-[#2C6F94] pb-3'>
                12. Governing Law, General Provisions &amp; Contact Us
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 mb-6 leading-relaxed'>
                <li>
                  These Terms and any dispute arising out of or relating to the
                  Application shall be governed by the laws applicable at the
                  Operator&apos;s place of business, without regard to
                  conflict-of-laws principles. The parties shall first attempt
                  to resolve disputes amicably through good-faith negotiation;
                  if unresolved, disputes shall be submitted to the competent
                  court at the Operator&apos;s place of business.
                </li>
                <li>
                  <strong className='text-[#141923]'>
                    Consumer Protection:
                  </strong>{' '}
                  If you are a consumer and mandatory consumer protection laws
                  in your country or region grant you greater rights or require
                  local jurisdiction, those mandatory laws prevail to that
                  extent.
                </li>
                <li>
                  If any provision of these Terms is held invalid or
                  unenforceable, the remaining provisions remain in full force
                  and effect.
                </li>
              </ol>

              <p className='text-gray-700 mb-4 leading-relaxed'>
                If you have questions about these Terms, please contact us:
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
                  <strong className='text-[#141923]'>Operator:</strong>{' '}
                  <span className='ml-1'>TinyKit</span>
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
                Thank you for choosing ToothTrail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
