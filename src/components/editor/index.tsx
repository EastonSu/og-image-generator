'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Canvas } from './canvas'
import { Toolbar } from './toolbar'
import { IconNav, type NavItemId } from './icon-nav'
import { Panel } from './panel'
import { ExportDialog } from '@/components/ui/export-dialog'
import { SocialPreviewDialog } from '@/components/ui/social-preview-dialog'
import { useEditorStore } from '@/store/editor'
import { useExport } from '@/hooks/use-export'
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts'
import { POPULAR_ICONS, THEME_PRESETS } from '@/lib/constants'
import { TEMPLATE_PRESETS } from '@/lib/template-presets'
import type { TemplateType, IconItem } from '@/types'

function isTemplateType(value: string | null): value is TemplateType {
  return !!value && Object.hasOwn(TEMPLATE_PRESETS, value)
}

function isThemePreset(value: string | null): value is string {
  return !!value && THEME_PRESETS.some((preset) => preset.id === value)
}

export function Editor() {
  const [activePanel, setActivePanel] = useState<NavItemId | null>('quick-start')
  const [isExportDialogOpen, setIsExportDialogOpen] = useState(false)
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false)
  const searchParams = useSearchParams()
  const { copyToClipboard } = useExport()

  // 从 Zustand store 获取 actions
  const setTemplate = useEditorStore(state => state.setTemplate)
  const setTitle = useEditorStore(state => state.setTitle)
  const setSubtitle = useEditorStore(state => state.setSubtitle)
  const setPrimaryIcon = useEditorStore(state => state.setPrimaryIcon)
  const applyPreset = useEditorStore(state => state.applyPreset)

  const handleExport = () => {
    setIsExportDialogOpen(true)
  }

  const handlePreview = () => {
    setIsPreviewDialogOpen(true)
  }

  // 全局快捷键
  useKeyboardShortcuts({
    onExport: handleExport,
    onCopy: copyToClipboard,
    onEscape: () => {
      if (isExportDialogOpen) {
        setIsExportDialogOpen(false)
      } else if (isPreviewDialogOpen) {
        setIsPreviewDialogOpen(false)
      } else if (activePanel) {
        setActivePanel(null)
      }
    },
  })

  // 读取 URL 参数并应用到编辑器
  useEffect(() => {
    const template = searchParams.get('template')
    const theme = searchParams.get('theme')
    const title = searchParams.get('title')
    const subtitle = searchParams.get('subtitle')
    const iconSlug = searchParams.get('icon')

    let hasParams = false

    if (isTemplateType(template)) {
      setTemplate(template)
      hasParams = true
    }

    if (isThemePreset(theme)) {
      applyPreset(theme)
      hasParams = true
    }

    if (title) {
      setTitle(title)
      hasParams = true
    }

    if (subtitle) {
      setSubtitle(subtitle)
      hasParams = true
    }

    if (iconSlug) {
      // 从 POPULAR_ICONS 查找匹配的图标
      const icon = POPULAR_ICONS.find(i => i.slug === iconSlug)
      if (icon) {
        const iconItem: IconItem = {
          id: icon.id,
          name: icon.name,
          slug: icon.slug,
          color: icon.color,
        }
        setPrimaryIcon(iconItem)
        hasParams = true
      }
    }

    // 如果有参数，关闭 quick-start 面板，显示画布
    if (hasParams) {
      setActivePanel(null)
    }
  }, [searchParams, setTemplate, applyPreset, setTitle, setSubtitle, setPrimaryIcon])

  return (
    <div className="editor-workbench flex h-screen flex-col overflow-hidden">
      {/* 顶部工具栏 */}
      <Toolbar onExportClick={handleExport} onPreviewClick={handlePreview} />

      {/* 主内容区 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧图标导航 */}
        <IconNav
          activeId={activePanel}
          onSelect={setActivePanel}
        />

        {/* 展开面板 */}
        <Panel
          activeId={activePanel}
          onClose={() => setActivePanel(null)}
          onExport={handleExport}
          onSwitchPanel={setActivePanel}
        />

        {/* 画布区域 - 完全居中 */}
        <div className="editor-canvas-stage flex-1 flex items-center justify-center p-8 overflow-auto">
          <Canvas />
        </div>
      </div>

      {/* Export Dialog - 统一管理 */}
      <ExportDialog
        isOpen={isExportDialogOpen}
        onClose={() => setIsExportDialogOpen(false)}
      />

      {/* Social Preview Dialog */}
      <SocialPreviewDialog
        isOpen={isPreviewDialogOpen}
        onClose={() => setIsPreviewDialogOpen(false)}
      />
    </div>
  )
}
