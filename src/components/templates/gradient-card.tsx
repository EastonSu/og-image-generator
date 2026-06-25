'use client'

import type { ContentConfig, IconConfig, CodeConfig, TypographyConfig } from '@/types'
import { LogoOrIconDisplay } from '../ui/logo-or-icon-display'

interface GradientCardTemplateProps {
  content: ContentConfig
  icon: IconConfig
  code: CodeConfig
  typography: TypographyConfig
}

/**
 * Gradient Card 模板：渐变卡片风格
 * 现代感强，适合技术博客、产品更新
 */
export function GradientCardTemplate({
  content,
  icon,
  typography,
}: GradientCardTemplateProps) {
  const titleSizeMap = {
    regular: 400,
    medium: 500,
    bold: 700,
    black: 900,
  }

  const showIcon = (icon.primary || icon.customLogo) && icon.position !== 'hidden'

  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ padding: '48px' }}
    >
      {/* 主卡片 */}
      <div
        style={{
          width: '100%',
          maxWidth: '900px',
          padding: '48px 56px',
          borderRadius: '32px',
          background: 'linear-gradient(145deg, rgba(30, 30, 46, 0.95) 0%, rgba(20, 20, 35, 0.98) 100%)',
          border: '1px solid rgba(204, 120, 92, 0.2)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05) inset',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* 渐变装饰 - 左上角 */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle at top left, rgba(204, 120, 92, 0.2) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        {/* 渐变装饰 - 右下角 */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle at bottom right, rgba(232, 165, 90, 0.15) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        {/* 卡片内容 */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* 头部：标签 + 图标 */}
          <div className="flex items-start justify-between mb-8">
            {/* 标签 */}
            {content.tag && (
              <div
                className="inline-flex items-center px-4 py-1.5 rounded-lg text-sm font-medium"
                style={{
                  background: 'linear-gradient(135deg, rgba(204, 120, 92, 0.25) 0%, rgba(232, 165, 90, 0.25) 100%)',
                  color: '#a9583e',
                  border: '1px solid rgba(232, 165, 90, 0.3)',
                }}
              >
                {content.tag}
              </div>
            )}

            {/* 图标 */}
            {showIcon && (
              <LogoOrIconDisplay icon={icon} />
            )}
          </div>

          {/* 主标题 */}
          <h1
            className="leading-tight mb-4"
            style={{
              fontSize: typography.titleSize === 'auto' ? '56px' : `${typography.titleSize}px`,
              fontWeight: titleSizeMap[typography.titleWeight],
              color: typography.titleColor,
              whiteSpace: content.title.includes('\n') ? 'pre-wrap' : 'normal',
              lineHeight: 1.2,
            }}
          >
            {content.title}
          </h1>

          {/* 副标题 */}
          {content.subtitle && (
            <p
              className="mb-8"
              style={{
                fontSize: '20px',
                color: typography.subtitleColor,
                lineHeight: 1.6,
                maxWidth: '600px',
                whiteSpace: content.subtitle.includes('\n') ? 'pre-wrap' : 'normal',
              }}
            >
              {content.subtitle}
            </p>
          )}

          {/* 底部信息 */}
          <div className="flex items-center gap-6 pt-6 border-t border-white/10">
            {content.author && (
              <div className="flex items-center gap-3">
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #cc785c 0%, #e8a55a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '14px',
                  }}
                >
                  {content.author.charAt(0).toUpperCase()}
                </div>
                <span style={{ color: typography.subtitleColor, fontWeight: 500 }}>
                  {content.author}
                </span>
              </div>
            )}

            {content.showDate && content.date && (
              <span style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                {new Date(content.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            )}

            {content.showReadingTime && (
              <span style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                {content.readingTime} min read
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
