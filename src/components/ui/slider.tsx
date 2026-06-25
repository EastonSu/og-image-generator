'use client'

import { useId } from 'react'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  onChange: (value: number) => void
  className?: string
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  className = '',
}: SliderProps) {
  const id = useId()
  const percentage = ((value - min) / (max - min)) * 100

  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {/* Label row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {label && (
          <label
            htmlFor={id}
            style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}
          >
            {label}
          </label>
        )}
        <span style={{ 
          fontSize: '13px', 
          fontWeight: 500, 
          color: 'var(--color-text-primary)',
          fontVariantNumeric: 'tabular-nums',
          marginLeft: 'auto'
        }}>
          {value}{unit}
        </span>
      </div>
      
      {/* Slider track */}
      <div style={{ position: 'relative', height: '20px', display: 'flex', alignItems: 'center' }}>
        {/* Background track */}
        <div style={{ 
          position: 'absolute',
          left: 0,
          right: 0,
          height: '6px',
          borderRadius: '3px',
          backgroundColor: 'var(--color-bg-tertiary)'
        }}>
          {/* Filled track */}
          <div style={{ 
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: `${percentage}%`,
            borderRadius: '3px',
            backgroundColor: 'var(--color-primary)'
          }} />
        </div>
        
        {/* Input range */}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            position: 'relative',
            width: '100%',
            height: '20px',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            zIndex: 10,
            WebkitAppearance: 'none',
            appearance: 'none',
          }}
        />
      </div>
    </div>
  )
}
