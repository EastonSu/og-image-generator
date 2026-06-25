'use client'

import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react'
import { useEditorStore } from '@/store/editor'
import { Section, Divider } from '@/components/ui/section'
import { Slider } from '@/components/ui/slider'
import { Toggle } from '@/components/ui/toggle'
import type { FontFamily, FontWeight, TextAlign, ShadowLevel } from '@/types'

// Font card with preview
function FontCard({
  font,
  isSelected,
  onClick,
}: {
  font: { id: FontFamily; label: string; preview: string }
  isSelected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '12px',
        borderRadius: '12px',
        textAlign: 'left',
        transition: 'all 0.2s',
        backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.15)' : 'var(--color-bg-tertiary)',
        border: isSelected ? '2px solid var(--color-primary)' : '2px solid transparent',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          fontSize: '11px',
          fontWeight: 500,
          marginBottom: '6px',
          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)',
        }}
      >
        {font.label}
      </div>
      <div style={{ fontSize: '18px', color: 'var(--color-text-primary)', fontFamily: font.preview }}>Aa Bb Cc</div>
    </button>
  )
}

// Shadow preview card
function ShadowCard({
  shadow,
  isSelected,
  onClick,
}: {
  shadow: { id: ShadowLevel; label: string }
  isSelected: boolean
  onClick: () => void
}) {
  const shadowValues: Record<ShadowLevel, string> = {
    none: 'none',
    light: '0 4px 6px -1px rgba(0,0,0,0.3)',
    medium: '0 10px 15px -3px rgba(0,0,0,0.3)',
    heavy: '0 25px 50px -12px rgba(0,0,0,0.5)',
  }

  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        padding: '12px',
        borderRadius: '12px',
        transition: 'all 0.2s',
        backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.15)' : 'var(--color-bg-tertiary)',
        border: isSelected ? '2px solid var(--color-primary)' : '2px solid transparent',
        cursor: 'pointer',
      }}
    >
      {/* Shadow preview box */}
      <div
        style={{
          width: '48px',
          height: '28px',
          borderRadius: '6px',
          backgroundColor: shadow.id === 'none' ? 'var(--color-bg-hover)' : 'rgba(255,255,255,0.95)',
          boxShadow: shadow.id === 'none' ? 'none' : shadowValues[shadow.id],
          border: shadow.id === 'none' ? '1px dashed var(--color-border)' : 'none',
        }}
      />
      <span
        style={{
          fontSize: '10px',
          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)',
        }}
      >
        {shadow.label}
      </span>
    </button>
  )
}

// Color input with preview
function ColorInput({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (color: string) => void
}) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
        {label}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* 颜色方块（可点击） */}
        <label style={{ position: 'relative', cursor: 'pointer', width: '40px', height: '40px', flexShrink: 0 }}>
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '8px',
              border: '2px solid var(--color-border)',
              backgroundColor: value,
            }}
          />
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
          />
        </label>
        {/* Hex 输入框 */}
        <input
          type="text"
          value={value}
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
      </div>
    </div>
  )
}

const fonts: { id: FontFamily; label: string; preview: string }[] = [
  { id: 'inter', label: 'Inter', preview: 'Inter, sans-serif' },
  { id: 'jetbrains-mono', label: 'JetBrains Mono', preview: 'JetBrains Mono, monospace' },
  { id: 'space-grotesk', label: 'Space Grotesk', preview: 'Space Grotesk, sans-serif' },
  { id: 'outfit', label: 'Outfit', preview: 'Outfit, sans-serif' },
]

const weights: { id: FontWeight; label: string; weight: number }[] = [
  { id: 'regular', label: 'Regular', weight: 400 },
  { id: 'medium', label: 'Medium', weight: 500 },
  { id: 'bold', label: 'Bold', weight: 700 },
  { id: 'black', label: 'Black', weight: 900 },
]

const aligns: { id: TextAlign; icon: React.ReactNode }[] = [
  { id: 'left', icon: <AlignLeft size={18} /> },
  { id: 'center', icon: <AlignCenter size={18} /> },
  { id: 'right', icon: <AlignRight size={18} /> },
]

const shadows: { id: ShadowLevel; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'light', label: 'Light' },
  { id: 'medium', label: 'Medium' },
  { id: 'heavy', label: 'Heavy' },
]

export function StylePanel() {
  const {
    typography,
    decoration,
    watermark,
    setFontFamily,
    setTitleSize,
    setTitleWeight,
    setTextAlign,
    setTitleColor,
    setSubtitleColor,
    setContentPadding,
    toggleBorder,
    setBorderColor,
    setBorderWidth,
    setCornerRadius,
    setShadow,
    toggleGlow,
    setGlowColor,
    toggleWatermark,
    setWatermarkText,
  } = useEditorStore()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Font Selection with Preview */}
      <Section title="Font Family">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {fonts.map((font) => (
            <FontCard
              key={font.id}
              font={font}
              isSelected={typography.fontFamily === font.id}
              onClick={() => setFontFamily(font.id)}
            />
          ))}
        </div>
      </Section>

      <Divider />

      {/* Font Weight */}
      <Section title="Font Weight">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
          {weights.map((weight) => {
            const isSelected = typography.titleWeight === weight.id
            return (
              <button
                key={weight.id}
                onClick={() => setTitleWeight(weight.id)}
                style={{
                  padding: '10px',
                  borderRadius: '12px',
                  fontSize: '11px',
                  fontWeight: weight.weight,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backgroundColor: isSelected ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                  color: isSelected ? 'white' : 'var(--color-text-secondary)',
                }}
              >
                {weight.label}
              </button>
            )
          })}
        </div>
      </Section>

      <Divider />

      {/* Title Size */}
      <Slider
        label="Title Size"
        value={typography.titleSize === 'auto' ? 48 : typography.titleSize}
        min={36}
        max={80}
        unit="px"
        onChange={setTitleSize}
      />

      <Divider />

      {/* Content Padding - 内容区域左边距 */}
      <Slider
        label="Content Padding"
        value={typography.contentPadding}
        min={24}
        max={120}
        unit="px"
        onChange={setContentPadding}
      />

      <Divider />

      {/* Text Alignment */}
      <Section title="Alignment">
        <div
          style={{
            display: 'inline-flex',
            gap: '4px',
            padding: '4px',
            backgroundColor: 'var(--color-bg-tertiary)',
            borderRadius: '12px',
          }}
        >
          {aligns.map((align) => {
            const isSelected = typography.textAlign === align.id
            return (
              <button
                key={align.id}
                onClick={() => setTextAlign(align.id)}
                style={{
                  width: '48px',
                  height: '40px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backgroundColor: isSelected ? 'var(--color-primary)' : 'transparent',
                  color: isSelected ? 'white' : 'var(--color-text-muted)',
                }}
              >
                {align.icon}
              </button>
            )
          })}
        </div>
      </Section>

      <Divider />

      {/* Colors */}
      <Section title="Colors">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <ColorInput label="Title" value={typography.titleColor} onChange={setTitleColor} />
          <ColorInput label="Subtitle" value={typography.subtitleColor} onChange={setSubtitleColor} />
        </div>
      </Section>

      <Divider />

      {/* Corner Radius */}
      <Slider
        label="Corner Radius"
        value={decoration.cornerRadius}
        min={0}
        max={32}
        unit="px"
        onChange={setCornerRadius}
      />

      <Divider />

      {/* Shadow with Preview */}
      <Section title="Shadow">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {shadows.map((shadow) => (
            <ShadowCard
              key={shadow.id}
              shadow={shadow}
              isSelected={decoration.shadow === shadow.id}
              onClick={() => setShadow(shadow.id)}
            />
          ))}
        </div>
      </Section>

      <Divider />

      {/* Border */}
      <Section title="Border">
        <div
          style={{
            padding: '1px',
            backgroundColor: 'rgba(var(--color-bg-tertiary-rgb), 0.5)',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <Toggle label="Show Border" checked={decoration.border} onChange={toggleBorder} />
          {decoration.border && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              <ColorInput label="Color" value={decoration.borderColor} onChange={setBorderColor} />
              <div>
                <label
                  style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px' }}
                >
                  Width
                </label>
                <input
                  type="number"
                  value={decoration.borderWidth}
                  onChange={(e) => setBorderWidth(Number(e.target.value))}
                  min={1}
                  max={10}
                  style={{
                    width: '100%',
                    height: '40px',
                    padding: '0 14px',
                    backgroundColor: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                    fontSize: '13px',
                    color: 'var(--color-text-primary)',
                    textAlign: 'center',
                    outline: 'none',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </Section>

      <Divider />

      {/* Glow Effect */}
      <Section title="Glow Effect">
        <div
          style={{
            padding: '1px',
            backgroundColor: 'rgba(var(--color-bg-tertiary-rgb), 0.5)',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <Toggle label="Enable Glow" checked={decoration.glow} onChange={toggleGlow} />
          {decoration.glow && <ColorInput label="Glow Color" value={decoration.glowColor} onChange={setGlowColor} />}
        </div>
      </Section>

      <Divider />

      {/* Watermark */}
      <Section title="Watermark">
        <div
          style={{
            padding: '1px',
            backgroundColor: 'rgba(var(--color-bg-tertiary-rgb), 0.5)',
            borderRadius: '12px',
          }}
        >
          <Toggle label="Show Watermark" checked={watermark.show} onChange={toggleWatermark} />
          {watermark.show && (
            <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
              Watermark: {watermark.text}
            </p>
          )}
        </div>
      </Section>
    </div>
  )
}
