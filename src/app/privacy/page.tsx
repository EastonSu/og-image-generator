import type { Metadata } from 'next'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site'
import { SiteFooter, SiteHeader } from '@/components/layout/site-chrome'

const lastUpdated = 'June 24, 2026'

export const metadata: Metadata = {
  title: 'Privacy Policy | OG Image Generator',
  description: 'Privacy Policy for OG Image Generator - Learn how we collect, use, and protect your information.',
  alternates: {
    canonical: `${SITE_URL}/privacy/`,
  },
}

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-primary)' }}>
      <SiteHeader />

      <main style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1
            style={{
              fontSize: '36px',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              marginBottom: '8px',
            }}
          >
            Privacy Policy
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '48px' }}>
            Last updated: {lastUpdated}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Introduction */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                1. Introduction
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                OG Image Generator (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy
                explains how information is handled when you use our website at{' '}
                <a href={SITE_URL} style={{ color: 'var(--color-primary)' }}>
                  {SITE_URL}
                </a>.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                2. Information We Collect
              </h2>

              <h3 style={{ fontSize: '17px', fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '12px' }}>
                2.1 Automatically Collected Information
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
                The open-source version does not include analytics scripts and does not automatically collect
                usage data. Your browser may still send standard request information to your hosting provider,
                such as:
              </p>
              <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>Browser type and version</li>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>Operating system</li>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>Requested page URL and timestamp</li>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>Referring website address</li>
              </ul>

              <h3 style={{ fontSize: '17px', fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '12px' }}>
                2.2 Information You Provide
              </h3>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                Our OG image generator operates entirely in your browser.{' '}
                <strong style={{ color: 'var(--color-text-primary)' }}>
                  We do not collect, store, or transmit any content you input into the tool.
                </strong>{' '}
                All image generation happens client-side on your device. Your titles, code snippets, and design choices never leave your browser.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                3. Usage Tracking
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                OG Image Generator does not include third-party analytics, tag managers,
                or any other usage tracking script in this open-source version.
              </p>
            </section>

            {/* Cookies */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                4. Cookies
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
                OG Image Generator does not set analytics cookies. The app may use browser storage for local editor
                state, saved presets, and uploaded images:
              </p>
              <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>Local preferences:</strong> To remember your theme and settings preferences
                </li>
              </ul>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                You can control cookies through your browser settings. Disabling cookies may affect some
                functionality of the website.
              </p>
            </section>

            {/* Local Storage */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                5. Local Storage
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                We use your browser&apos;s local storage to save your design presets and editor preferences.
                This data is stored only on your device and is never transmitted to our servers.
                You can clear this data at any time by clearing your browser&apos;s local storage.
              </p>
            </section>

            {/* Third-Party Services */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                6. Third-Party Services
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                Our website may contain links to third-party services. When you click on these links and
                visit third-party sites, their privacy policies govern the collection and use of your
                information. We encourage you to review their privacy policies before providing any
                personal information.
              </p>
            </section>

            {/* Data Security */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                7. Data Security
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                We implement appropriate technical and organizational measures to protect the information
                we collect. Our website is served over HTTPS to ensure secure transmission of data.
                Since all image generation happens in your browser, your content is never exposed to
                server-side risks.
              </p>
            </section>

            {/* Data Retention */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                8. Data Retention
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                OG Image Generator does not retain analytics data because analytics are not collected. Design data,
                uploaded images, and presets stay in your browser unless you choose to clear them.
              </p>
            </section>

            {/* Your Rights */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                9. Your Rights
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
                Depending on your location, you may have certain rights regarding your personal information:
              </p>
              <ul style={{ paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>Right to access information we hold about you</li>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>Right to request deletion of your information</li>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>Right to clear local browser storage at any time</li>
                <li style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>Right to withdraw consent at any time</li>
              </ul>
            </section>

            {/* Children's Privacy */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                10. Children&apos;s Privacy
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                Our Service is not directed to individuals under the age of 13. We do not knowingly collect
                personal information from children under 13. If we become aware that we have collected
                personal information from a child under 13, we will take steps to delete such information.
              </p>
            </section>

            {/* Changes */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                11. Changes to This Policy
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                We may update this Privacy Policy from time to time. We will notify you of any changes by
                updating the &quot;Last updated&quot; date at the top of this page. We encourage you to review this
                Privacy Policy periodically.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                12. Contact Us
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'var(--color-primary)' }}>
                  {CONTACT_EMAIL}
                </a>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
