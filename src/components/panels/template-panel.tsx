'use client'

import { useEditorStore } from '@/store/editor'
import type { TemplateType } from '@/types'

// SVG Thumbnail components for each template
function CodeSnippetThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Background gradient */}
      <defs>
        <linearGradient id="bg-code" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#bg-code)" />
      
      {/* Left side - text area */}
      <rect x="8" y="16" width="32" height="4" rx="1" fill="white" fillOpacity="0.9" />
      <rect x="8" y="24" width="24" height="3" rx="1" fill="white" fillOpacity="0.5" />
      <rect x="8" y="30" width="20" height="2" rx="1" fill="white" fillOpacity="0.3" />
      
      {/* Icon circle */}
      <circle cx="16" cy="52" r="6" fill="white" fillOpacity="0.2" />
      
      {/* Right side - code window */}
      <rect x="52" y="12" width="60" height="56" rx="3" fill="#1e1e2e" />
      {/* Window dots */}
      <circle cx="58" cy="18" r="2" fill="#ff5f56" />
      <circle cx="64" cy="18" r="2" fill="#ffbd2e" />
      <circle cx="70" cy="18" r="2" fill="#27ca3f" />
      {/* Code lines */}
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
        <linearGradient id="bg-minimal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="50%" stopColor="#0891b2" />
          <stop offset="100%" stopColor="#cc785c" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#bg-minimal)" />
      
      {/* Center icon */}
      <circle cx="60" cy="28" r="10" fill="white" fillOpacity="0.2" />
      <circle cx="60" cy="28" r="6" fill="white" fillOpacity="0.4" />
      
      {/* Center text */}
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
        <linearGradient id="bg-split-left" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="bg-split-right" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#cc785c" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      
      {/* Left panel */}
      <rect width="60" height="80" rx="4" fill="url(#bg-split-left)" />
      {/* Right panel */}
      <rect x="60" width="60" height="80" fill="url(#bg-split-right)" />
      <rect x="116" width="4" height="80" rx="0 4 4 0" fill="url(#bg-split-right)" />
      
      {/* Left content */}
      <rect x="10" y="24" width="40" height="5" rx="1.5" fill="white" fillOpacity="0.9" />
      <rect x="10" y="34" width="32" height="3" rx="1" fill="white" fillOpacity="0.5" />
      <rect x="10" y="42" width="28" height="2" rx="1" fill="white" fillOpacity="0.3" />
      
      {/* Right icon */}
      <circle cx="90" cy="40" r="14" fill="white" fillOpacity="0.25" />
      <circle cx="90" cy="40" r="8" fill="white" fillOpacity="0.5" />
    </svg>
  )
}

function BannerThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="bg-banner" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7c2d12" />
          <stop offset="50%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#bg-banner)" />
      
      {/* Large top icon */}
      <circle cx="60" cy="24" r="14" fill="white" fillOpacity="0.2" />
      <circle cx="60" cy="24" r="10" fill="white" fillOpacity="0.3" />
      <circle cx="60" cy="24" r="6" fill="white" fillOpacity="0.5" />
      
      {/* Divider line */}
      <rect x="20" y="44" width="80" height="1" rx="0.5" fill="white" fillOpacity="0.3" />
      
      {/* Text below */}
      <rect x="25" y="52" width="70" height="5" rx="1.5" fill="white" fillOpacity="0.9" />
      <rect x="35" y="62" width="50" height="3" rx="1" fill="white" fillOpacity="0.5" />
    </svg>
  )
}

function QuoteThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="bg-quote" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#881337" />
          <stop offset="50%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#bg-quote)" />

      {/* Large quote mark */}
      <text x="14" y="32" fontSize="24" fill="white" fillOpacity="0.3" fontFamily="Georgia, serif">"</text>

      {/* Quote text lines */}
      <rect x="24" y="28" width="72" height="4" rx="1" fill="white" fillOpacity="0.9" />
      <rect x="28" y="36" width="64" height="3" rx="1" fill="white" fillOpacity="0.7" />
      <rect x="32" y="44" width="56" height="3" rx="1" fill="white" fillOpacity="0.5" />

      {/* Closing quote */}
      <text x="98" y="56" fontSize="24" fill="white" fillOpacity="0.3" fontFamily="Georgia, serif">"</text>

      {/* Author */}
      <rect x="40" y="62" width="40" height="2" rx="1" fill="white" fillOpacity="0.4" />
    </svg>
  )
}

function HeroThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="bg-hero" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
        <radialGradient id="glow-hero" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#cc785c" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#cc785c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#bg-hero)" />
      <rect width="120" height="80" rx="4" fill="url(#glow-hero)" />

      {/* Center icon with glow */}
      <circle cx="60" cy="22" r="10" fill="white" fillOpacity="0.15" />
      <circle cx="60" cy="22" r="6" fill="white" fillOpacity="0.3" />

      {/* Large centered title */}
      <rect x="20" y="40" width="80" height="6" rx="2" fill="white" fillOpacity="0.95" />
      <rect x="30" y="52" width="60" height="3" rx="1" fill="white" fillOpacity="0.5" />

      {/* Meta info */}
      <rect x="40" y="66" width="40" height="2" rx="1" fill="white" fillOpacity="0.3" />
    </svg>
  )
}

function GradientCardThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="bg-gcard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="card-gcard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e1e2e" />
          <stop offset="100%" stopColor="#141420" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#bg-gcard)" />

      {/* Card */}
      <rect x="10" y="10" width="100" height="60" rx="8" fill="url(#card-gcard)" stroke="#cc785c" strokeOpacity="0.3" strokeWidth="0.5" />

      {/* Corner glow */}
      <circle cx="20" cy="20" r="20" fill="#cc785c" fillOpacity="0.15" />
      <circle cx="100" cy="60" r="20" fill="#e8a55a" fillOpacity="0.1" />

      {/* Tag */}
      <rect x="18" y="18" width="24" height="8" rx="2" fill="#cc785c" fillOpacity="0.3" />

      {/* Title */}
      <rect x="18" y="34" width="60" height="5" rx="1.5" fill="white" fillOpacity="0.9" />
      <rect x="18" y="44" width="40" height="3" rx="1" fill="white" fillOpacity="0.5" />

      {/* Author */}
      <circle cx="24" cy="60" r="5" fill="#cc785c" fillOpacity="0.5" />
      <rect x="32" y="58" width="24" height="3" rx="1" fill="white" fillOpacity="0.4" />
    </svg>
  )
}

function TerminalThumbnail() {
  return (
    <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="bg-term" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a0a0f" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      <rect width="120" height="80" rx="4" fill="url(#bg-term)" />

      {/* Terminal window */}
      <rect x="8" y="8" width="104" height="64" rx="4" fill="#0d1117" stroke="white" strokeOpacity="0.1" strokeWidth="0.5" />

      {/* Title bar */}
      <rect x="8" y="8" width="104" height="12" rx="4" fill="#161b22" />
      <circle cx="16" cy="14" r="2.5" fill="#ff5f56" />
      <circle cx="24" cy="14" r="2.5" fill="#ffbd2e" />
      <circle cx="32" cy="14" r="2.5" fill="#27ca3f" />

      {/* Terminal content */}
      <rect x="14" y="28" width="6" height="3" rx="1" fill="#10b981" fillOpacity="0.8" />
      <rect x="22" y="28" width="24" height="3" rx="1" fill="#f1fa8c" fillOpacity="0.6" />

      <rect x="14" y="36" width="60" height="5" rx="1" fill="white" fillOpacity="0.9" />

      <rect x="14" y="46" width="40" height="3" rx="1" fill="white" fillOpacity="0.4" />

      {/* JSON-like output */}
      <rect x="14" y="54" width="8" height="2" rx="0.5" fill="#7c3aed" fillOpacity="0.6" />
      <rect x="24" y="54" width="16" height="2" rx="0.5" fill="#10b981" fillOpacity="0.6" />

      {/* Cursor */}
      <rect x="14" y="62" width="3" height="6" rx="0.5" fill="white" fillOpacity="0.8" />
    </svg>
  )
}

// Template card configuration
interface TemplateCard {
  id: TemplateType
  name: string
  thumbnail: React.ReactNode
}

const templates: TemplateCard[] = [
  {
    id: 'code-snippet',
    name: 'Code Snippet',
    thumbnail: <CodeSnippetThumbnail />,
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    thumbnail: <MinimalistThumbnail />,
  },
  {
    id: 'split',
    name: 'Split',
    thumbnail: <SplitThumbnail />,
  },
  {
    id: 'banner',
    name: 'Banner',
    thumbnail: <BannerThumbnail />,
  },
  {
    id: 'quote',
    name: 'Quote',
    thumbnail: <QuoteThumbnail />,
  },
  {
    id: 'hero',
    name: 'Hero',
    thumbnail: <HeroThumbnail />,
  },
  {
    id: 'gradient-card',
    name: 'Gradient Card',
    thumbnail: <GradientCardThumbnail />,
  },
  {
    id: 'terminal',
    name: 'Terminal',
    thumbnail: <TerminalThumbnail />,
  },
]

export function TemplatePanel() {
  const { template, setTemplate } = useEditorStore()

  return (
    <div>
      <p 
        className="text-[11px] text-[var(--color-text-muted)] leading-relaxed"
        style={{ marginTop: '-4px', marginBottom: '14px' }}
      >
        Choose a layout template for your OG image
      </p>

      {/* 2-column grid layout */}
      <div className="grid grid-cols-2 gap-3">
        {templates.map((t) => {
          const isSelected = template === t.id
          
          return (
          <button
            key={t.id}
            onClick={() => setTemplate(t.id)}
              className="group relative flex flex-col rounded-xl overflow-hidden transition-all duration-200"
              style={{
                outline: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                outlineOffset: isSelected ? '2px' : '0px',
                boxShadow: isSelected ? '0 10px 15px -3px rgba(204, 120, 92, 0.18)' : 'none',
              }}
            >
              {/* Thumbnail preview */}
              <div 
                className="aspect-[3/2] w-full overflow-hidden transition-transform duration-200"
                style={{ backgroundColor: 'var(--color-bg-tertiary)' }}
              >
                {t.thumbnail}
              </div>
              
              {/* Card footer with name */}
              <div 
                className="px-3 py-2.5 text-center transition-colors duration-200"
                style={{
                  backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.1)' : 'var(--color-bg-tertiary)',
                  color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                }}
              >
                <span className="text-[12px] font-medium">{t.name}</span>
              </div>
              
              {/* Selected indicator */}
              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--color-primary)] flex items-center justify-center shadow-lg">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6L5 8.5L9.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
            </div>
              )}
          </button>
          )
        })}
      </div>
    </div>
  )
}
