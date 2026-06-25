'use client'

import type { ContentConfig, IconConfig, CodeConfig, TypographyConfig } from '@/types'
import { LogoOrIconDisplay } from '../ui/logo-or-icon-display'
import { IconDisplay } from '../ui/icon-display'

interface BannerTemplateProps {
  content: ContentConfig
  icon: IconConfig
  code: CodeConfig
  typography: TypographyConfig
}

/**
 * Banner 模板：醒目的横幅布局
 * 特点是大图标带发光效果，适合产品发布、公告等场景
 */
export function BannerTemplate({
  content,
  icon,
  typography,
}: BannerTemplateProps) {
  const titleSizeMap = {
    regular: 400,
    medium: 500,
    bold: 700,
    black: 900,
  }

  const showIcon = (icon.primary || icon.customLogo) && icon.position !== 'hidden'

  // Banner 的图标带发光效果
  const IconWithGlow = () => (
    <div className="relative">
      {/* 发光效果 */}
      <div
        className="absolute inset-0 blur-3xl opacity-30 rounded-full"
        style={{
          backgroundColor: icon.primary?.color || '#cc785c',
          transform: 'scale(1.5)',
        }}
      />
      {icon.customLogo ? (
        <img
          src={icon.customLogo}
          alt="Custom Logo"
          style={{
            width: icon.size * 1.5,
            height: icon.size * 1.5,
            objectFit: 'contain',
          }}
        />
      ) : icon.primary && (
        <IconDisplay
          icon={icon.primary}
          size={icon.size * 1.5}
          colorMode={icon.color}
          customColor={icon.customColor}
        />
      )}
    </div>
  )

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center text-center"
      style={{ padding: `48px ${typography.contentPadding}px` }}
    >
      {/* 图标在标题上方 */}
      {showIcon && icon.position === 'above' && (
        <div className="mb-8">
          <IconWithGlow />
        </div>
      )}

      {/* 标签 */}
      {content.tag && (
        <div
          className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium mb-4"
          style={{
            backgroundColor: 'rgba(204, 120, 92, 0.2)',
            color: '#a9583e',
          }}
        >
          {content.tag}
        </div>
      )}

      {/* 标题区域 */}
      <div 
        className="flex items-center gap-6 mb-4 max-w-4xl"
        style={{ 
          flexDirection: icon.position === 'inline-right' ? 'row-reverse' : 'row',
          justifyContent: 'center',
        }}
      >
        {/* 图标在标题左侧或右侧 */}
        {showIcon && (icon.position === 'inline-left' || icon.position === 'inline-right') && (
          <div className="shrink-0">
            <IconWithGlow />
          </div>
        )}
        <h1
          className="leading-tight"
          style={{
            fontSize: typography.titleSize === 'auto' ? '56px' : `${typography.titleSize}px`,
            fontWeight: titleSizeMap[typography.titleWeight],
            color: typography.titleColor,
            whiteSpace: content.title.includes('\n') ? 'pre-wrap' : 'nowrap',
            lineHeight: 1.2,
          }}
        >
          {content.title}
        </h1>
      </div>

      {/* 副标题 */}
      {content.subtitle && (
        <p
          className="text-xl mb-6"
          style={{
            color: typography.subtitleColor,
            whiteSpace: content.subtitle.includes('\n') ? 'pre-wrap' : 'nowrap',
            lineHeight: 1.5,
          }}
        >
          {content.subtitle}
        </p>
      )}

      {/* 作者信息 */}
      <div
        className="flex items-center gap-4 text-sm mt-2"
        style={{ color: typography.subtitleColor }}
      >
        <span className="font-medium">{content.author}</span>
        {content.showDate && (
          <>
            <span>•</span>
            <span>{content.date}</span>
          </>
        )}
        {content.showReadingTime && (
          <>
            <span>•</span>
            <span>{content.readingTime} min read</span>
          </>
        )}
      </div>

      {/* 图标在内容下方 */}
      {showIcon && icon.position === 'below' && (
        <div className="mt-8">
          <IconWithGlow />
        </div>
      )}

      {/* 底部装饰线 */}
      <div className="absolute bottom-12 flex gap-2">
        <div className="w-12 h-1 rounded-full bg-white/20" />
        <div className="w-8 h-1 rounded-full bg-white/40" />
        <div className="w-12 h-1 rounded-full bg-white/20" />
      </div>
    </div>
  )
}
