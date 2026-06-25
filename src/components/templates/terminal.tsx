'use client'

import type { ContentConfig, IconConfig, CodeConfig, TypographyConfig } from '@/types'
import { LogoOrIconDisplay } from '../ui/logo-or-icon-display'

interface TerminalTemplateProps {
  content: ContentConfig
  icon: IconConfig
  code: CodeConfig
  typography: TypographyConfig
}

/**
 * Terminal 模板：终端/命令行风格
 * 适合 CLI 工具、开发者工具发布
 */
export function TerminalTemplate({
  content,
  icon,
  code,
  typography,
}: TerminalTemplateProps) {
  const titleSizeMap = {
    regular: 400,
    medium: 500,
    bold: 700,
    black: 900,
  }

  const showIcon = (icon.primary || icon.customLogo) && icon.position !== 'hidden'

  // 生成终端提示符
  const getPrompt = () => {
    return (
      <span style={{ color: '#10b981' }}>
        <span style={{ color: '#cc785c' }}>~</span>
        <span style={{ color: '#64748b' }}>/</span>
        <span style={{ color: '#e8a55a' }}>dev</span>
        <span style={{ color: '#64748b' }}> $ </span>
      </span>
    )
  }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ padding: '40px' }}
    >
      {/* 终端窗口 */}
      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          borderRadius: '16px',
          overflow: 'hidden',
          background: '#0d1117',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* 终端标题栏 */}
        <div
          style={{
            height: '40px',
            background: '#161b22',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
          }}
        >
          {/* 窗口按钮 */}
          <div className="flex items-center gap-2">
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27ca3f' }} />
          </div>
          {/* 终端标题 */}
          <div
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: '13px',
              color: '#8b949e',
              fontFamily: 'var(--font-mono)',
            }}
          >
            Terminal — zsh
          </div>
          {/* 图标 */}
          {showIcon && (
            <div style={{ position: 'absolute', right: '16px' }}>
              <LogoOrIconDisplay icon={{ ...icon, size: 24 }} />
            </div>
          )}
        </div>

        {/* 终端内容区 */}
        <div
          style={{
            padding: '32px 40px',
            fontFamily: 'var(--font-mono)',
            lineHeight: 1.8,
          }}
        >
          {/* 标签行 */}
          {content.tag && (
            <div style={{ marginBottom: '16px' }}>
              {getPrompt()}
              <span style={{ color: '#7c3aed' }}>echo </span>
              <span style={{ color: '#22d3ee' }}>&quot;{content.tag}&quot;</span>
            </div>
          )}

          {/* 主标题 - 作为 ASCII art 或命令输出 */}
          <div style={{ marginBottom: '20px' }}>
            {getPrompt()}
            <span style={{ color: '#f1fa8c' }}>./</span>
            <span style={{ color: '#10b981' }}>announce</span>
            <span style={{ color: '#64748b' }}> --title</span>
          </div>

          <div
            style={{
              fontSize: typography.titleSize === 'auto' ? '48px' : `${typography.titleSize}px`,
              fontWeight: titleSizeMap[typography.titleWeight],
              color: typography.titleColor,
              whiteSpace: content.title.includes('\n') ? 'pre-wrap' : 'normal',
              lineHeight: 1.2,
              marginBottom: '24px',
              paddingLeft: '24px',
              borderLeft: '3px solid #cc785c',
            }}
          >
            {content.title}
          </div>

          {/* 副标题 - 作为输出 */}
          {content.subtitle && (
            <>
              <div style={{ marginBottom: '8px', color: '#64748b' }}>
                <span style={{ color: '#64748b' }}>{'>'} </span>
                <span style={{ color: '#8b949e' }}>Description:</span>
              </div>
              <div
                style={{
                  fontSize: '18px',
                  color: typography.subtitleColor,
                  lineHeight: 1.6,
                  paddingLeft: '24px',
                  marginBottom: '24px',
                  whiteSpace: content.subtitle.includes('\n') ? 'pre-wrap' : 'normal',
                }}
              >
                {content.subtitle}
              </div>
            </>
          )}

          {/* 元信息 - 作为 JSON 输出 */}
          {(content.author || content.showDate || content.showReadingTime) && (
            <div style={{ color: '#64748b' }}>
              <div>{'{'}</div>
              {content.author && (
                <div style={{ paddingLeft: '24px' }}>
                  <span style={{ color: '#7c3aed' }}>&quot;author&quot;</span>
                  <span>: </span>
                  <span style={{ color: '#10b981' }}>&quot;{content.author}&quot;</span>
                  <span>,</span>
                </div>
              )}
              {content.showDate && content.date && (
                <div style={{ paddingLeft: '24px' }}>
                  <span style={{ color: '#7c3aed' }}>&quot;date&quot;</span>
                  <span>: </span>
                  <span style={{ color: '#10b981' }}>&quot;{content.date}&quot;</span>
                  <span>,</span>
                </div>
              )}
              {content.showReadingTime && (
                <div style={{ paddingLeft: '24px' }}>
                  <span style={{ color: '#7c3aed' }}>&quot;readingTime&quot;</span>
                  <span>: </span>
                  <span style={{ color: '#f1fa8c' }}>{content.readingTime}</span>
                </div>
              )}
              <div>{'}'}</div>
            </div>
          )}

          {/* 闪烁光标 */}
          <div style={{ marginTop: '16px' }}>
            {getPrompt()}
            <span
              style={{
                display: 'inline-block',
                width: '10px',
                height: '20px',
                backgroundColor: '#e5e5e5',
                animation: 'blink 1s step-end infinite',
              }}
            />
          </div>
        </div>
      </div>

      {/* CSS 动画 */}
      <style jsx>{`
        @keyframes blink {
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
