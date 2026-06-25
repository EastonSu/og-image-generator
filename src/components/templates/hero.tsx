'use client'

import type { ContentConfig, IconConfig, CodeConfig, TypographyConfig } from '@/types'
import { LogoOrIconDisplay } from '../ui/logo-or-icon-display'

interface HeroTemplateProps {
  content: ContentConfig
  icon: IconConfig
  code: CodeConfig
  typography: TypographyConfig
}

/**
 * Hero 模板：大背景 + 居中文字
 * 适合产品发布、重大公告等场景
 */
export function HeroTemplate({
  content,
  icon,
  typography,
}: HeroTemplateProps) {
  const titleSizeMap = {
    regular: 400,
    medium: 500,
    bold: 700,
    black: 900,
  }

  const showIcon = (icon.primary || icon.customLogo) && icon.position !== 'hidden'

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center text-center"
      style={{ padding: `64px ${typography.contentPadding}px` }}
    >
      {/* 装饰性光晕 */}
      <div
        style={{
          position: 'absolute',
          top: '-50%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '150%',
          height: '100%',
          background: 'radial-gradient(ellipse at center, rgba(204, 120, 92, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 顶部图标 */}
      {showIcon && (
        <div className="mb-8 relative">
          <LogoOrIconDisplay icon={icon} />
          {/* 图标光晕效果 */}
          <div
            style={{
              position: 'absolute',
              inset: '-20px',
              background: 'radial-gradient(circle, rgba(204, 120, 92, 0.3) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
              zIndex: -1,
            }}
          />
        </div>
      )}

      {/* 标签 */}
      {content.tag && (
        <div
          className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
          style={{
            background: 'linear-gradient(135deg, rgba(204, 120, 92, 0.3) 0%, rgba(232, 165, 90, 0.3) 100%)',
            color: '#faf9f5',
            border: '1px solid rgba(204, 120, 92, 0.4)',
          }}
        >
          {content.tag}
        </div>
      )}

      {/* 主标题 */}
      <h1
        className="leading-tight mb-6 max-w-5xl"
        style={{
          fontSize: typography.titleSize === 'auto' ? '72px' : `${typography.titleSize}px`,
          fontWeight: titleSizeMap[typography.titleWeight],
          color: typography.titleColor,
          whiteSpace: content.title.includes('\n') ? 'pre-wrap' : 'normal',
          lineHeight: 1.15,
          textShadow: '0 4px 24px rgba(0, 0, 0, 0.3)',
        }}
      >
        {content.title}
      </h1>

      {/* 副标题 */}
      {content.subtitle && (
        <p
          className="max-w-3xl"
          style={{
            fontSize: '24px',
            color: typography.subtitleColor,
            lineHeight: 1.5,
            opacity: 0.9,
            whiteSpace: content.subtitle.includes('\n') ? 'pre-wrap' : 'normal',
          }}
        >
          {content.subtitle}
        </p>
      )}

      {/* 底部元数据 */}
      {(content.author || content.showDate || content.showReadingTime) && (
        <div
          className="flex items-center gap-6 mt-8"
          style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}
        >
          {content.author && (
            <span className="flex items-center gap-2">
              <span style={{ opacity: 0.7 }}>by</span>
              <span style={{ fontWeight: 500, color: typography.subtitleColor }}>{content.author}</span>
            </span>
          )}
          {content.showDate && content.date && (
            <span style={{ opacity: 0.8 }}>
              {new Date(content.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          )}
          {content.showReadingTime && (
            <span style={{ opacity: 0.8 }}>{content.readingTime} min read</span>
          )}
        </div>
      )}
    </div>
  )
}
