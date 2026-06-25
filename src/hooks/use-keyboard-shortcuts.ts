'use client'

import { useEffect, useCallback } from 'react'
import { useEditorStore, useTemporalStore } from '@/store/editor'

interface KeyboardShortcutsCallbacks {
  onExport?: () => void
  onCopy?: () => void
  onSave?: () => void
  onEscape?: () => void
  onTemplateChange?: (index: number) => void
}

/**
 * 全局快捷键 Hook
 *
 * 支持的快捷键:
 * - Cmd/Ctrl + Z: 撤销
 * - Cmd/Ctrl + Shift + Z: 重做
 * - Cmd/Ctrl + E: 导出
 * - Cmd/Ctrl + Shift + C: 复制到剪贴板
 * - Cmd/Ctrl + S: 保存 (预留)
 * - Escape: 关闭面板/对话框
 * - Cmd/Ctrl + 1-5: 切换模板
 */
export function useKeyboardShortcuts(callbacks: KeyboardShortcutsCallbacks) {
  const { undo, redo, pastStates, futureStates } = useTemporalStore((state) => state)
  const setTemplate = useEditorStore((state) => state.setTemplate)

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
    const modifier = isMac ? event.metaKey : event.ctrlKey
    const isShift = event.shiftKey

    // Escape - 关闭面板/对话框
    if (event.key === 'Escape') {
      event.preventDefault()
      callbacks.onEscape?.()
      return
    }

    // 需要 modifier 的快捷键
    if (!modifier) return

    switch (event.key.toLowerCase()) {
      // Cmd/Ctrl + Z - 撤销
      case 'z':
        if (!isShift && pastStates.length > 0) {
          event.preventDefault()
          undo()
        } else if (isShift && futureStates.length > 0) {
          // Cmd/Ctrl + Shift + Z - 重做
          event.preventDefault()
          redo()
        }
        break

      // Cmd/Ctrl + E - 导出
      case 'e':
        event.preventDefault()
        callbacks.onExport?.()
        break

      // Cmd/Ctrl + Shift + C - 复制到剪贴板
      case 'c':
        if (isShift) {
          event.preventDefault()
          callbacks.onCopy?.()
        }
        break

      // Cmd/Ctrl + S - 保存 (阻止默认行为)
      case 's':
        event.preventDefault()
        callbacks.onSave?.()
        break

      // Cmd/Ctrl + 1-5 - 切换模板
      case '1':
        event.preventDefault()
        setTemplate('code-snippet')
        callbacks.onTemplateChange?.(0)
        break
      case '2':
        event.preventDefault()
        setTemplate('minimalist')
        callbacks.onTemplateChange?.(1)
        break
      case '3':
        event.preventDefault()
        setTemplate('split')
        callbacks.onTemplateChange?.(2)
        break
      case '4':
        event.preventDefault()
        setTemplate('banner')
        callbacks.onTemplateChange?.(3)
        break
      case '5':
        event.preventDefault()
        setTemplate('quote')
        callbacks.onTemplateChange?.(4)
        break
    }
  }, [callbacks, undo, redo, pastStates.length, futureStates.length, setTemplate])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
}

/**
 * 获取快捷键显示文本
 */
export function getShortcutText(shortcut: string): string {
  const isMac = typeof navigator !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0
  const modifier = isMac ? '⌘' : 'Ctrl+'

  return shortcut.replace('Cmd', modifier).replace('Ctrl+', modifier)
}
