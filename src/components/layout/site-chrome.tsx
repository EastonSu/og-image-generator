import Link from 'next/link'
import type { CSSProperties } from 'react'
import { ExternalLink } from 'lucide-react'
import { EastonBrand } from '@/components/ui/easton-brand'
import { EASTONDEV_BLOG_URL, EASTON_TOOLS_URL, OFFICIAL_DEMO_URL } from '@/lib/site'

const navLinkStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '38px',
  padding: '8px 12px',
  borderRadius: '8px',
  color: 'var(--color-text-secondary)',
  fontSize: '14px',
  fontWeight: 700,
  textDecoration: 'none',
}

const externalLinkStyle: CSSProperties = {
  ...navLinkStyle,
  color: 'var(--color-text-primary)',
}

interface SiteHeaderProps {
  ctaHref?: string
  ctaLabel?: string
}

export function SiteHeader({
  ctaHref = OFFICIAL_DEMO_URL,
  ctaLabel = 'Explore Tools',
}: SiteHeaderProps) {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(24, 23, 21, 0.9)',
        borderBottom: '1px solid var(--color-border)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          flexWrap: 'wrap',
        }}
      >
        <EastonBrand href="/" />

        <nav
          aria-label="Primary"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            flexWrap: 'wrap',
          }}
        >
          <Link href="/explore/" style={navLinkStyle}>
            Templates
          </Link>
          <Link href="/about/" style={navLinkStyle}>
            About
          </Link>
          <a href={EASTON_TOOLS_URL} target="_blank" rel="noreferrer" style={externalLinkStyle}>
            Tools
          </a>
          <a href={EASTONDEV_BLOG_URL} target="_blank" rel="noreferrer" style={externalLinkStyle}>
            Blog
          </a>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <Link
            href="/editor/"
            style={{
              ...navLinkStyle,
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-bg-tertiary)',
              color: 'var(--color-text-primary)',
            }}
          >
            Open Generator
          </Link>
          <a
            href={ctaHref}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              minHeight: '40px',
              padding: '10px 16px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-primary)',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 800,
              textDecoration: 'none',
              boxShadow: '0 14px 28px rgba(204, 120, 92, 0.2)',
            }}
          >
            {ctaLabel}
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  const linkStyle: CSSProperties = {
    color: 'var(--color-text-secondary)',
    fontSize: '14px',
    textDecoration: 'none',
  }

  const mutedLinkStyle: CSSProperties = {
    color: 'var(--color-text-muted)',
    fontSize: '13px',
    textDecoration: 'none',
  }

  return (
    <footer
      style={{
        padding: '36px 24px',
        borderTop: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-bg-secondary)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '22px',
        }}
      >
        <EastonBrand compact />
        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '22px', justifyContent: 'center' }}>
          <Link href="/" style={linkStyle}>
            OG Image Generator
          </Link>
          <Link href="/explore/" style={linkStyle}>
            Templates
          </Link>
          <a href={OFFICIAL_DEMO_URL} target="_blank" rel="noreferrer" style={linkStyle}>
            Official Demo
          </a>
          <a href={EASTON_TOOLS_URL} target="_blank" rel="noreferrer" style={linkStyle}>
            More Tools
          </a>
          <a href={EASTONDEV_BLOG_URL} target="_blank" rel="noreferrer" style={linkStyle}>
            Blog
          </a>
        </nav>
        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '22px', justifyContent: 'center' }}>
          <Link href="/about/" style={mutedLinkStyle}>
            About
          </Link>
          <Link href="/terms/" style={mutedLinkStyle}>
            Terms
          </Link>
          <Link href="/privacy/" style={mutedLinkStyle}>
            Privacy
          </Link>
        </nav>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', textAlign: 'center' }}>
          © {new Date().getFullYear()} Easton Tools OG Image Generator. Open source and browser-only.
        </p>
      </div>
    </footer>
  )
}
