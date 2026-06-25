'use client'

import type { ContentConfig, IconConfig, CodeConfig, TypographyConfig } from '@/types'
import { LogoOrIconDisplay } from '../ui/logo-or-icon-display'

interface QuoteTemplateProps {
  content: ContentConfig
  icon: IconConfig
  code: CodeConfig
  typography: TypographyConfig
}

/**
 * Quote 模板：引用/名言风格布局
 * 特点是大引号装饰，适合展示金句、引用等内容
 */
export function QuoteTemplate({
  content,
  icon,
  typography,
}: QuoteTemplateProps) {
  const titleSizeMap = {
    regular: 400,
    medium: 500,
    bold: 700,
    black: 900,
  }

  const showIcon = (icon.primary || icon.customLogo) && icon.position !== 'hidden'

  return (
    <div 
      className="absolute inset-0 flex flex-col justify-center"
      style={{ padding: `48px ${typography.contentPadding}px` }}
    >
      {/* 大引号装饰 */}
      <div
        className="absolute top-12 text-[180px] font-serif leading-none opacity-10 select-none"
        style={{ color: typography.titleColor, left: `${typography.contentPadding}px` }}
      >
        "
      </div>

      {/* 主内容区 */}
      <div className="relative z-10 max-w-4xl">
        {/* 图标在标题上方 */}
        {showIcon && icon.position === 'above' && (
          <div className="mb-6">
            <LogoOrIconDisplay icon={icon} />
          </div>
        )}

        {/* 标签 */}
        {content.tag && (
          <div
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-6"
            style={{
              backgroundColor: 'rgba(204, 120, 92, 0.2)',
              color: '#a9583e',
            }}
          >
            {content.tag}
          </div>
        )}

        {/* 引用内容区域 - inline 位置时图标在引用文字旁边 */}
        <div
          className="flex gap-4 mb-8"
          style={{
            flexDirection: icon.position === 'inline-right' ? 'row-reverse' : 'row',
            alignItems: 'flex-start',
          }}
        >
          {/* 图标在引用左侧或右侧 */}
          {showIcon && (icon.position === 'inline-left' || icon.position === 'inline-right') && (
            <div className="shrink-0 pt-2">
              <LogoOrIconDisplay icon={icon} />
            </div>
          )}
          <blockquote
            className="leading-relaxed flex-1"
            style={{
              fontSize: typography.titleSize === 'auto' ? '44px' : `${typography.titleSize}px`,
              fontWeight: titleSizeMap[typography.titleWeight],
              color: typography.titleColor,
              textAlign: typography.textAlign,
              fontStyle: 'italic',
              whiteSpace: content.title.includes('\n') ? 'pre-wrap' : 'nowrap',
              lineHeight: 1.3,
            }}
          >
            {content.title}
          </blockquote>
        </div>

        {/* 副标题作为补充说明 */}
        {content.subtitle && (
          <p
            className="text-lg mb-6"
            style={{
              color: typography.subtitleColor,
              textAlign: typography.textAlign,
              whiteSpace: content.subtitle.includes('\n') ? 'pre-wrap' : 'nowrap',
              lineHeight: 1.5,
            }}
          >
            — {content.subtitle}
          </p>
        )}

        {/* 作者信息 */}
        <div className="flex items-center gap-4 mt-8">
          <div>
            <div
              className="font-semibold"
              style={{ color: typography.titleColor }}
            >
              {content.author}
            </div>
            <div
              className="text-sm flex items-center gap-2"
              style={{ color: typography.subtitleColor }}
            >
              {content.showDate && <span>{content.date}</span>}
              {content.showDate && content.showReadingTime && <span>•</span>}
              {content.showReadingTime && <span>{content.readingTime} min read</span>}
            </div>
          </div>
        </div>

        {/* 图标在内容下方 */}
        {showIcon && icon.position === 'below' && (
          <div className="mt-8">
            <LogoOrIconDisplay icon={icon} />
          </div>
        )}
      </div>

      {/* 右下引号装饰 */}
      <div
        className="absolute bottom-8 right-12 text-[180px] font-serif leading-none opacity-10 select-none rotate-180"
        style={{ color: typography.titleColor }}
      >
        "
      </div>
    </div>
  )
}
