import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Legal' });

  const showNotice = locale !== 'en';

  return (
    <div className='min-h-screen bg-[#F5F5F7] text-[#181C23]'>
      <div className='max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8'>
        <div className='bg-white rounded-2xl shadow-lg overflow-hidden border border-[#E2E4E9]'>
          {/* Header */}
          <div className='bg-gradient-to-r from-[#0058BC] to-[#2563EB] text-white p-6 sm:p-8 text-center'>
            <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-2'>
              Privacy Policy
            </h1>
            <p className='text-sm sm:text-base text-blue-100'>
              TidyTally is designed to keep your bills, receipts, and invoices
              100% private on your Mac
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
                <strong>Controlling Language:</strong> This Privacy Policy is
                written in English. Any translation is provided for convenience
                only. In the event of any conflict or inconsistency between the
                English version and a translation, the English version shall
                govern.
              </p>
            </div>

            {/* Core Privacy Commitments */}
            <div className='bg-[#ECFDF5] border-l-4 border-[#10B981] p-4 sm:p-6 mb-8 rounded-r-lg'>
              <h2 className='text-sm sm:text-base font-semibold text-[#065F46] mb-3'>
                TidyTally&apos;s Core Privacy Commitments:
              </h2>
              <ul className='space-y-2 list-disc list-inside text-sm sm:text-base text-[#065F46]'>
                <li>
                  <strong>Zero personal data collection:</strong> We do not
                  collect, transmit, sell, or share any personal or financial
                  information.
                </li>
                <li>
                  <strong>100% offline processing:</strong> All XML/OFD
                  parsing, PDF text extraction, Apple Vision OCR, duplicate
                  checks, Excel/CSV exports, and PDF merge printing run locally
                  on your Mac.
                </li>
                <li>
                  <strong>No outgoing network access:</strong> The macOS app is
                  sandboxed with outgoing network connections disabled; your
                  documents never leave your device.
                </li>
                <li>
                  <strong>No accounts, no cloud, no tracking:</strong> No login
                  required, no analytics SDKs, and no advertising trackers.
                </li>
                <li>
                  <strong>Full user control:</strong> You control every file and
                  folder TidyTally can access and can remove local app data at
                  any time.
                </li>
              </ul>
            </div>

            <p className='text-gray-700 mb-10 leading-relaxed'>
              This Privacy Policy explains how TidyTally (&quot;the App&quot;),
              developed and operated by TinyKit (&quot;we,&quot; &quot;us,&quot;
              or &quot;our&quot;), handles your files and information on macOS.
              Please read this Policy carefully before using the App.
            </p>

            {/* 1. Data We Do Not Collect */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                1. Data We Do Not Collect
              </h2>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                TidyTally is a native macOS desktop utility built on a strict{' '}
                <span className='bg-[#E8F2FF] text-[#003D82] px-2 py-0.5 rounded font-semibold'>
                  zero-collection, offline-first architecture
                </span>
                . Consistent with our Apple App Store Privacy Manifest, we do{' '}
                <strong>not</strong> collect, store on external servers, or
                track any of the following:
              </p>
              <ul className='space-y-3 list-disc pl-6 text-gray-700'>
                <li>
                  <strong className='text-[#181C23]'>
                    Document Contents &amp; Financial Records:
                  </strong>{' '}
                  We never upload, inspect, or transmit your PDFs, images,
                  scanned receipts, e-invoices (ZUGFeRD, Factur-X, XRechnung,
                  Peppol, Chinese OFD/XML), vendor names, amounts, tax figures,
                  or exported spreadsheets.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Personal Identification Information:
                  </strong>{' '}
                  We do not require account registration and do not collect your
                  name, email address, phone number, billing address, or tax
                  identifiers inside the App.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Analytics, Telemetry &amp; Usage Tracking:
                  </strong>{' '}
                  The App contains no third-party analytics SDKs, advertising
                  identifiers, behavioral tracking, or remote crash-reporting
                  services.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Device or Network Fingerprints:
                  </strong>{' '}
                  We do not collect your IP address, hardware identifiers, or
                  network activity from the App.
                </li>
              </ul>
            </section>

            {/* 2. How TidyTally Processes Your Files Locally */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                2. Local-Only File Processing &amp; Permissions
              </h2>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                TidyTally runs inside the macOS App Sandbox and operates with
                minimal system permissions:
              </p>
              <ul className='space-y-3 list-disc pl-6 text-gray-700 mb-6'>
                <li>
                  <strong className='text-[#181C23]'>
                    User-Selected File Access Only:
                  </strong>{' '}
                  TidyTally can only read or write files and folders that you
                  explicitly drag and drop into the window or select via the
                  macOS file picker.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    On-Device 3-Layer Parsing:
                  </strong>{' '}
                  Structured XML/OFD extraction, PDF vector text extraction
                  (Apple PDFKit), and optical character recognition (Apple
                  Vision framework) all run exclusively on your Mac&apos;s local
                  CPU/Apple Silicon without contacting any cloud AI or remote
                  server.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    No Outgoing Network Connections:
                  </strong>{' '}
                  The App&apos;s sandbox configuration disables direct outgoing
                  network connections. All document features work completely
                  offline, including when disconnected from the internet.
                </li>
              </ul>
            </section>

            {/* 3. Data Stored Locally on Your Mac */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                3. Data Stored Locally on Your Mac
              </h2>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                To provide a reliable desktop experience, TidyTally stores a
                small set of operational data{' '}
                <strong>strictly on your local Mac</strong> (never synced to our
                servers):
              </p>

              <div className='overflow-x-auto mb-6'>
                <table className='w-full border-collapse text-sm'>
                  <thead>
                    <tr className='bg-[#F5F5F7]'>
                      <th className='border border-[#E2E4E9] px-4 py-3 text-left font-semibold text-[#181C23]'>
                        Local Data Type
                      </th>
                      <th className='border border-[#E2E4E9] px-4 py-3 text-left font-semibold text-[#181C23]'>
                        Storage Location
                      </th>
                      <th className='border border-[#E2E4E9] px-4 py-3 text-left font-semibold text-[#181C23]'>
                        Purpose &amp; Retention
                      </th>
                    </tr>
                  </thead>
                  <tbody className='text-gray-700'>
                    <tr>
                      <td className='border border-[#E2E4E9] px-4 py-3 font-medium text-[#181C23]'>
                        App Preferences
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        macOS UserDefaults (sandbox container)
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        Stores your date recognition order, OCR language
                        settings, duplicate sensitivity, export columns, CSV
                        delimiter, paper size, selected template, and default
                        output folder bookmark.
                      </td>
                    </tr>
                    <tr className='bg-[#F7F7F9]'>
                      <td className='border border-[#E2E4E9] px-4 py-3 font-medium text-[#181C23]'>
                        Custom Naming Templates
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        Application Support/TidyTally/Templates.json
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        Saves custom filename token templates you create (Pro
                        feature) until you edit or delete them.
                      </td>
                    </tr>
                    <tr>
                      <td className='border border-[#E2E4E9] px-4 py-3 font-medium text-[#181C23]'>
                        Batch Undo Journal
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        Application Support/TidyTally/Journal/
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        Records source/destination paths, security-scoped folder
                        bookmarks, and file sizes/modification timestamps to
                        support safe one-click Undo across restarts.
                        Automatically keeps only the most recent{' '}
                        <strong>30 batches</strong> and prunes older records.
                      </td>
                    </tr>
                    <tr className='bg-[#F7F7F9]'>
                      <td className='border border-[#E2E4E9] px-4 py-3 font-medium text-[#181C23]'>
                        Free Quota Document Hashes
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        Local macOS Keychain
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        Stores up to <strong>5 irreversible SHA-256 hashes</strong>{' '}
                        to track the 5-document Free Plan quota locally. No
                        document contents, amounts, vendor names, or file paths
                        are stored in Keychain.
                      </td>
                    </tr>
                    <tr>
                      <td className='border border-[#E2E4E9] px-4 py-3 font-medium text-[#181C23]'>
                        Local Diagnostic Logs
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        macOS Unified Logging (OSLog)
                      </td>
                      <td className='border border-[#E2E4E9] px-4 py-3'>
                        Standard system-managed local logs with filenames marked
                        private; never uploaded to us.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className='text-sm text-gray-600 leading-relaxed'>
                <strong>Apple Required Reason APIs:</strong> In accordance with
                Apple&apos;s Privacy Manifest requirements, TidyTally declares
                access to <code>UserDefaults</code> (for saving your in-app
                preferences) and <code>FileTimestamp</code> (solely to verify
                whether a user-selected file has been modified outside the App
                before performing an Undo operation).
              </p>
            </section>

            {/* 4. In-App Purchases & Third-Party Components */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                4. Mac App Store Purchases &amp; Third-Party Components
              </h2>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                4.1 Apple Mac App Store &amp; StoreKit 2
              </h3>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                TidyTally is distributed through the Mac App Store and offers a
                single one-time Non-Consumable In-App Purchase (
                <strong>TidyTally Pro — Lifetime</strong>). All purchase
                transactions, receipt validation, Family Sharing, Ask to Buy,
                Restore Purchases, and optional App Store rating prompts are
                handled directly by <strong>Apple Inc.</strong> via macOS
                system frameworks (StoreKit 2). Receipt verification occurs
                locally on your device using Apple&apos;s cryptographic
                signatures. We do not receive your Apple ID, payment method, or
                personal billing details. Apple&apos;s processing of transaction
                data is governed by{' '}
                <a
                  href='https://www.apple.com/legal/privacy/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-[#0058BC] hover:text-blue-800 underline'
                >
                  Apple&apos;s Privacy Policy
                </a>
                .
              </p>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                4.2 Open-Source Libraries
              </h3>
              <p className='text-gray-700 leading-relaxed'>
                TidyTally uses the open-source <strong>ZIPFoundation</strong>{' '}
                library purely locally to read compressed <code>.ofd</code>{' '}
                e-invoice archives and generate <code>.xlsx</code> Excel files.
                It makes no network requests and collects no data.
              </p>
            </section>

            {/* 5. Website & Support Communications */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                5. Support Communications &amp; Website
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                This Privacy Policy applies primarily to the TidyTally macOS
                application. Please also note:
              </p>
              <ul className='space-y-3 list-disc pl-6 text-gray-700'>
                <li>
                  <strong className='text-[#181C23]'>Support Emails:</strong>{' '}
                  If you voluntarily email us at{' '}
                  <a
                    href='mailto:support@tinykit.app'
                    className='text-[#0058BC] hover:text-blue-800 underline'
                  >
                    support@tinykit.app
                  </a>
                  , we will use your email address and message content solely to
                  respond to your inquiry and provide technical support. Please
                  avoid sending sensitive unredacted tax or banking documents
                  unless strictly necessary for troubleshooting. You may ask us
                  to delete your support emails at any time.
                </li>
                <li>
                  <strong className='text-[#181C23]'>
                    Marketing Website (www.tinykit.app):
                  </strong>{' '}
                  When you visit our web pages (such as this Privacy Policy or
                  product pages) in a web browser, our website hosting and
                  privacy-focused aggregated web analytics (Vercel Analytics,
                  Vercel Speed Insights, and Umami) may process anonymous,
                  cookie-free page view and performance metrics. This website
                  analytics does not exist in, and is completely separate from,
                  the TidyTally macOS App.
                </li>
              </ul>
            </section>

            {/* 6. International Data Transfers */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                6. International Data Transfers
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                Because the TidyTally macOS App processes all documents locally
                on your Mac and does not transmit data to our servers, using the
                App involves <strong>no cross-border data transfers</strong> by
                us. Any purchase interactions with the Mac App Store are
                governed directly by Apple&apos;s privacy terms for your region.
              </p>
            </section>

            {/* 7. Your Rights & Deleting Local Data */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                7. Your Privacy Rights &amp; Data Control
              </h2>
              <p className='text-gray-700 mb-6 leading-relaxed'>
                Because all application data stays on your Mac, you have direct
                control over it at all times:
              </p>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                7.1 Managing &amp; Deleting Local Data
              </h3>
              <ul className='space-y-2 list-disc pl-6 text-gray-700 mb-6'>
                <li>
                  <strong>Uninstall the App:</strong> Removing TidyTally and its
                  macOS sandbox container removes your local preferences,
                  templates, and Undo journal.
                </li>
                <li>
                  <strong>Revoke Folder Permissions:</strong> You can manage or
                  revoke file access permissions in macOS System Settings at any
                  time.
                </li>
                <li>
                  <strong>Keychain Free-Quota Entry:</strong> The local
                  Keychain item (<code>com.tinykit.tidytally.free-quota</code>)
                  persists across reinstallations so the 5-document free quota
                  is tracked accurately; you may inspect or delete it anytime
                  via macOS Keychain Access.
                </li>
              </ul>

              <h3 className='text-lg sm:text-xl font-semibold text-[#181C23] mb-3'>
                7.2 Regional Privacy Rights (GDPR / UK GDPR / CCPA / CPRA)
              </h3>
              <p className='text-gray-700 leading-relaxed'>
                If you are located in the European Economic Area (EEA), the
                United Kingdom, California, or other jurisdictions with data
                protection laws, you have rights to access, correct, export, or
                delete personal data held about you, and to opt out of the sale
                or sharing of personal data. TidyTally does{' '}
                <strong>not</strong> collect, sell, or share personal data from
                the App. For any personal information you have voluntarily sent
                us via support email, you may exercise any of these rights by
                contacting{' '}
                <a
                  href='mailto:support@tinykit.app'
                  className='text-[#0058BC] hover:text-blue-800 underline'
                >
                  support@tinykit.app
                </a>
                , and we will respond within 30 days.
              </p>
            </section>

            {/* 8. Children's Privacy */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                8. Children&apos;s Privacy
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                TidyTally is a productivity utility intended for managing bills,
                receipts, and invoices and is not directed to children under 13
                (or the minimum age of digital consent in your jurisdiction). We
                do not knowingly collect personal information from children. If
                you believe a child has emailed us personal information, please
                contact us and we will promptly delete it.
              </p>
            </section>

            {/* 9. Changes to This Policy */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                9. Changes to This Privacy Policy
              </h2>
              <p className='text-gray-700 leading-relaxed'>
                We may update this Privacy Policy from time to time to reflect
                changes in the App or applicable law. When we make updates, we
                will revise the &quot;Last Updated&quot; date at the bottom of
                this page. Any material changes affecting how data is handled
                will be highlighted clearly in the updated Policy and app
                release notes.
              </p>
            </section>

            {/* 10. Contact Us */}
            <section className='mb-12'>
              <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-[#181C23] mb-6 border-b-2 border-[#0058BC] pb-3'>
                10. Contact Us
              </h2>
              <p className='text-gray-700 mb-4 leading-relaxed'>
                If you have any questions or concerns about this Privacy Policy
                or TidyTally&apos;s privacy practices, please contact us:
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
                  <strong className='text-[#181C23]'>Developer:</strong>{' '}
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
                Thank you for trusting TidyTally with your local document
                workflow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
