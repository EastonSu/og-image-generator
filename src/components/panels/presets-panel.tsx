'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Save, Trash2, Download, Upload, Clock, MoreVertical } from 'lucide-react'
import { useEditorStore } from '@/store/editor'
import { Section, Divider } from '@/components/ui/section'
import {
  getPresets,
  savePreset,
  deletePreset,
  createPreset,
  exportPresets,
  importPresets,
  type DesignPreset,
} from '@/lib/preset-storage'
import { toast } from '@/store/toast'

export function PresetsPanel() {
  const [presets, setPresets] = useState<DesignPreset[]>([])
  const [newPresetName, setNewPresetName] = useState('')
  const [isImporting, setIsImporting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const getState = useEditorStore((state) => state.getState)
  const loadConfig = useEditorStore((state) => state.loadConfig)

  // 加载预设列表
  useEffect(() => {
    setPresets(getPresets())
  }, [])

  // 保存当前设计为预设
  const handleSavePreset = useCallback(() => {
    const name = newPresetName.trim()
    if (!name) {
      toast.error('Please enter a preset name')
      return
    }

    const currentConfig = getState()
    const preset = createPreset(name, currentConfig as unknown as Record<string, unknown>)
    savePreset(preset)
    setPresets(getPresets())
    setNewPresetName('')
    toast.success(`Preset "${name}" saved`)
  }, [newPresetName, getState])

  // 加载预设
  const handleLoadPreset = useCallback(
    (preset: DesignPreset) => {
      loadConfig(preset.config)
      toast.success(`Loaded "${preset.name}"`)
    },
    [loadConfig]
  )

  // 删除预设
  const handleDeletePreset = useCallback((preset: DesignPreset) => {
    deletePreset(preset.id)
    setPresets(getPresets())
    toast.info(`Deleted "${preset.name}"`)
  }, [])

  // 导出所有预设
  const handleExport = useCallback(() => {
    const json = exportPresets()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'og-image-generator-presets.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('Presets exported')
  }, [])

  // 导入预设
  const handleImport = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsImporting(true)
    const reader = new FileReader()
    reader.onload = (event) => {
      const json = event.target?.result as string
      const result = importPresets(json)

      if (result.success) {
        setPresets(getPresets())
        toast.success(`Imported ${result.count} preset(s)`)
      } else {
        toast.error(result.error || 'Import failed')
      }
      setIsImporting(false)
    }
    reader.onerror = () => {
      toast.error('Failed to read file')
      setIsImporting(false)
    }
    reader.readAsText(file)

    // 清空 input
    e.target.value = ''
  }, [])

  // 格式化日期
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Save New Preset */}
      <Section title="Save Current Design">
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={newPresetName}
            onChange={(e) => setNewPresetName(e.target.value)}
            placeholder="Preset name..."
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSavePreset()
            }}
            style={{
              flex: 1,
              height: '40px',
              padding: '0 14px',
              backgroundColor: 'var(--color-bg-primary)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              fontSize: '14px',
              color: 'var(--color-text-primary)',
              outline: 'none',
            }}
          />
          <button
            onClick={handleSavePreset}
            disabled={!newPresetName.trim()}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '0 16px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: newPresetName.trim()
                ? 'var(--color-primary)'
                : 'var(--color-bg-tertiary)',
              color: newPresetName.trim() ? 'white' : 'var(--color-text-muted)',
              border: 'none',
              cursor: newPresetName.trim() ? 'pointer' : 'not-allowed',
              fontSize: '13px',
              fontWeight: 500,
              transition: 'all 0.2s',
            }}
          >
            <Save size={16} />
            Save
          </button>
        </div>
      </Section>

      <Divider />

      {/* Presets List */}
      <Section title={`My Presets (${presets.length})`}>
        {presets.length === 0 ? (
          <div
            style={{
              padding: '32px 16px',
              textAlign: 'center',
              color: 'var(--color-text-muted)',
              fontSize: '13px',
            }}
          >
            No saved presets yet.
            <br />
            Save your current design to get started.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {presets.map((preset) => (
              <div
                key={preset.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  backgroundColor: 'var(--color-bg-tertiary)',
                  borderRadius: '10px',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: 'var(--color-text-primary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {preset.name}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '11px',
                      color: 'var(--color-text-muted)',
                      marginTop: '2px',
                    }}
                  >
                    <Clock size={10} />
                    {formatDate(preset.createdAt)}
                  </div>
                </div>

                {/* Load Button */}
                <button
                  onClick={() => handleLoadPreset(preset)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--color-bg-hover)',
                    color: 'var(--color-text-secondary)',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 500,
                    transition: 'all 0.2s',
                  }}
                >
                  Load
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => handleDeletePreset(preset)}
                  style={{
                    padding: '6px',
                    borderRadius: '6px',
                    backgroundColor: 'transparent',
                    color: 'var(--color-text-muted)',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                  }}
                  title="Delete preset"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Divider />

      {/* Import/Export */}
      <Section title="Backup">
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handleExport}
            disabled={presets.length === 0}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '10px',
              borderRadius: '10px',
              backgroundColor: 'var(--color-bg-tertiary)',
              color:
                presets.length > 0 ? 'var(--color-text-secondary)' : 'var(--color-text-muted)',
              border: 'none',
              cursor: presets.length > 0 ? 'pointer' : 'not-allowed',
              fontSize: '12px',
              fontWeight: 500,
              opacity: presets.length > 0 ? 1 : 0.5,
            }}
          >
            <Download size={14} />
            Export
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isImporting}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '10px',
              borderRadius: '10px',
              backgroundColor: 'var(--color-bg-tertiary)',
              color: 'var(--color-text-secondary)',
              border: 'none',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 500,
            }}
          >
            <Upload size={14} />
            {isImporting ? 'Importing...' : 'Import'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </div>
      </Section>
    </div>
  )
}
