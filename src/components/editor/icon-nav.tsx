'use client'

import {
  Layout,
  Type,
  Image,
  Code2,
  Palette,
  Sparkles,
  Zap,
  Bookmark,
  type LucideIcon,
} from 'lucide-react'

export type NavItemId = 'quick-start' | 'template' | 'content' | 'icon' | 'code' | 'theme' | 'style' | 'presets'

interface NavItem {
  id: NavItemId
  icon: LucideIcon
  label: string
  group: 0 | 1 | 2 | 3 | 4  // 0 for quick-start (top), 4 for presets (bottom)
}

const NAV_ITEMS: NavItem[] = [
  { id: 'quick-start', icon: Zap, label: 'Quick Start', group: 0 },
  { id: 'template', icon: Layout, label: 'Templates', group: 1 },
  { id: 'content', icon: Type, label: 'Content', group: 1 },
  { id: 'icon', icon: Image, label: 'Icons', group: 2 },
  { id: 'code', icon: Code2, label: 'Code', group: 2 },
  { id: 'theme', icon: Palette, label: 'Theme', group: 3 },
  { id: 'style', icon: Sparkles, label: 'Style', group: 3 },
  { id: 'presets', icon: Bookmark, label: 'Presets', group: 4 },
]

interface IconNavProps {
  activeId: NavItemId | null
  onSelect: (id: NavItemId) => void
}

function GroupDivider() {
  return <div className="w-8 h-px bg-[var(--color-border)] my-2.5" />
}

export function IconNav({ activeId, onSelect }: IconNavProps) {
  let lastGroup = 0

  return (
    <nav className="w-[72px] bg-[var(--color-bg-secondary)] border-r border-[var(--color-border)] flex flex-col items-center py-5 gap-1.5">
      {NAV_ITEMS.map((item, index) => {
        const Icon = item.icon
        const isActive = activeId === item.id
        const showDivider = lastGroup !== 0 && item.group !== lastGroup
        lastGroup = item.group

        return (
          <div key={item.id} className="flex flex-col items-center">
            {showDivider && <GroupDivider />}
            <button
              onClick={() => onSelect(isActive ? (null as unknown as NavItemId) : item.id)}
              className="relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group"
              style={{
                backgroundColor: isActive ? 'rgba(204, 120, 92, 0.16)' : 'transparent',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                boxShadow: isActive ? 'inset 0 0 0 1px rgba(204, 120, 92, 0.2)' : 'none',
              }}
              title={item.label}
            >
              {/* Left accent indicator */}
              {isActive && (
                <span 
                  className="absolute left-0 top-1/2 rounded-r-full"
                  style={{
                    transform: 'translateY(-50%)',
                    width: '3px',
                    height: '24px',
                    backgroundColor: 'var(--color-primary)',
                  }}
                />
              )}

              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.75}
                className="transition-transform duration-200"
              />

              {/* Tooltip */}
              <span 
                className="absolute bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)] text-[13px] font-medium rounded-lg whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 shadow-2xl border border-[var(--color-border)] pointer-events-none"
                style={{ left: 'calc(100% + 16px)', padding: '8px 14px' }}
              >
                {item.label}
                {/* Arrow */}
                <span 
                  className="absolute bg-[var(--color-bg-elevated)] border-l border-b border-[var(--color-border)]"
                  style={{ left: '-5px', top: '50%', transform: 'translateY(-50%) rotate(45deg)', width: '10px', height: '10px' }}
                />
              </span>
            </button>
          </div>
        )
      })}
    </nav>
  )
}
