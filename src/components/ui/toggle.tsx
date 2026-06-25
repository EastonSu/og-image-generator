'use client'

import { useId } from 'react'

interface ToggleProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  description?: string
  className?: string
}

export function Toggle({
  label,
  checked,
  onChange,
  description,
  className = '',
}: ToggleProps) {
  const id = useId()

  return (
    <div className={className} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
      <div style={{ flex: 1 }}>
        <label
          htmlFor={id}
          style={{ fontSize: '13px', color: 'var(--color-text-secondary)', cursor: 'pointer' }}
        >
          {label}
        </label>
        {description && (
          <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
            {description}
          </p>
        )}
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          position: 'relative',
          width: '44px',
          height: '24px',
          borderRadius: '12px',
          backgroundColor: checked ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
          transition: 'background-color 200ms',
          flexShrink: 0,
          border: 'none',
          cursor: 'pointer',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '2px',
            left: checked ? '22px' : '2px',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: 'white',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            transition: 'left 200ms',
          }}
        />
      </button>
    </div>
  )
}
