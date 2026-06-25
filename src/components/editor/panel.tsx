'use client'

import { useEffect, useState } from 'react'
import {
  X,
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
import { ContentPanel } from '../panels/content-panel'
import { ThemePanel } from '../panels/theme-panel'
import { CodePanel } from '../panels/code-panel'
import { TemplatePanel } from '../panels/template-panel'
import { IconPanel } from '../panels/icon-panel'
import { StylePanel } from '../panels/style-panel'
import { QuickStartPanel } from '../panels/quick-start-panel'
import { PresetsPanel } from '../panels/presets-panel'
import type { NavItemId } from './icon-nav'

interface PanelProps {
  activeId: NavItemId | null
  onClose: () => void
  onExport?: () => void
  onSwitchPanel?: (panelId: NavItemId) => void
}

const PANEL_CONFIG: Record<NavItemId, { title: string; icon: LucideIcon; description: string }> = {
  'quick-start': { title: 'Quick Start', icon: Zap, description: '4 steps to create' },
  template: { title: 'Templates', icon: Layout, description: 'Choose a layout' },
  content: { title: 'Content', icon: Type, description: 'Edit text content' },
  icon: { title: 'Icons', icon: Image, description: 'Add brand icons' },
  code: { title: 'Code Snippet', icon: Code2, description: 'Syntax highlighting' },
  theme: { title: 'Theme', icon: Palette, description: 'Colors & background' },
  style: { title: 'Style', icon: Sparkles, description: 'Typography & effects' },
  presets: { title: 'Presets', icon: Bookmark, description: 'Save & load designs' },
}

export function Panel({ activeId, onClose, onExport, onSwitchPanel }: PanelProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (activeId) {
      setShouldRender(true)
      setIsAnimating(true)
    } else {
      setIsAnimating(false)
      const timer = setTimeout(() => {
        setShouldRender(false)
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [activeId])

  if (!shouldRender || !activeId) return null

  const config = PANEL_CONFIG[activeId]
  const PanelIcon = config.icon

  return (
    <aside
      className={`
        w-[340px] bg-[var(--color-bg-secondary)] border-r border-[var(--color-border)]
        flex flex-col h-full overflow-hidden
        ${isAnimating ? 'panel-enter' : 'panel-exit'}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 h-16 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] shrink-0">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
            <PanelIcon size={20} className="text-[var(--color-primary)]" />
          </div>
          <div>
            <h2 className="font-semibold text-[15px] text-[var(--color-text-primary)]">
              {config.title}
            </h2>
            <p className="text-[11px] text-[var(--color-text-muted)]">
              {config.description}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-lg flex items-center justify-center
            text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)]
            transition-all duration-200 active:scale-95"
        >
          <X size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto panel-scroll" style={{ padding: '24px' }}>
        {activeId === 'quick-start' && <QuickStartPanel onClose={onClose} onExport={onExport || (() => {})} onSwitchPanel={onSwitchPanel} />}
        {activeId === 'template' && <TemplatePanel />}
        {activeId === 'content' && <ContentPanel />}
        {activeId === 'icon' && <IconPanel />}
        {activeId === 'code' && <CodePanel />}
        {activeId === 'theme' && <ThemePanel />}
        {activeId === 'style' && <StylePanel />}
        {activeId === 'presets' && <PresetsPanel />}
      </div>
    </aside>
  )
}

// Section 分组组件
interface SectionProps {
  title: string
  children: React.ReactNode
  className?: string
}

export function Section({ title, children, className = '' }: SectionProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
        {title}
      </h4>
      {children}
    </div>
  )
}
