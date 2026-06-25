'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Download, Copy, Undo2, Redo2, ChevronDown, Eye, RotateCcw, Compass } from 'lucide-react'
import { useEditorStore, useTemporalStore } from '@/store/editor'
import { useExport } from '@/hooks/use-export'
import { CANVAS_SIZES } from '@/lib/constants'
import { ConfirmDialog } from '../ui/confirm-dialog'
import { EastonBrand } from '../ui/easton-brand'

interface ToolbarProps {
  onExportClick: () => void
  onPreviewClick: () => void
}

export function Toolbar({ onExportClick, onPreviewClick }: ToolbarProps) {
  const { canvas, setCanvasSize, reset } = useEditorStore()
  const { undo, redo, pastStates, futureStates } = useTemporalStore((state) => state)
  const { copyToClipboard, isExporting } = useExport()
  const [isSizeDropdownOpen, setIsSizeDropdownOpen] = useState(false)
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const canUndo = pastStates.length > 0
  const canRedo = futureStates.length > 0

  // 点击外部关闭下拉菜单
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSizeDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const currentSize = CANVAS_SIZES[canvas.size]

  const handleReset = () => {
    reset()
    setIsResetDialogOpen(false)
  }

  return (
    <>
      <header className="h-14 bg-[var(--color-bg-primary)] border-b border-[var(--color-border)] flex items-center justify-between px-4">
        {/* 左侧 Logo + Explore + 撤销重做 */}
        <div className="flex items-center gap-4">
          <EastonBrand compact />
          <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--color-text-secondary)]">
            OG Image Generator
          </span>

          {/* Explore 链接 */}
          <Link
            href="/explore"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-colors text-sm font-medium"
            title="Explore tech templates"
          >
            <Compass size={15} />
            <span>Explore</span>
          </Link>

          {/* 分隔线 */}
          <div className="h-5 w-px bg-[var(--color-border)]" />

          {/* 撤销/重做/重置 - 调整间距 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            <button
              onClick={() => undo()}
              disabled={!canUndo}
              style={{
                padding: '6px',
                borderRadius: '6px',
                color: canUndo ? 'var(--color-text-secondary)' : 'var(--color-text-muted)',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: canUndo ? 'pointer' : 'not-allowed',
                opacity: canUndo ? 1 : 0.3,
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title="Undo (Cmd+Z)"
            >
              <Undo2 size={16} />
            </button>
            <button
              onClick={() => redo()}
              disabled={!canRedo}
              style={{
                padding: '6px',
                borderRadius: '6px',
                color: canRedo ? 'var(--color-text-secondary)' : 'var(--color-text-muted)',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: canRedo ? 'pointer' : 'not-allowed',
                opacity: canRedo ? 1 : 0.3,
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title="Redo (Cmd+Shift+Z)"
            >
              <Redo2 size={16} />
            </button>

            {/* 分隔点 */}
            <div style={{ width: '3px', height: '3px', borderRadius: '50%', backgroundColor: 'var(--color-border)', margin: '0 4px' }} />

            <button
              onClick={() => setIsResetDialogOpen(true)}
              style={{
                padding: '6px',
                borderRadius: '6px',
                color: 'var(--color-text-secondary)',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title="Reset to defaults"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          {/* 分隔线 */}
          <div className="h-5 w-px bg-[var(--color-border)]" />

          {/* 尺寸下拉选择器 */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setIsSizeDropdownOpen(!isSizeDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-bg-hover)] text-sm transition-colors"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <span className="text-[var(--color-text-primary)] font-medium">{currentSize.label.split(' ')[0]}</span>
              <span className="text-[var(--color-text-muted)]">
                {currentSize.width}×{currentSize.height}
              </span>
              <ChevronDown size={14} className="text-[var(--color-text-muted)] transition-transform" style={{ transform: isSizeDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>

            {/* 下拉菜单 */}
            {isSizeDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 py-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-xl shadow-xl z-50 min-w-[200px]">
                {(Object.keys(CANVAS_SIZES) as Array<keyof typeof CANVAS_SIZES>)
                  .filter((key) => key !== 'custom')
                  .map((key) => {
                    const isActive = canvas.size === key
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          setCanvasSize(key)
                          setIsSizeDropdownOpen(false)
                        }}
                        className="w-full flex items-center justify-between transition-colors"
                        style={{
                          padding: '10px 14px',
                          backgroundColor: isActive ? 'var(--color-primary)' : 'transparent',
                          color: isActive ? 'white' : 'var(--color-text-secondary)',
                        }}
                      >
                        <span style={{ fontWeight: isActive ? 600 : 500, fontSize: '13px' }}>
                          {CANVAS_SIZES[key].label.split(' ')[0]}
                        </span>
                        <span style={{
                          fontSize: '12px',
                          opacity: isActive ? 0.9 : 0.6,
                          fontFamily: 'monospace',
                        }}>
                          {CANVAS_SIZES[key].width} × {CANVAS_SIZES[key].height}
                        </span>
                      </button>
                    )
                  })}
              </div>
            )}
          </div>

          {/* 预览按钮 */}
          <button
            onClick={onPreviewClick}
            className="p-1.5 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-colors btn-icon"
            title="Social Preview"
          >
            <Eye size={16} />
          </button>
        </div>

        {/* 右侧：操作按钮 */}
        <div className="flex items-center gap-3" style={{ marginRight: '8px' }}>
          {/* 复制到剪贴板 */}
          <button
            onClick={copyToClipboard}
            disabled={isExporting}
            className="flex items-center rounded-lg text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-colors disabled:opacity-50 btn-icon"
            style={{ gap: '8px', padding: '7px 14px', border: '1px solid var(--color-border)' }}
            title="Copy to clipboard (Cmd+Shift+C)"
          >
            <Copy size={16} />
            <span className="text-sm">Copy</span>
          </button>

          {/* 导出 */}
          <button
            onClick={onExportClick}
            disabled={isExporting}
            className="flex items-center rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-sm font-medium transition-colors disabled:opacity-50"
            style={{ gap: '8px', padding: '8px 16px', boxShadow: '0 10px 24px rgba(204, 120, 92, 0.18)' }}
          >
            <Download size={16} />
            <span>{isExporting ? 'Exporting...' : 'Export'}</span>
          </button>
        </div>
      </header>

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isResetDialogOpen}
        title="Reset All Settings"
        message="This will reset all settings to their default values. Your current design will be lost."
        confirmText="Reset"
        cancelText="Cancel"
        onConfirm={handleReset}
        onCancel={() => setIsResetDialogOpen(false)}
      />
    </>
  )
}
