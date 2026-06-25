'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface SectionProps {
  title: string
  children: React.ReactNode
  collapsible?: boolean
  defaultOpen?: boolean
  className?: string
}

export function Section({
  title,
  children,
  collapsible = false,
  defaultOpen = true,
  className = '',
}: SectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {collapsible ? (
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '3px',
                height: '14px',
                backgroundColor: 'var(--color-primary)',
                borderRadius: '9999px',
                opacity: 0.7,
              }}
            />
            <h4
              style={{
                fontSize: '11px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--color-text-muted)',
              }}
            >
              {title}
            </h4>
          </div>
          <ChevronDown
            size={14}
            style={{
              color: 'var(--color-text-muted)',
              transition: 'transform 0.2s',
              transform: isOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
            }}
          />
        </button>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              width: '3px',
              height: '14px',
              backgroundColor: 'var(--color-primary)',
              borderRadius: '9999px',
              opacity: 0.6,
            }}
          />
          <h4
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--color-text-muted)',
            }}
          >
            {title}
          </h4>
        </div>
      )}

      {(!collapsible || isOpen) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>{children}</div>
      )}
    </div>
  )
}

// Divider component for separating sections
export function Divider({ className = '' }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        height: '1px',
        backgroundColor: 'var(--color-border)',
        opacity: 0.4,
        marginTop: '1px',
        marginBottom: '1px',
      }}
    />
  )
}
