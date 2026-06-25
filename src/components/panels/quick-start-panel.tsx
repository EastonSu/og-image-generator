'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Check, Download, Settings2, RotateCcw } from 'lucide-react'
import { useEditorStore } from '@/store/editor'
import { THEME_PRESETS } from '@/lib/constants'
import type { TemplateType } from '@/types'
import type { NavItemId } from '../editor/icon-nav'

// ============================================
// SVG Thumbnail 组件 - 复用自 template-panel
// ============================================

function CodeSnippetThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="qs-bg-code" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#qs-bg-code)" />
      <rect x="8" y="16" width="32" height="4" rx="1" fill="white" fillOpacity="0.9" />
      <rect x="8" y="24" width="24" height="3" rx="1" fill="white" fillOpacity="0.5" />
      <rect x="8" y="30" width="20" height="2" rx="1" fill="white" fillOpacity="0.3" />
      <circle cx="16" cy="52" r="6" fill="white" fillOpacity="0.2" />
      <rect x="52" y="12" width="60" height="56" rx="3" fill="#1e1e2e" />
      <circle cx="58" cy="18" r="2" fill="#ff5f56" />
      <circle cx="64" cy="18" r="2" fill="#ffbd2e" />
      <circle cx="70" cy="18" r="2" fill="#27ca3f" />
      <rect x="56" y="26" width="36" height="2" rx="1" fill="#cc785c" fillOpacity="0.8" />
      <rect x="56" y="32" width="48" height="2" rx="1" fill="white" fillOpacity="0.4" />
      <rect x="56" y="38" width="40" height="2" rx="1" fill="white" fillOpacity="0.4" />
      <rect x="56" y="44" width="44" height="2" rx="1" fill="#22c55e" fillOpacity="0.6" />
      <rect x="56" y="50" width="32" height="2" rx="1" fill="white" fillOpacity="0.4" />
      <rect x="56" y="56" width="28" height="2" rx="1" fill="#cc785c" fillOpacity="0.8" />
    </svg>
  )
}

function MinimalistThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="qs-bg-minimal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="50%" stopColor="#0891b2" />
          <stop offset="100%" stopColor="#cc785c" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#qs-bg-minimal)" />
      <circle cx="60" cy="28" r="10" fill="white" fillOpacity="0.2" />
      <circle cx="60" cy="28" r="6" fill="white" fillOpacity="0.4" />
      <rect x="30" y="46" width="60" height="5" rx="1.5" fill="white" fillOpacity="0.9" />
      <rect x="40" y="56" width="40" height="3" rx="1" fill="white" fillOpacity="0.5" />
      <rect x="48" y="64" width="24" height="2" rx="1" fill="white" fillOpacity="0.3" />
    </svg>
  )
}

function SplitThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="qs-bg-split-left" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="qs-bg-split-right" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#cc785c" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      <rect width="60" height="80" rx="4" fill="url(#qs-bg-split-left)" />
      <rect x="60" width="60" height="80" fill="url(#qs-bg-split-right)" />
      <rect x="116" width="4" height="80" rx="0 4 4 0" fill="url(#qs-bg-split-right)" />
      <rect x="10" y="24" width="40" height="5" rx="1.5" fill="white" fillOpacity="0.9" />
      <rect x="10" y="34" width="32" height="3" rx="1" fill="white" fillOpacity="0.5" />
      <rect x="10" y="42" width="28" height="2" rx="1" fill="white" fillOpacity="0.3" />
      <circle cx="90" cy="40" r="14" fill="white" fillOpacity="0.25" />
      <circle cx="90" cy="40" r="8" fill="white" fillOpacity="0.5" />
    </svg>
  )
}

function BannerThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="qs-bg-banner" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7c2d12" />
          <stop offset="50%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#qs-bg-banner)" />
      <circle cx="60" cy="24" r="14" fill="white" fillOpacity="0.2" />
      <circle cx="60" cy="24" r="10" fill="white" fillOpacity="0.3" />
      <circle cx="60" cy="24" r="6" fill="white" fillOpacity="0.5" />
      <rect x="20" y="44" width="80" height="1" rx="0.5" fill="white" fillOpacity="0.3" />
      <rect x="25" y="52" width="70" height="5" rx="1.5" fill="white" fillOpacity="0.9" />
      <rect x="35" y="62" width="50" height="3" rx="1" fill="white" fillOpacity="0.5" />
    </svg>
  )
}

function QuoteThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="qs-bg-quote" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#881337" />
          <stop offset="50%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#qs-bg-quote)" />
      <text x="14" y="32" fontSize="24" fill="white" fillOpacity="0.3" fontFamily="Georgia, serif">"</text>
      <rect x="24" y="28" width="72" height="4" rx="1" fill="white" fillOpacity="0.9" />
      <rect x="28" y="36" width="64" height="3" rx="1" fill="white" fillOpacity="0.7" />
      <rect x="32" y="44" width="56" height="3" rx="1" fill="white" fillOpacity="0.5" />
      <text x="98" y="56" fontSize="24" fill="white" fillOpacity="0.3" fontFamily="Georgia, serif">"</text>
      <rect x="40" y="62" width="40" height="2" rx="1" fill="white" fillOpacity="0.4" />
    </svg>
  )
}

// ============================================
// 模板配置
// ============================================

interface TemplateCard {
  id: TemplateType
  name: string
  thumbnail: React.ReactNode
}

const TEMPLATES: TemplateCard[] = [
  { id: 'code-snippet', name: 'Code Snippet', thumbnail: <CodeSnippetThumbnail /> },
  { id: 'minimalist', name: 'Minimalist', thumbnail: <MinimalistThumbnail /> },
  { id: 'split', name: 'Split', thumbnail: <SplitThumbnail /> },
  { id: 'banner', name: 'Banner', thumbnail: <BannerThumbnail /> },
  { id: 'quote', name: 'Quote', thumbnail: <QuoteThumbnail /> },
]

// ============================================
// Step Indicator 组件
// ============================================

function StepIndicator({
  currentStep,
  onStepClick,
}: {
  currentStep: number
  onStepClick: (step: number) => void
}) {
  const steps = [
    { id: 1, label: 'Template' },
    { id: 2, label: 'Content' },
    { id: 3, label: 'Theme' },
    { id: 4, label: 'Done' },
  ]

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
      {steps.map((step, index) => {
        const isActive = currentStep === step.id
        const isCompleted = currentStep > step.id
        const isClickable = isCompleted

        return (
          <div key={step.id} style={{ display: 'flex', alignItems: 'center' }}>
            <button
              onClick={() => isClickable && onStepClick(step.id)}
              disabled={!isClickable}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                cursor: isClickable ? 'pointer' : 'default',
                background: 'none',
                border: 'none',
                padding: 0,
              }}
            >
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                  backgroundColor: isActive
                    ? 'var(--color-primary)'
                    : isCompleted
                    ? 'rgba(204, 120, 92, 0.2)'
                    : 'var(--color-bg-tertiary)',
                  color: isActive
                    ? 'white'
                    : isCompleted
                    ? 'var(--color-primary)'
                    : 'var(--color-text-muted)',
                }}
              >
                {isCompleted ? <Check size={12} /> : step.id}
              </div>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 500,
                  color: isActive
                    ? 'var(--color-primary)'
                    : isCompleted
                    ? 'var(--color-text-secondary)'
                    : 'var(--color-text-muted)',
                }}
              >
                {step.label}
              </span>
            </button>
            {index < steps.length - 1 && (
              <div
                style={{
                  width: '24px',
                  height: '2px',
                  margin: '0 4px',
                  backgroundColor: currentStep > step.id ? 'var(--color-primary)' : 'var(--color-border)',
                  transition: 'background-color 0.2s',
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ============================================
// Step 1: Template Selection
// ============================================

function StepTemplate() {
  const { template, setTemplate } = useEditorStore()

  return (
    <div>
      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '16px', lineHeight: 1.5 }}>
        Choose a layout that fits your content
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
        {TEMPLATES.map((t) => {
          const isSelected = template === t.id

          return (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id)}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '12px',
                overflow: 'hidden',
                outline: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                outlineOffset: isSelected ? '2px' : '0px',
                boxShadow: isSelected ? '0 10px 15px -3px rgba(204, 120, 92, 0.18)' : 'none',
                transition: 'all 0.2s',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                padding: 0,
              }}
            >
              {/* SVG Thumbnail */}
              <div style={{ aspectRatio: '3/2', width: '100%', backgroundColor: 'var(--color-bg-tertiary)' }}>
                {t.thumbnail}
              </div>

              {/* Card footer */}
              <div
                style={{
                  padding: '10px 12px',
                  textAlign: 'center',
                  backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.1)' : 'var(--color-bg-tertiary)',
                  color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                }}
              >
                <span style={{ fontSize: '12px', fontWeight: 500 }}>{t.name}</span>
              </div>

              {/* Selected indicator */}
              {isSelected && (
                <div
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                  }}
                >
                  <Check size={12} color="white" />
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ============================================
// Step 2: Content Input
// ============================================

function StepContent() {
  const { content, setTitle, setSubtitle, setAuthor, setTag } = useEditorStore()

  const quickTags = ['New', 'Tutorial', 'Guide', 'Tips', 'Deep Dive']

  const inputStyle: React.CSSProperties = {
    width: '100%',
    height: '42px',
    padding: '0 14px',
    backgroundColor: 'var(--color-bg-primary)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    fontSize: '13px',
    color: 'var(--color-text-primary)',
    outline: 'none',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '11px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--color-text-muted)',
    marginBottom: '6px',
  }

  return (
    <div>
      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '16px', lineHeight: 1.5 }}>
        Fill in the essential information
      </p>

      {/* Title */}
      <div style={{ marginBottom: '16px' }}>
        <label style={labelStyle}>
          Title <span style={{ color: '#f87171' }}>*</span>
        </label>
        <input
          type="text"
          value={content.title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Your awesome title here..."
          style={inputStyle}
          autoFocus
        />
      </div>

      {/* Subtitle */}
      <div style={{ marginBottom: '16px' }}>
        <label style={labelStyle}>Subtitle</label>
        <input
          type="text"
          value={content.subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          placeholder="A brief description..."
          style={inputStyle}
        />
      </div>

      {/* Author & Tag */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
        <div>
          <label style={labelStyle}>Author</label>
          <input
            type="text"
            value={content.author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="@username"
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Tag</label>
          <input
            type="text"
            value={content.tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="Tutorial"
            style={inputStyle}
          />
        </div>
      </div>

      {/* Quick Tags */}
      <div>
        <label style={labelStyle}>Quick Tags</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {quickTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setTag(tag)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 500,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                backgroundColor: content.tag === tag ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                color: content.tag === tag ? 'white' : 'var(--color-text-muted)',
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============================================
// Step 3: Theme Selection
// ============================================

function StepTheme() {
  const { theme, applyPreset } = useEditorStore()

  // 选择前 6 个预设
  const presets = THEME_PRESETS.slice(0, 6)

  return (
    <div>
      <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '16px', lineHeight: 1.5 }}>
        Pick a color theme for your image
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {presets.map((preset) => {
          const isSelected = theme.preset === preset.id

          return (
            <button
              key={preset.id}
              onClick={() => applyPreset(preset.id)}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                padding: '12px',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.15)' : 'var(--color-bg-tertiary)',
                outline: isSelected ? '2px solid var(--color-primary)' : 'none',
                outlineOffset: '-2px',
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  borderRadius: '8px',
                  background: `linear-gradient(135deg, ${preset.colors.join(', ')})`,
                  transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                  transition: 'transform 0.2s',
                }}
              />
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  color: isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)',
                }}
              >
                {preset.name}
              </span>

              {isSelected && (
                <div
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Check size={10} color="white" />
                </div>
              )}
            </button>
          )
        })}
      </div>

      <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', textAlign: 'center', marginTop: '16px' }}>
        💡 You can customize colors in the Theme panel later
      </p>
    </div>
  )
}

// ============================================
// Step 4: Finish
// ============================================

function StepFinish({
  onExport,
  onEdit,
  onReset,
}: {
  onExport: () => void
  onEdit: () => void
  onReset: () => void
}) {
  const buttonBaseStyle: React.CSSProperties = {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '13px',
    fontWeight: 500,
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  }

  return (
    <div>
      <div style={{ textAlign: 'center', padding: '16px 0 24px' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #22c55e, #10b981)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}
        >
          <Check size={32} color="white" />
        </div>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '4px' }}>All Set!</h3>
        <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
          Your OG Image is ready to export
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          onClick={onExport}
          style={{
            ...buttonBaseStyle,
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            fontWeight: 600,
          }}
        >
          <Download size={18} />
          Export Image
        </button>

        <button
          onClick={onEdit}
          style={{
            ...buttonBaseStyle,
            backgroundColor: 'var(--color-bg-tertiary)',
            color: 'var(--color-text-secondary)',
          }}
        >
          <Settings2 size={18} />
          Fine-tune in Editor
        </button>

        <button
          onClick={onReset}
          style={{
            ...buttonBaseStyle,
            backgroundColor: 'transparent',
            color: 'var(--color-text-muted)',
            padding: '12px',
          }}
        >
          <RotateCcw size={16} />
          Start Over
        </button>
      </div>
    </div>
  )
}

// ============================================
// Main Quick Start Panel
// ============================================

interface QuickStartPanelProps {
  onClose: () => void
  onExport: () => void
  onSwitchPanel?: (panelId: NavItemId) => void
}

export function QuickStartPanel({ onClose, onExport, onSwitchPanel }: QuickStartPanelProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const { reset } = useEditorStore()

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleReset = () => {
    reset()
    setCurrentStep(1)
  }

  const handleEdit = () => {
    // 切换到 Content 面板
    if (onSwitchPanel) {
      onSwitchPanel('content')
    } else {
      onClose()
    }
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Step indicator */}
      <StepIndicator currentStep={currentStep} onStepClick={setCurrentStep} />

      {/* Step content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {currentStep === 1 && <StepTemplate />}
        {currentStep === 2 && <StepContent />}
        {currentStep === 3 && <StepTheme />}
        {currentStep === 4 && (
          <StepFinish onExport={onExport} onEdit={handleEdit} onReset={handleReset} />
        )}
      </div>

      {/* Navigation buttons */}
      {currentStep < 4 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '20px',
            marginTop: 'auto',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 500,
              border: 'none',
              cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
              backgroundColor: currentStep === 1 ? 'transparent' : 'var(--color-bg-tertiary)',
              color: currentStep === 1 ? 'var(--color-text-muted)' : 'var(--color-text-secondary)',
              opacity: currentStep === 1 ? 0.5 : 1,
            }}
          >
            <ChevronLeft size={16} />
            Back
          </button>
          <button
            onClick={handleNext}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 20px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              backgroundColor: 'var(--color-primary)',
              color: 'white',
            }}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
