import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Legal' });

  const showNotice = locale !== 'en';
  const privacyHref =
    locale === 'en' ? '/tidytally/privacy' : `/${locale}/tidytally/privacy`;

  return (
    <div className='min-h-screen bg-[#F5F5F7] text-[#181C23]'>
      <div className='max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8'>
        <div className='bg-white rounded-2xl shadow-lg overflow-hidden border border-[#E2E4E9]'>
          {/* Header */}
          <div className='bg-gradient-to-r from-[#0058BC] to-[#2563EB] text-white p-6 sm:p-8 text-center'>
            <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-2'>
              TidyTally Terms of Service
            </h1>
            <p className='text-sm sm:text-base text-blue-100'>
              Effective Date: December 8, 2026 | Version: 1.0
            </p>
          </div>

          <div className='p-5 sm:p-8 md:p-12'>
            {/* Language Notice Banner - Show for non-English locales */}
            {showNotice && (
              <div className='bg-amber-50 border-l-4 border-amber-400 p-4 mb-6 rounded-r-lg'>
                <p className='text-sm sm:text-base text-amber-800'>
                  {t('languageNotice')}
                </p>
              </div>
            )}

            {/* Controlling Language */}
            <div className='bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-8 rounded-r-lg'>
              <p className='text-sm sm:text-base text-emerald-800 leading-relaxed'>
                <strong>Controlling Language:</strong> These Terms of Service
                (&quot;Terms&quot;) are written in English. Any translation is
                provided for convenience only. In the event of any conflict or
                inconsistency between the English version and a translation, the
                English version shall govern.
              </p>
            </div>

            {/* Welcome & Important Notice */}
            <div className='bg-[#E8F2FF] border-l-4 border-[#0058BC] p-5 mb-10 rounded-r-lg'>
              <p className='text-sm sm:text-base text-[#003D82] leading-relaxed'>
                Welcome to <strong>TidyTally</strong> (hereinafter referred to
                as &quot;the Application&quot; or &quot;the App&quot;), operated
                by <strong>TinyKit</strong> (&quot;we,&quot; &quot;us,&quot; or
                &quot;our&quot;). Please read these Terms carefully before
                downloading, installing, or using the Application. By
                downloading, installing, or using TidyTally, you agree to be
                bound by these Terms. If you do not agree, please do not use and
                uninstall the Application.
              </p>
            </div>

            {/* Section 1: Acceptance and Modifications */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                1. Acceptance &amp; Modifications
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  By downloading, installing, or using TidyTally, you confirm
                  that you have read, understood, and accepted these Terms and
                  our{' '}
                  <Link
                    href={privacyHref}
                    className='text-[#0058BC] hover:text-blue-800 underline'
                  >
                    Privacy Policy
                  </Link>
                  .
                </li>
                <li>
                  We may update these Terms from time to time to reflect legal
                  requirements, platform changes, or product updates. The
                  updated Terms take effect when posted on this page with an
                  updated &quot;Effective Date.&quot; Your continued use of the
                  Application after changes take effect constitutes your
                  acceptance of the revised Terms.
                </li>
              </ol>
            </section>

            {/* Section 2: Description of Service */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                2. Description of the Application
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                TidyTally is a 100% offline macOS desktop utility (requiring
                macOS 14.0 or later) designed to help individuals, freelancers,
                and businesses organize bills, receipts, and electronic invoices
                locally on their Mac. Core features include:
              </p>
              <ul className='space-y-2 list-disc pl-6 text-gray-700 mb-6'>
                <li>
                  <strong>Local Multi-Layer Document Parsing:</strong> On-device
                  reading of structured e-invoices (European EN 16931 /
                  XRechnung / Peppol / ZUGFeRD / Factur-X and Chinese OFD/XML),
                  PDF vector text extraction, and Apple Vision OCR for scanned
                  PDFs and images (JPG, PNG, HEIC, TIFF).
                </li>
                <li>
                  <strong>Visual Preview &amp; Duplicate Detection:</strong>{' '}
                  Document preview, readable e-invoice card rendering, and exact
                  or suspected duplicate detection.
                </li>
                <li>
                  <strong>Batch Renaming &amp; Folder Archiving:</strong>{' '}
                  Token-based file renaming, companion file pairing (e.g., PDF +
                  XML/OFD), Copy-to-Folder or In-Place Rename modes, and
                  local transaction-journal Undo (up to the 30 most recent
                  batches).
                </li>
                <li>
                  <strong>Export &amp; Merge Printing:</strong> Local Excel
                  (<code>.xlsx</code>) and CSV (<code>.csv</code>) summary
                  export, as well as 2-up and 4-up A4 / US Letter merge &amp;
                  print PDF generation.
                </li>
              </ul>
              <p className='text-gray-700 leading-relaxed'>
                All document processing runs completely locally on your Mac with
                no user account required and no cloud upload.
              </p>
            </section>

            {/* Section 3: Free Plan & Pro Lifetime Purchase */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                3. Free Plan &amp; Pro Lifetime Purchase
              </h2>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                3.1 Free Plan
              </h3>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                TidyTally is free to download from the Mac App Store. On the
                Free Plan, you may import, parse, preview, inspect duplicates,
                and edit extracted metadata for unlimited documents, and execute
                output actions (batch renaming/archiving, Excel/CSV export, or
                Merge &amp; Print PDF) for up to <strong>5 unique documents</strong>{' '}
                (excluding bundled sample files). Certain Pro features, such as
                saving custom naming templates and automatic folder archiving,
                require TidyTally Pro.
              </p>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                3.2 TidyTally Pro — Lifetime (One-Time Purchase)
              </h3>
              <ul className='space-y-3 list-disc pl-6 text-gray-700 mb-6'>
                <li>
                  <strong>One-Time Non-Consumable Purchase:</strong> TidyTally
                  Pro is offered as a single one-time In-App Purchase via the
                  Mac App Store—<strong>not a recurring subscription</strong>.
                  The exact price is displayed dynamically in the Mac App Store
                  in your local currency before you confirm payment.
                </li>
                <li>
                  <strong>Scope of Unlock:</strong> Purchasing TidyTally Pro
                  permanently unlocks unlimited batch renaming, folder
                  archiving, custom naming templates, unlimited Excel/CSV
                  export, and unlimited A4 / US Letter merge &amp; print PDF
                  generation across all <strong>v1.x</strong> releases of
                  TidyTally, with full offline use after purchase.
                </li>
                <li>
                  <strong>Family Sharing &amp; Restore Purchases:</strong>{' '}
                  TidyTally Pro supports Apple Family Sharing (subject to
                  Apple&apos;s Family Sharing rules) and can be restored on
                  other eligible Mac computers signed in with the same Apple
                  Account using the &quot;Restore Purchases&quot; button.
                </li>
              </ul>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                3.3 Billing, Refunds &amp; Promotional Offers
              </h3>
              <p className='text-gray-700 leading-relaxed'>
                All payments, taxes, promotional/offer codes, and refund
                requests are processed exclusively by Apple Inc. through the Mac
                App Store and are governed by the{' '}
                <a
                  href='https://www.apple.com/legal/internet-services/itunes/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#0058BC] hover:text-blue-800 underline'
                >
                  Apple Media Services Terms and Conditions
                </a>
                . Because Apple manages all billing directly, we cannot process
                refunds on Apple&apos;s behalf; to request a refund, please
                visit{' '}
                <a
                  href='https://reportaproblem.apple.com/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#0058BC] hover:text-blue-800 underline'
                >
                  reportaproblem.apple.com
                </a>
                .
              </p>
            </section>

            {/* Section 4: Financial, Tax & OCR Accuracy Disclaimer */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                4. Financial, Tax &amp; OCR Accuracy Disclaimer
              </h2>
              <div className='bg-amber-50 border-l-4 border-amber-500 p-5 mb-6 rounded-r-lg'>
                <p className='text-sm sm:text-base text-amber-900 leading-relaxed'>
                  <strong>Important Notice:</strong> TidyTally is a file
                  organization and document utility tool. It is{' '}
                  <strong>not</strong> accounting software, tax preparation
                  software, legal or tax advice, or an officially certified
                  e-invoice validation or fiscal archiving system (such as GoBD
                  or statutory tax-retention compliance software).
                </p>
              </div>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#181C23]'>
                    Automated Parsing &amp; OCR Limitations:
                  </strong>{' '}
                  Automated rule extraction and on-device OCR may occasionally
                  misread, omit, or misclassify dates, vendor names, currencies,
                  amounts, tax figures, or invoice numbers—especially on blurry
                  scans, low-contrast photos, handwritten receipts, or
                  non-standard layouts.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Mandatory User Verification:
                  </strong>{' '}
                  <strong>
                    You are solely responsible for reviewing and verifying all
                    extracted metadata, duplicate flags, renamed filenames,
                    exported Excel/CSV spreadsheets, totals, formulas, and
                    merged PDFs
                  </strong>{' '}
                  before submitting them for tax filings, bookkeeping, audits,
                  or expense reimbursements.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Statutory Record Retention:
                  </strong>{' '}
                  Certain tax laws require preserving original unmodified
                  electronic invoices (such as original XML, PDF, or OFD files).
                  You are solely responsible for complying with all bookkeeping
                  and document-retention laws applicable in your jurisdiction.
                </li>
              </ol>
            </section>

            {/* Section 5: File Safety, Backups & Undo */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                5. File Safety, Backups &amp; Undo Limitations
              </h2>
              <ul className='space-y-3 list-disc pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#181C23]'>
                    Backup Recommendation:
                  </strong>{' '}
                  Before running batch operations—especially when using{' '}
                  <strong>In-Place Rename</strong>—you should maintain a backup
                  copy of important financial documents and original e-invoices.
                  Using the default &quot;Copy to New Folder&quot; mode keeps
                  your original files untouched.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Undo Scope &amp; Safety Checks:
                  </strong>{' '}
                  TidyTally maintains a local Undo journal for up to the{' '}
                  <strong>30 most recent batches</strong>. To prevent accidental
                  overwrites, Undo automatically skips any file that has been
                  externally modified, moved, or whose original path is occupied
                  after the batch completed.
                </li>
                <li>
                  <strong className='text-[#181C23]'>User Responsibility:</strong>{' '}
                  You bear sole responsibility for reviewing rename previews and
                  output folder selections before executing batch operations.
                </li>
              </ul>
            </section>

            {/* Section 6: License Grant & Acceptable Use */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                6. License Grant &amp; Acceptable Use
              </h2>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                6.1 License Grant
              </h3>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                Subject to your compliance with these Terms and the Apple Media
                Services Terms and Conditions Usage Rules, TinyKit grants you a
                limited, non-exclusive, non-transferable, non-sublicensable
                license to download, install, and run TidyTally on Apple-branded
                macOS computers that you own or control, for your{' '}
                <strong>personal or internal business/professional use</strong>{' '}
                (such as organizing your own or your organization&apos;s bills,
                receipts, and invoices).
              </p>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                6.2 Restrictions
              </h3>
              <p className='text-gray-700 mb-3 leading-relaxed'>
                Except as expressly permitted by applicable law, you agree not
                to:
              </p>
              <ul className='space-y-2 list-disc pl-6 text-gray-700'>
                <li>
                  Copy, modify, translate, adapt, or create derivative works of
                  the Application;
                </li>
                <li>
                  Reverse engineer, decompile, disassemble, or attempt to
                  extract the source code of the Application;
                </li>
                <li>
                  Circumvent, disable, or tamper with the Application&apos;s
                  licensing checks, free-tier quota, or StoreKit purchase
                  verification;
                </li>
                <li>
                  Distribute, rent, lease, lend, sell, sublicense, or otherwise
                  make the Application available as a standalone commercial
                  service bureau to third parties;
                </li>
                <li>
                  Use the Application in violation of any applicable local,
                  national, or international laws or regulations.
                </li>
              </ul>
            </section>

            {/* Section 7: Intellectual Property */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                7. Intellectual Property
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#181C23]'>Our Ownership:</strong>{' '}
                  TidyTally, including its software code, user interface,
                  visual design, icons, built-in presets, documentation, and
                  trademarks, is owned by TinyKit and protected by applicable
                  intellectual property laws. Open-source components (such as
                  ZIPFoundation) remain subject to their respective licenses.
                </li>
                <li>
                  <strong className='text-[#181C23]'>Your Files:</strong> You
                  retain 100% ownership and all rights to your documents,
                  invoices, receipts, renamed files, exported Excel/CSV
                  spreadsheets, and merged PDFs. TinyKit claims no ownership or
                  license over your files.
                </li>
              </ol>
            </section>

            {/* Section 8: Privacy */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                8. Privacy
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                Your privacy is fundamental to TidyTally. All document parsing
                and file operations occur 100% locally on your Mac with zero
                data collection or cloud upload. Please review our{' '}
                <Link
                  href={privacyHref}
                  className='text-[#0058BC] hover:text-blue-800 underline'
                >
                  Privacy Policy
                </Link>{' '}
                for full details on local storage and Mac App Store purchases.
              </p>
            </section>

            {/* Section 9: Disclaimer of Warranties & Limitation of Liability */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                9. Disclaimer of Warranties &amp; Limitation of Liability
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#181C23]'>
                    Provided &quot;AS IS&quot;:
                  </strong>{' '}
                  To the maximum extent permitted by applicable law, the
                  Application is provided on an &quot;AS IS&quot; and &quot;AS
                  AVAILABLE&quot; basis, without warranties of any kind, whether
                  express, implied, or statutory, including implied warranties
                  of merchantability, fitness for a particular purpose,
                  accuracy, or non-infringement.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Limitation of Liability:
                  </strong>{' '}
                  To the maximum extent permitted by applicable law, TinyKit
                  shall not be liable for any indirect, incidental, special,
                  consequential, or punitive damages, or any loss of profits,
                  revenue, tax deductions, penalties, business interruption, or
                  data/file loss arising out of or relating to your use of or
                  inability to use the Application—including any OCR or parsing
                  inaccuracies or file renaming outcomes. To the extent
                  permitted by law, our total cumulative liability for any claim
                  arising from these Terms or the Application shall not exceed
                  the amount you actually paid for TidyTally Pro.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Non-Waivable Rights:
                  </strong>{' '}
                  Nothing in these Terms excludes or limits liability that
                  cannot be excluded or limited under applicable mandatory law
                  (such as liability for intent, gross negligence, or mandatory
                  consumer protection statutes).
                </li>
              </ol>
            </section>

            {/* Section 10: Apple App Store Terms */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                10. Apple Mac App Store Terms
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                Because you obtain TidyTally from the Apple Mac App Store, you
                and TinyKit acknowledge and agree that:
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
                  relating to the Application or your possession and use of it,
                  including product liability claims, legal/regulatory
                  compliance claims, consumer protection or privacy claims, and
                  third-party intellectual property infringement claims.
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

            {/* Section 11: Support, Updates & Termination */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                11. Support, Updates &amp; Termination
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  <strong className='text-[#181C23]'>Technical Support:</strong>{' '}
                  We provide reasonable email support for Application-related
                  issues via{' '}
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#0058BC] hover:text-blue-800 underline'
                  >
                    support@tinykit.app
                  </a>
                  . Support does not include accounting, tax, or bookkeeping
                  advisory services.
                </li>
                <li>
                  <strong className='text-[#181C23]'>Updates:</strong> Bug
                  fixes, compatibility improvements, and feature updates for
                  v1.x are delivered through the Mac App Store. Future macOS
                  changes may require updating the Application or operating
                  system.
                </li>
                <li>
                  <strong className='text-[#181C23]'>Termination:</strong> You
                  may stop using and uninstall the Application at any time. Your
                  license terminates automatically if you materially breach
                  these Terms, in which case you must cease using and delete all
                  copies of the Application.
                </li>
              </ol>
            </section>

            {/* Section 12: Governing Law & Dispute Resolution */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                12. Governing Law &amp; Dispute Resolution
              </h2>
              <ol className='space-y-4 list-decimal pl-6 text-gray-700 leading-relaxed'>
                <li>
                  These Terms and any dispute arising out of or relating to the
                  Application shall be governed by the laws applicable at the
                  Operator&apos;s place of business, without regard to
                  conflict-of-laws principles.
                </li>
                <li>
                  Both parties shall first attempt to resolve any dispute
                  amicably through good-faith negotiation. If negotiation fails,
                  either party may submit the dispute to the competent court at
                  the Operator&apos;s place of business.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Consumer Protection:
                  </strong>{' '}
                  If you are a consumer and mandatory consumer protection laws
                  in your country or region of residence grant you greater
                  rights or require local jurisdiction, those mandatory laws
                  shall prevail to that extent.
                </li>
              </ol>
            </section>

            {/* Section 13: General Provisions & Contact */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                13. General Provisions &amp; Contact Us
              </h2>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                These Terms, together with our Privacy Policy and the applicable
                Apple Media Services Terms and Conditions, constitute the entire
                agreement between you and TinyKit regarding TidyTally. If any
                provision of these Terms is held to be invalid or unenforceable,
                the remaining provisions shall remain in full force and effect.
              </p>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                If you have any questions about these Terms, please contact us:
              </p>
              <ul className='space-y-2 text-gray-700'>
                <li>
                  <strong className='text-[#181C23]'>Email:</strong>{' '}
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#0058BC] hover:text-blue-800 underline ml-1'
                  >
                    support@tinykit.app
                  </a>
                </li>
                <li>
                  <strong className='text-[#181C23]'>Operator:</strong>{' '}
                  <span className='ml-1'>TinyKit</span>
                </li>
              </ul>
            </section>

            {/* Footer */}
            <div className='text-center pt-8 border-t border-[#E2E4E9]'>
              <p className='text-gray-600 mb-2'>
                <strong>Last Updated:</strong> December 8, 2026
              </p>
              <p className='text-gray-600 mb-2'>
                <strong>Version:</strong> 1.0
              </p>
              <p className='text-gray-500 italic text-sm'>
                Thank you for choosing TidyTally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
