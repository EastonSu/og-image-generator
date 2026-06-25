'use client'

import { useState } from 'react'
import { X, Download, Check } from 'lucide-react'
import { useExport, type ExportConfig } from '@/hooks/use-export'

interface ExportDialogProps {
  isOpen: boolean
  onClose: () => void
}

export function ExportDialog({ isOpen, onClose }: ExportDialogProps) {
  const { exportConfig, setExportConfig, exportImage, isExporting, exportStatus } = useExport()
  const [localConfig, setLocalConfig] = useState<ExportConfig>(exportConfig)

  if (!isOpen) return null

  const handleExport = async () => {
    setExportConfig(localConfig)
    await exportImage(localConfig)
    onClose()
  }

  const formats: { id: ExportConfig['format']; label: string; desc: string }[] = [
    { id: 'png', label: 'PNG', desc: 'Lossless, larger file' },
    { id: 'jpeg', label: 'JPEG', desc: 'Smaller file, no transparency' },
    { id: 'webp', label: 'WebP', desc: 'Modern format, best compression' },
  ]

  const scales: { id: ExportConfig['scale']; label: string; desc: string }[] = [
    { id: 1, label: '1x', desc: 'Standard (1200px)' },
    { id: 2, label: '2x', desc: 'Retina (2400px)' },
    { id: 3, label: '3x', desc: 'High-DPI (3600px)' },
  ]

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(4px)',
        }}
      />

      {/* Dialog */}
      <div
        style={{
          position: 'relative',
          backgroundColor: 'var(--color-bg-primary)',
          borderRadius: '12px',
          border: '1px solid var(--color-border)',
          width: '100%',
          maxWidth: '420px',
          padding: '24px',
          boxShadow: '0 24px 60px rgba(20, 20, 19, 0.18)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '24px',
          }}
        >
          <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Export Image</h2>
          <button
            onClick={onClose}
            style={{
              padding: '4px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: 'transparent',
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Format Selection */}
        <div style={{ marginBottom: '24px' }}>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              marginBottom: '12px',
              color: 'var(--color-text-primary)',
            }}
          >
            Format
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {formats.map((format) => {
              const isSelected = localConfig.format === format.id
              return (
                <button
                  key={format.id}
                  onClick={() => setLocalConfig({ ...localConfig, format: format.id })}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    transition: 'all 0.2s',
                    border: isSelected
                      ? '2px solid var(--color-primary)'
                      : '2px solid var(--color-border)',
                    backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.1)' : 'var(--color-bg-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontWeight: 500, color: 'var(--color-text-primary)', fontSize: '14px' }}>
                    {format.label}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: 'var(--color-text-muted)',
                      marginTop: '4px',
                    }}
                  >
                    {format.desc}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Scale Selection */}
        <div style={{ marginBottom: '24px' }}>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 500,
              marginBottom: '12px',
              color: 'var(--color-text-primary)',
            }}
          >
            Resolution
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {scales.map((scale) => {
              const isSelected = localConfig.scale === scale.id
              return (
                <button
                  key={scale.id}
                  onClick={() => setLocalConfig({ ...localConfig, scale: scale.id })}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    transition: 'all 0.2s',
                    border: isSelected
                      ? '2px solid var(--color-primary)'
                      : '2px solid var(--color-border)',
                    backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.1)' : 'var(--color-bg-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontWeight: 500, color: 'var(--color-text-primary)', fontSize: '14px' }}>
                    {scale.label}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: 'var(--color-text-muted)',
                      marginTop: '4px',
                    }}
                  >
                    {scale.desc}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Quality Slider (for JPEG/WebP) */}
        {(localConfig.format === 'jpeg' || localConfig.format === 'webp') && (
          <div style={{ marginBottom: '24px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '14px',
                marginBottom: '12px',
              }}
            >
              <label style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>Quality</label>
              <span
                style={{
                  color: 'var(--color-primary)',
                  fontWeight: 600,
                  backgroundColor: 'rgba(204, 120, 92, 0.15)',
                  padding: '2px 8px',
                  borderRadius: '4px',
                }}
              >
                {localConfig.quality}%
              </span>
            </div>
            {/* Custom styled slider */}
            <div style={{ position: 'relative', height: '24px', display: 'flex', alignItems: 'center' }}>
              {/* Track background */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: 'var(--color-bg-tertiary)',
                }}
              >
                {/* Filled track */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${((localConfig.quality - 10) / 90) * 100}%`,
                    borderRadius: '4px',
                    backgroundColor: 'var(--color-primary)',
                  }}
                />
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={5}
                value={localConfig.quality}
                onChange={(e) => setLocalConfig({ ...localConfig, quality: Number(e.target.value) })}
                className="quality-slider"
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '24px',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  zIndex: 10,
                  WebkitAppearance: 'none',
                  appearance: 'none',
                }}
              />
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                marginTop: '8px',
              }}
            >
              <span>Smaller file</span>
              <span>Better quality</span>
            </div>
          </div>
        )}

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 16px',
            borderRadius: '8px',
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            fontWeight: 500,
            fontSize: '14px',
            border: 'none',
            cursor: isExporting ? 'not-allowed' : 'pointer',
            opacity: isExporting ? 0.5 : 1,
            transition: 'all 0.2s',
          }}
        >
          {isExporting ? (
            <>
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: 'white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                }}
              />
              <span>Exporting...</span>
            </>
          ) : exportStatus === 'success' ? (
            <>
              <Check size={20} />
              <span>Downloaded!</span>
            </>
          ) : (
            <>
              <Download size={20} />
              <span>Download {localConfig.format.toUpperCase()}</span>
            </>
          )}
        </button>

        {/* File size estimate */}
        <p
          style={{
            fontSize: '12px',
            color: 'var(--color-text-muted)',
            textAlign: 'center',
            marginTop: '12px',
          }}
        >
          Estimated size: ~{estimateFileSize(localConfig)} KB
        </p>
      </div>

      {/* Spinner animation and slider styles */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .quality-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
        .quality-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          background: white;
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
        .quality-slider::-webkit-slider-runnable-track {
          background: transparent;
        }
        .quality-slider::-moz-range-track {
          background: transparent;
        }
      `}</style>
    </div>
  )
}

function estimateFileSize(config: ExportConfig): number {
  const baseSize = 1200 * 630 * 4 // RGBA pixels
  const scaledSize = baseSize * config.scale ** 2

  switch (config.format) {
    case 'png':
      return Math.round(scaledSize / 1024 / 3) // PNG compression
    case 'jpeg':
      return Math.round(((scaledSize / 1024 / 10) * config.quality) / 100)
    case 'webp':
      return Math.round(((scaledSize / 1024 / 15) * config.quality) / 100)
    default:
      return 0
  }
}
