import Link from 'next/link'
import Image from 'next/image'

interface EastonBrandProps {
  href?: string
  compact?: boolean
  label?: string
}

export function EastonBrand({
  href = '/',
  compact = false,
  label = 'Easton Tools',
}: EastonBrandProps) {
  const markSize = compact ? 30 : 36

  return (
    <Link
      href={href}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '8px' : '10px',
        color: 'var(--color-text-primary)',
        textDecoration: 'none',
      }}
      aria-label={label}
    >
      <Image
        src="/assets/brand/easton-tools-mark.png"
        alt=""
        width={markSize}
        height={markSize}
        aria-hidden="true"
        style={{ objectFit: 'contain', flexShrink: 0 }}
      />
      <span
        style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: compact ? '20px' : '24px',
          fontWeight: 500,
          letterSpacing: 0,
          lineHeight: 1,
        }}
      >
        {label}
      </span>
    </Link>
  )
}
