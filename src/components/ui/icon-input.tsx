'use client'

import { type LucideIcon } from 'lucide-react'

interface IconInputProps {
  icon?: LucideIcon
  label?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: 'text' | 'number' | 'date'
  min?: number
  max?: number
  className?: string
}

export function IconInput({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  min,
  max,
  className = '',
}: IconInputProps) {
  return (
    <div className={className}>
      {label && (
        <label
          style={{
            display: 'block',
            fontSize: '11px',
            fontWeight: 500,
            color: 'var(--color-text-secondary)',
            marginBottom: '6px',
            marginLeft: '2px',
          }}
        >
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {Icon && (
          <div
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              zIndex: 10,
              color: 'var(--color-text-muted)',
            }}
          >
            <Icon size={16} />
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          min={min}
          max={max}
          placeholder={placeholder}
          style={{
            width: '100%',
            height: '40px',
            paddingLeft: Icon ? '44px' : '14px',
            paddingRight: '14px',
            backgroundColor: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            color: 'var(--color-text-primary)',
            fontSize: '14px',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
        />
      </div>
    </div>
  )
}

// Textarea variant with icon
interface IconTextareaProps {
  icon?: LucideIcon
  label?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  className?: string
}

export function IconTextarea({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  className = '',
}: IconTextareaProps) {
  return (
    <div className={className}>
      {label && (
        <label
          style={{
            display: 'block',
            fontSize: '11px',
            fontWeight: 500,
            color: 'var(--color-text-secondary)',
            marginBottom: '6px',
            marginLeft: '2px',
          }}
        >
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {Icon && (
          <div
            style={{
              position: 'absolute',
              left: '14px',
              top: '12px',
              pointerEvents: 'none',
              zIndex: 10,
              color: 'var(--color-text-muted)',
            }}
          >
            <Icon size={16} />
          </div>
        )}
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          style={{
            width: '100%',
            paddingLeft: Icon ? '44px' : '14px',
            paddingRight: '14px',
            paddingTop: '10px',
            paddingBottom: '10px',
            backgroundColor: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            color: 'var(--color-text-primary)',
            fontSize: '14px',
            lineHeight: 1.6,
            resize: 'none',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
        />
      </div>
    </div>
  )
}
