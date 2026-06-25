'use client'

import { useState } from 'react'
import { Code, FileCode, FileText } from 'lucide-react'
import { useEditorStore } from '@/store/editor'
import { SUPPORTED_LANGUAGES, CODE_THEMES } from '@/lib/constants'
import { Section, Divider } from '@/components/ui/section'
import { Toggle } from '@/components/ui/toggle'
import { IconInput } from '@/components/ui/icon-input'
import { Slider } from '@/components/ui/slider'
import { CodeEditor } from '@/components/ui/code-editor'
import { getSnippetsByLanguage, type CodeSnippet } from '@/lib/code-snippets'
import type { WindowStyle, CodeTheme } from '@/types'

// Window style visual cards
function WindowStyleCard({
  style,
  isSelected,
  onClick,
}: {
  style: WindowStyle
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
        padding: '10px',
        borderRadius: '12px',
        transition: 'all 0.2s',
        backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.15)' : 'var(--color-bg-tertiary)',
        border: isSelected ? '2px solid var(--color-primary)' : '2px solid transparent',
        cursor: 'pointer',
      }}
    >
      {/* Window preview */}
      <div
        style={{
          width: '100%',
          height: '40px',
          backgroundColor: '#1e1e2e',
          borderRadius: '6px',
          overflow: 'hidden',
          marginBottom: '8px',
        }}
      >
        {style === 'macos' && (
          <div
            style={{
              height: '16px',
              backgroundColor: '#2d2d3a',
              display: 'flex',
              alignItems: 'center',
              padding: '0 8px',
              gap: '4px',
            }}
          >
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#27ca3f' }} />
          </div>
        )}
        {style === 'windows' && (
          <div
            style={{
              height: '16px',
              backgroundColor: '#2d2d3a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              padding: '0 8px',
              gap: '6px',
            }}
          >
            <div style={{ width: '8px', height: '2px', backgroundColor: 'var(--color-text-muted)' }} />
            <div
              style={{ width: '8px', height: '8px', border: '1px solid var(--color-text-muted)', boxSizing: 'border-box' }}
            />
            <div style={{ fontSize: '8px', color: 'var(--color-text-muted)' }}>×</div>
          </div>
        )}
        {style === 'plain' && (
          <div
            style={{
              height: '16px',
              backgroundColor: '#2d2d3a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '6px',
                backgroundColor: 'rgba(var(--color-text-muted-rgb), 0.3)',
                borderRadius: '3px',
              }}
            />
          </div>
        )}
        {style === 'none' && <div style={{ height: '16px', backgroundColor: '#1e1e2e' }} />}
        {/* Code lines preview */}
        <div style={{ padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ width: '32px', height: '4px', backgroundColor: 'rgba(204, 120, 92, 0.5)', borderRadius: '2px' }} />
          <div style={{ width: '48px', height: '4px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '2px' }} />
        </div>
      </div>
      {/* Label */}
      <span
        style={{
          fontSize: '11px',
          fontWeight: 500,
          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
        }}
      >
        {style === 'macos' ? 'macOS' : style === 'windows' ? 'Windows' : style === 'plain' ? 'Plain' : 'None'}
      </span>
    </button>
  )
}

// Theme preview with color
function ThemeOption({
  theme,
  isSelected,
  onClick,
}: {
  theme: (typeof CODE_THEMES)[0]
  isSelected: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px',
        borderRadius: '12px',
        transition: 'all 0.2s',
        backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.15)' : 'var(--color-bg-tertiary)',
        outline: isSelected ? '1px solid var(--color-primary)' : 'none',
        outlineOffset: '-1px',
        border: 'none',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          width: '20px',
          height: '20px',
          borderRadius: '6px',
          backgroundColor: theme.background,
          border: '1px solid rgba(255,255,255,0.1)',
        }}
      />
      <span
        style={{
          fontSize: '12px',
          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
        }}
      >
        {theme.name}
      </span>
    </button>
  )
}

export function CodePanel() {
  const {
    code,
    setCode,
    setLanguage,
    setCodeTheme,
    setWindowStyle,
    setWindowTitle,
    toggleLineNumbers,
    setStartLine,
    setHighlightLines,
  } = useEditorStore()

  const [showSnippets, setShowSnippets] = useState(false)

  const windowStyles: WindowStyle[] = ['macos', 'windows', 'plain', 'none']

  // 获取当前语言的代码片段
  const snippets = getSnippetsByLanguage(code.language)

  // 应用代码片段
  const applySnippet = (snippet: CodeSnippet) => {
    setCode(snippet.code)
    setShowSnippets(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Code Content */}
      <Section title="Code">
        <CodeEditor
          value={code.content}
          onChange={setCode}
          placeholder="Enter your code here..."
          rows={6}
        />
        <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '6px' }}>
          Tab for indent, auto bracket pairing enabled
        </p>
      </Section>

      {/* Quick Snippets */}
      {snippets.length > 0 && (
        <>
          <Section title="Quick Snippets">
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowSnippets(!showSnippets)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '10px 14px',
                  backgroundColor: 'var(--color-bg-tertiary)',
                  border: 'none',
                  borderRadius: '12px',
                  color: 'var(--color-text-secondary)',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                <FileText size={16} />
                Insert code snippet...
              </button>

              {/* Dropdown */}
              {showSnippets && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    right: 0,
                    backgroundColor: 'var(--color-bg-elevated)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    zIndex: 10,
                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                  }}
                >
                  {snippets.map((snippet) => (
                    <button
                      key={snippet.id}
                      onClick={() => applySnippet(snippet)}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px',
                        width: '100%',
                        padding: '10px 14px',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid var(--color-border)',
                        color: 'var(--color-text-primary)',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'background-color 0.15s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--color-bg-hover)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent'
                      }}
                    >
                      <span style={{ fontSize: '13px', fontWeight: 500 }}>{snippet.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                        {snippet.description}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Section>
        </>
      )}

      <Divider />

      {/* Language Selection */}
      <Section title="Language">
        <select
          value={code.language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            width: '100%',
            height: '40px',
            paddingLeft: '14px',
            paddingRight: '36px',
            backgroundColor: 'var(--color-bg-tertiary)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            color: 'var(--color-text-primary)',
            fontSize: '14px',
            outline: 'none',
            cursor: 'pointer',
            appearance: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 12px center',
          }}
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option key={lang.id} value={lang.id}>
              {lang.name}
            </option>
          ))}
        </select>
      </Section>

      <Divider />

      {/* Window Style - Visual Cards */}
      <Section title="Window Style">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {windowStyles.map((style) => (
            <WindowStyleCard
              key={style}
              style={style}
              isSelected={code.windowStyle === style}
              onClick={() => setWindowStyle(style)}
            />
          ))}
        </div>

        {/* Window Title */}
        {code.windowStyle !== 'none' && (
          <div style={{ marginTop: '16px' }}>
            <IconInput
              icon={FileCode}
              label="Window Title"
              value={code.windowTitle}
              onChange={setWindowTitle}
              placeholder="index.ts"
            />
          </div>
        )}
      </Section>

      <Divider />

      {/* Theme Selection - Grid with preview */}
      <Section title="Theme">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {CODE_THEMES.map((theme) => (
            <ThemeOption
              key={theme.id}
              theme={theme}
              isSelected={code.theme === theme.id}
              onClick={() => setCodeTheme(theme.id as CodeTheme)}
            />
          ))}
        </div>
      </Section>

      <Divider />

      {/* Line Numbers */}
      <Section title="Line Numbers">
        <div
          style={{
            padding: '16px',
            backgroundColor: 'rgba(var(--color-bg-tertiary-rgb), 0.5)',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <Toggle label="Show Line Numbers" checked={code.showLineNumbers} onChange={toggleLineNumbers} />

          {code.showLineNumbers && <Slider label="Start Line" value={code.startLine} min={1} max={100} onChange={setStartLine} />}
        </div>
      </Section>

      <Divider />

      {/* Highlight Lines */}
      <Section title="Highlight">
        <IconInput label="Highlight Lines" value={code.highlightLines} onChange={setHighlightLines} placeholder="e.g. 2, 4-6" />
        <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
          Comma-separated line numbers or ranges
        </p>
      </Section>
    </div>
  )
}
