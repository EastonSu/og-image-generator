'use client'

import { useState } from 'react'
import {
  Type,
  Palette,
  Code2,
  Layout,
  Sparkles,
  Image,
} from 'lucide-react'
import { ContentPanel } from '../panels/content-panel'
import { ThemePanel } from '../panels/theme-panel'
import { CodePanel } from '../panels/code-panel'
import { TemplatePanel } from '../panels/template-panel'
import { IconPanel } from '../panels/icon-panel'
import { StylePanel } from '../panels/style-panel'

type TabType = 'template' | 'content' | 'icon' | 'code' | 'theme' | 'style'

const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
  { id: 'template', label: 'Template', icon: <Layout size={18} /> },
  { id: 'content', label: 'Content', icon: <Type size={18} /> },
  { id: 'icon', label: 'Icon', icon: <Image size={18} /> },
  { id: 'code', label: 'Code', icon: <Code2 size={18} /> },
  { id: 'theme', label: 'Theme', icon: <Palette size={18} /> },
  { id: 'style', label: 'Style', icon: <Sparkles size={18} /> },
]

export function Sidebar() {
  const [activeTab, setActiveTab] = useState<TabType>('content')

  return (
    <aside className="w-80 bg-[var(--color-bg-secondary)] border-l border-[var(--color-border)] flex flex-col">
      {/* Tabs */}
      <div className="flex border-b border-[var(--color-border)]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors ${
              activeTab === tab.id
                ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'template' && <TemplatePanel />}
        {activeTab === 'content' && <ContentPanel />}
        {activeTab === 'icon' && <IconPanel />}
        {activeTab === 'code' && <CodePanel />}
        {activeTab === 'theme' && <ThemePanel />}
        {activeTab === 'style' && <StylePanel />}
      </div>
    </aside>
  )
}
