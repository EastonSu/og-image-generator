'use client'

import { useState, useEffect, useCallback } from 'react'
import { MoveDownRight, MoveRight, MoveDown, Circle, Plus, Minus, Check, Image, Trash2 } from 'lucide-react'
import { useEditorStore } from '@/store/editor'
import { THEME_PRESETS } from '@/lib/constants'
import { PRESET_BACKGROUNDS, getBackgroundUrl } from '@/lib/preset-backgrounds'
import { getImagesByType, deleteImage } from '@/lib/image-storage'
import { Section, Divider } from '@/components/ui/section'
import { Slider } from '@/components/ui/slider'
import { ImageUpload, ImageCard } from '@/components/ui/image-upload'
import type { GradientDirection, PatternType, BackgroundFit, UploadedImage } from '@/types'

// Pattern preview component
function PatternPreview({ pattern, opacity }: { pattern: PatternType; opacity: number }) {
  if (pattern === 'none') return null

  const patternStyles: Record<PatternType, React.CSSProperties> = {
    none: {},
    grid: {
      backgroundImage: `
        linear-gradient(rgba(255,255,255,${opacity / 100}) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,${opacity / 100}) 1px, transparent 1px)
      `,
      backgroundSize: '8px 8px',
    },
    dots: {
      backgroundImage: `radial-gradient(circle, rgba(255,255,255,${opacity / 100}) 1px, transparent 1px)`,
      backgroundSize: '8px 8px',
    },
    lines: {
      backgroundImage: `repeating-linear-gradient(
        45deg,
        transparent,
        transparent 4px,
        rgba(255,255,255,${opacity / 100}) 4px,
        rgba(255,255,255,${opacity / 100}) 5px
      )`,
    },
    waves: {
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 20'%3E%3Cpath d='M0 10 Q25 0 50 10 T100 10' fill='none' stroke='rgba(255,255,255,${opacity / 100})' stroke-width='1'/%3E%3C/svg%3E")`,
      backgroundSize: '100px 20px',
    },
  }

  return <div style={{ position: 'absolute', inset: 0, borderRadius: '8px', ...patternStyles[pattern] }} />
}

// Theme preset card
function PresetCard({
  preset,
  isSelected,
  onClick,
}: {
  preset: (typeof THEME_PRESETS)[0]
  isSelected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'relative',
        aspectRatio: '1',
        borderRadius: '12px',
        overflow: 'hidden',
        transition: 'all 0.2s',
        background: `linear-gradient(135deg, ${preset.colors.join(', ')})`,
        outline: isSelected ? '2px solid var(--color-primary)' : 'none',
        outlineOffset: '2px',
        boxShadow: isSelected ? '0 10px 15px -3px rgba(0,0,0,0.1)' : 'none',
        transform: isSelected ? 'scale(1.05)' : 'scale(1)',
        border: 'none',
        cursor: 'pointer',
      }}
      title={preset.name}
    >
      {isSelected && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.2)',
          }}
        >
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Check size={12} style={{ color: 'var(--color-primary)' }} />
          </div>
        </div>
      )}
    </button>
  )
}

// Direction selector
function DirectionButton({
  direction,
  icon,
  isSelected,
  onClick,
}: {
  direction: GradientDirection
  icon: React.ReactNode
  isSelected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        padding: '12px',
        borderRadius: '12px',
        transition: 'all 0.2s',
        backgroundColor: isSelected ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
        color: isSelected ? 'white' : 'var(--color-text-muted)',
        border: isSelected ? '2px solid var(--color-primary)' : '2px solid transparent',
        cursor: 'pointer',
      }}
      title={direction}
    >
      {icon}
      <span style={{ fontSize: '10px', textTransform: 'capitalize' }}>{direction}</span>
    </button>
  )
}

// Pattern card
function PatternCard({
  pattern,
  isSelected,
  onClick,
}: {
  pattern: { id: PatternType; label: string }
  isSelected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'relative',
        padding: '12px',
        borderRadius: '12px',
        transition: 'all 0.2s',
        overflow: 'hidden',
        backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.15)' : 'var(--color-bg-tertiary)',
        outline: isSelected ? '2px solid var(--color-primary)' : 'none',
        outlineOffset: '-2px',
        border: 'none',
        cursor: 'pointer',
      }}
    >
      {/* Pattern preview */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '24px',
          borderRadius: '6px',
          background: 'linear-gradient(to right, rgba(204, 120, 92, 0.3), rgba(204, 120, 92, 0.1))',
          marginBottom: '8px',
          overflow: 'hidden',
        }}
      >
        <PatternPreview pattern={pattern.id} opacity={30} />
      </div>
      <span
        style={{
          fontSize: '11px',
          fontWeight: 500,
          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)',
        }}
      >
        {pattern.label}
      </span>
    </button>
  )
}

// Color input with hex display
function GradientColorInput({
  color,
  index,
  onChange,
  onRemove,
  canRemove,
}: {
  color: string
  index: number
  onChange: (color: string) => void
  onRemove: () => void
  canRemove: boolean
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <input
        type="color"
        value={color}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          cursor: 'pointer',
          border: '1px solid var(--color-border)',
        }}
      />
      <input
        type="text"
        value={color}
        onChange={(e) => onChange(e.target.value)}
        style={{
          flex: 1,
          height: '36px',
          padding: '0 12px',
          backgroundColor: 'var(--color-bg-primary)',
          border: '1px solid var(--color-border)',
          borderRadius: '8px',
          fontSize: '12px',
          fontFamily: 'monospace',
          textTransform: 'uppercase',
          color: 'var(--color-text-primary)',
          outline: 'none',
        }}
      />
      {canRemove && (
        <button
          onClick={onRemove}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-text-muted)',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <Minus size={14} />
        </button>
      )}
    </div>
  )
}

export function ThemePanel() {
  const {
    theme,
    applyPreset,
    setGradientColors,
    setGradientDirection,
    setPattern,
    setPatternOpacity,
    setNoise,
    setBackgroundImage,
    setBackgroundFit,
    setBackgroundOpacity,
    setBackgroundType,
  } = useEditorStore()

  // 用户上传的背景图片库
  const [uploadedBackgrounds, setUploadedBackgrounds] = useState<UploadedImage[]>([])

  // 加载用户上传的背景图片
  useEffect(() => {
    getImagesByType('background').then(setUploadedBackgrounds).catch(console.error)
  }, [])

  // 刷新图片库
  const refreshBackgrounds = useCallback(() => {
    getImagesByType('background').then(setUploadedBackgrounds).catch(console.error)
  }, [])

  // 删除图片
  const handleDeleteBackground = useCallback(async (id: string) => {
    await deleteImage(id)
    setUploadedBackgrounds((prev) => prev.filter((img) => img.id !== id))
    // 如果删除的是当前选中的图片，清空背景
    if (theme.backgroundImage) {
      const deleted = uploadedBackgrounds.find((img) => img.id === id)
      if (deleted && theme.backgroundImage === deleted.dataUrl) {
        setBackgroundImage(null)
      }
    }
  }, [theme.backgroundImage, uploadedBackgrounds, setBackgroundImage])

  const directions: { id: GradientDirection; icon: React.ReactNode }[] = [
    { id: 'diagonal', icon: <MoveDownRight size={18} /> },
    { id: 'horizontal', icon: <MoveRight size={18} /> },
    { id: 'vertical', icon: <MoveDown size={18} /> },
    { id: 'radial', icon: <Circle size={18} /> },
  ]

  const patterns: { id: PatternType; label: string }[] = [
    { id: 'none', label: 'None' },
    { id: 'grid', label: 'Grid' },
    { id: 'dots', label: 'Dots' },
    { id: 'lines', label: 'Lines' },
  ]

  // 背景图片适应模式
  const fitModes: { id: BackgroundFit; label: string }[] = [
    { id: 'cover', label: 'Cover' },
    { id: 'contain', label: 'Contain' },
    { id: 'fill', label: 'Fill' },
  ]

  const handleColorChange = (index: number, color: string) => {
    const newColors = [...theme.colors]
    newColors[index] = color
    setGradientColors(newColors)
  }

  const handleAddColor = () => {
    if (theme.colors.length < 4) {
      setGradientColors([...theme.colors, '#4c1d95'])
    }
  }

  const handleRemoveColor = (index: number) => {
    if (theme.colors.length > 2) {
      setGradientColors(theme.colors.filter((_, i) => i !== index))
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Background Images Section */}
      <Section title="Background Images">
        {/* 上传按钮 */}
        <ImageUpload
          type="background"
          label="Upload Background"
          onUpload={(dataUrl) => setBackgroundImage(dataUrl)}
          onSaveToLibrary={(image) => {
            setUploadedBackgrounds((prev) => [image, ...prev])
          }}
        />

        {/* 用户上传的图片库 */}
        {uploadedBackgrounds.length > 0 && (
          <div style={{ marginTop: '12px' }}>
            <div
              style={{
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                marginBottom: '8px',
              }}
            >
              Your Images
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {uploadedBackgrounds.map((img) => (
                <ImageCard
                  key={img.id}
                  src={img.dataUrl}
                  name={img.name}
                  isSelected={theme.backgroundImage === img.dataUrl}
                  onClick={() => setBackgroundImage(img.dataUrl)}
                  onDelete={() => handleDeleteBackground(img.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* 预设背景图片 */}
        {PRESET_BACKGROUNDS.length > 0 && (
          <div style={{ marginTop: '12px' }}>
            <div
              style={{
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                marginBottom: '8px',
              }}
            >
              Preset Backgrounds
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {PRESET_BACKGROUNDS.map((bg) => (
                <ImageCard
                  key={bg.id}
                  src={getBackgroundUrl(bg.thumbnail || bg.filename)}
                  name={bg.name}
                  isSelected={theme.backgroundImage === getBackgroundUrl(bg.filename)}
                  onClick={() => setBackgroundImage(getBackgroundUrl(bg.filename))}
                />
              ))}
            </div>
          </div>
        )}

        {/* 图片背景设置 */}
        {theme.backgroundType === 'image' && theme.backgroundImage && (
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* 适应模式 */}
            <div>
              <div
                style={{
                  fontSize: '11px',
                  color: 'var(--color-text-muted)',
                  marginBottom: '8px',
                }}
              >
                Fit Mode
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {fitModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setBackgroundFit(mode.id)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 500,
                      border: 'none',
                      cursor: 'pointer',
                      backgroundColor:
                        theme.backgroundFit === mode.id
                          ? 'var(--color-primary)'
                          : 'var(--color-bg-tertiary)',
                      color:
                        theme.backgroundFit === mode.id ? 'white' : 'var(--color-text-muted)',
                      transition: 'all 0.2s',
                    }}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 透明度 */}
            <Slider
              label="Opacity"
              value={theme.backgroundOpacity}
              min={0}
              max={100}
              unit="%"
              onChange={setBackgroundOpacity}
            />

            {/* 清除背景图片按钮 */}
            <button
              onClick={() => setBackgroundImage(null)}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '12px',
                color: 'var(--color-text-muted)',
                backgroundColor: 'transparent',
                cursor: 'pointer',
              }}
            >
              <Trash2 size={14} />
              Remove Background Image
            </button>
          </div>
        )}
      </Section>

      <Divider />

      {/* Theme Presets Grid */}
      <Section title="Presets">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' }}>
          {THEME_PRESETS.map((preset) => (
            <PresetCard
              key={preset.id}
              preset={preset}
              isSelected={theme.preset === preset.id}
              onClick={() => applyPreset(preset.id)}
            />
          ))}
        </div>
      </Section>

      <Divider />

      {/* Custom Gradient Colors */}
      <Section title="Gradient Colors">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {theme.colors.map((color, index) => (
            <GradientColorInput
              key={index}
              color={color}
              index={index}
              onChange={(c) => handleColorChange(index, c)}
              onRemove={() => handleRemoveColor(index)}
              canRemove={theme.colors.length > 2}
            />
          ))}
          {theme.colors.length < 4 && (
            <button
              onClick={handleAddColor}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '12px',
                border: '1px dashed var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '12px',
                color: 'var(--color-text-muted)',
                backgroundColor: 'transparent',
                cursor: 'pointer',
              }}
            >
              <Plus size={14} />
              Add Color Stop
            </button>
          )}
        </div>
      </Section>

      <Divider />

      {/* Gradient Direction */}
      <Section title="Direction">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {directions.map((dir) => (
            <DirectionButton
              key={dir.id}
              direction={dir.id}
              icon={dir.icon}
              isSelected={theme.gradientDirection === dir.id}
              onClick={() => setGradientDirection(dir.id)}
            />
          ))}
        </div>
      </Section>

      <Divider />

      {/* Pattern Selection */}
      <Section title="Pattern">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {patterns.map((p) => (
            <PatternCard
              key={p.id}
              pattern={p}
              isSelected={theme.pattern === p.id}
              onClick={() => setPattern(p.id)}
            />
          ))}
        </div>
        {theme.pattern !== 'none' && (
          <div style={{ marginTop: '16px' }}>
            <Slider
              label="Pattern Opacity"
              value={theme.patternOpacity}
              min={0}
              max={30}
              unit="%"
              onChange={setPatternOpacity}
            />
          </div>
        )}
      </Section>

      <Divider />

      {/* Noise Effect */}
      <Section title="Effects">
        <Slider label="Noise Texture" value={theme.noise} min={0} max={30} unit="%" onChange={setNoise} />
      </Section>
    </div>
  )
}
