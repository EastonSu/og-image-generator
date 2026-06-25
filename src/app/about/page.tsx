import type { Metadata } from 'next'
import { Zap, CheckCircle, Sparkles, Palette, Code2, Share2, Mail } from 'lucide-react'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site'
import { SiteFooter, SiteHeader } from '@/components/layout/site-chrome'

export const metadata: Metadata = {
  title: 'About OG Image Generator',
  description: 'Learn about the open-source OG image generator from Easton Tools. Create beautiful social preview cards entirely in your browser.',
  alternates: {
    canonical: `${SITE_URL}/about/`,
  },
}

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-primary)' }}>
      <SiteHeader />

      <main style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Page Header */}
          <div style={{ marginBottom: '48px' }}>
            <h1
              style={{
                fontSize: '48px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '16px',
              }}
            >
              About OG Image Generator
            </h1>
            <p style={{ fontSize: '20px', color: 'var(--color-text-secondary)' }}>
              Open-source Open Graph image maker by Easton Tools
            </p>
          </div>

          {/* Mission Section */}
          <section
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: '16px',
              padding: '32px',
              marginBottom: '24px',
              border: '1px solid var(--color-border)',
            }}
          >
            <h2
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Zap size={24} style={{ color: 'var(--color-primary)' }} />
              Our Mission
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p style={{ fontSize: '18px', lineHeight: 1.7, color: 'var(--color-text-secondary)' }}>
                OG Image Generator helps developers and indie makers create <strong style={{ color: 'var(--color-text-primary)' }}>professional social sharing cards</strong> quickly, without any design skills.
              </p>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--color-text-secondary)' }}>
                We understand that developers want to focus on building great products, not wrestling with heavy design software. That&apos;s why we built OG Image Generator: a browser-based workflow for creating beautiful OG images by filling in a simple editor.
              </p>
            </div>
          </section>

          {/* What We Do */}
          <section
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: '16px',
              padding: '32px',
              marginBottom: '24px',
              border: '1px solid var(--color-border)',
            }}
          >
            <h2
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <CheckCircle size={24} style={{ color: '#22d3ee' }} />
              What We Do
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(204, 120, 92, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>1</span>
                </div>
                <div>
                  <h3 style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '8px' }}>
                    Developer-First Templates
                  </h3>
                  <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    8 professionally designed templates including Code Snippet, Minimalist, Split, Banner, Quote, Hero, Gradient Card, and Terminal. Each optimized for technical content.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(34, 211, 238, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span style={{ color: '#22d3ee', fontWeight: 700 }}>2</span>
                </div>
                <div>
                  <h3 style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '8px' }}>
                    Real-Time Preview
                  </h3>
                  <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    See your changes instantly with live preview for OG (1200×630), Twitter (1200×600), LinkedIn, and Square formats. What you see is what you get.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(168, 85, 247, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <span style={{ color: '#e8a55a', fontWeight: 700 }}>3</span>
                </div>
                <div>
                  <h3 style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '8px' }}>
                    Privacy-First Design
                  </h3>
                  <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    Everything runs in your browser. No server uploads, no accounts required, no tracking of your designs. Your content stays on your device.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Key Features */}
          <section
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: '16px',
              padding: '32px',
              marginBottom: '24px',
              border: '1px solid var(--color-border)',
            }}
          >
            <h2
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Sparkles size={24} style={{ color: '#22c55e' }} />
              Key Features
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '16px',
              }}
            >
              <div style={{ backgroundColor: 'var(--color-bg-tertiary)', borderRadius: '12px', padding: '20px' }}>
                <h3
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Code2 size={18} style={{ color: 'var(--color-primary)' }} />
                  Syntax Highlighting
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                  100+ programming languages supported with beautiful One Dark Pro theme
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-bg-tertiary)', borderRadius: '12px', padding: '20px' }}>
                <h3
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Palette size={18} style={{ color: '#22d3ee' }} />
                  2600+ Tech Icons
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                  Full Simple Icons library with instant search and brand colors
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-bg-tertiary)', borderRadius: '12px', padding: '20px' }}>
                <h3
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Share2 size={18} style={{ color: '#e8a55a' }} />
                  Shareable URLs
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                  Save and share your designs via URL. No signup needed.
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-bg-tertiary)', borderRadius: '12px', padding: '20px' }}>
                <h3
                  style={{
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Zap size={18} style={{ color: '#eab308' }} />
                  Export Options
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
                  Export as PNG, JPEG, or WebP with quality control
                </p>
              </div>
            </div>
          </section>

          {/* Technology Stack */}
          <section
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: '16px',
              padding: '32px',
              marginBottom: '24px',
              border: '1px solid var(--color-border)',
            }}
          >
            <h2
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Code2 size={24} style={{ color: '#f97316' }} />
              Built With
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Shiki', 'Zustand', 'Cloudflare Pages'].map(
                (tech) => (
                  <span
                    key={tech}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--color-bg-tertiary)',
                      color: 'var(--color-text-secondary)',
                      fontSize: '14px',
                    }}
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </section>

          {/* Contact */}
          <section
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: '16px',
              padding: '32px',
              marginBottom: '24px',
              border: '1px solid var(--color-border)',
            }}
          >
            <h2
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Mail size={24} style={{ color: '#ec4899' }} />
              Get in Touch
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
              Have questions, suggestions, or found a bug? We&apos;d love to hear from you!
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: '10px',
                backgroundColor: 'var(--color-primary)',
                color: '#fff',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <Mail size={18} />
              {CONTACT_EMAIL}
            </a>
          </section>

          {/* Open Source Note */}
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--color-text-muted)', fontSize: '14px' }}>
            <p>Built with care for the developer community</p>
            <p style={{ marginTop: '8px' }}>© {new Date().getFullYear()} Easton Tools OG Image Generator. Free to use.</p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
