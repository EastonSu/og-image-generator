'use client'

import { Eye, EyeOff } from 'lucide-react'
import type { IconPosition } from '@/types'

interface PositionSelectorProps {
  value: IconPosition
  onChange: (position: IconPosition) => void
  className?: string
}

// 位置选项配置
const positions: { id: IconPosition; label: string; description: string }[] = [
  { id: 'hidden', label: 'No Icon', description: '不显示图标' },
  { id: 'above', label: 'Above Title', description: '图标在标题上方' },
  { id: 'inline-left', label: 'Left of Title', description: '图标在标题左侧' },
  { id: 'inline-right', label: 'Right of Title', description: '图标在标题右侧' },
  { id: 'below', label: 'Below Content', description: '图标在内容下方' },
]

export function GridSelector({ value, onChange, className = '' }: PositionSelectorProps) {
  return (
    <div 
      className={className}
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '6px',
        width: '100%',
      }}
    >
      {positions.map((pos) => {
        const isSelected = value === pos.id
        const isHidden = pos.id === 'hidden'
        
        return (
          <button
            key={pos.id}
            onClick={() => onChange(pos.id)}
            className="flex items-center gap-3 rounded-xl transition-all duration-200 text-left"
            style={{
              padding: '10px 14px',
              backgroundColor: isSelected ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
              color: isSelected ? 'white' : 'var(--color-text-secondary)',
            }}
          >
            {/* 位置示意图标 */}
            <div 
              className="flex items-center justify-center shrink-0"
              style={{ 
                width: '32px', 
                height: '24px',
                backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : 'var(--color-bg-hover)',
                borderRadius: '4px',
              }}
            >
              {isHidden ? (
                <EyeOff size={14} />
              ) : (
                <PositionIcon position={pos.id} isSelected={isSelected} />
              )}
            </div>
            
            {/* 标签 */}
            <span style={{ fontSize: '12px', fontWeight: isSelected ? 600 : 500 }}>
              {pos.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

// 位置示意小图标
function PositionIcon({ position, isSelected }: { position: IconPosition; isSelected: boolean }) {
  const dotColor = isSelected ? 'white' : 'var(--color-primary)'
  const lineColor = isSelected ? 'rgba(255,255,255,0.5)' : 'var(--color-text-disabled)'
  
  // 简化的布局示意
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'flex-start' }}>
      {position === 'above' && (
        <>
          <div style={{ width: '6px', height: '6px', borderRadius: '2px', backgroundColor: dotColor }} />
          <div style={{ width: '18px', height: '3px', borderRadius: '1px', backgroundColor: lineColor }} />
          <div style={{ width: '14px', height: '2px', borderRadius: '1px', backgroundColor: lineColor }} />
        </>
      )}
      {position === 'inline-left' && (
        <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '2px', backgroundColor: dotColor }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ width: '12px', height: '3px', borderRadius: '1px', backgroundColor: lineColor }} />
            <div style={{ width: '10px', height: '2px', borderRadius: '1px', backgroundColor: lineColor }} />
          </div>
        </div>
      )}
      {position === 'inline-right' && (
        <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ width: '12px', height: '3px', borderRadius: '1px', backgroundColor: lineColor }} />
            <div style={{ width: '10px', height: '2px', borderRadius: '1px', backgroundColor: lineColor }} />
          </div>
          <div style={{ width: '6px', height: '6px', borderRadius: '2px', backgroundColor: dotColor }} />
        </div>
      )}
      {position === 'below' && (
        <>
          <div style={{ width: '18px', height: '3px', borderRadius: '1px', backgroundColor: lineColor }} />
          <div style={{ width: '14px', height: '2px', borderRadius: '1px', backgroundColor: lineColor }} />
          <div style={{ width: '6px', height: '6px', borderRadius: '2px', backgroundColor: dotColor }} />
        </>
      )}
    </div>
  )
}

