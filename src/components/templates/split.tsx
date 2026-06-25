'use client'

import type { ContentConfig, IconConfig, CodeConfig, TypographyConfig } from '@/types'
import { LogoOrIconDisplay } from '../ui/logo-or-icon-display'
import { IconDisplay } from '../ui/icon-display'

interface SplitTemplateProps {
  content: ContentConfig
  icon: IconConfig
  code: CodeConfig
  typography: TypographyConfig
}

/**
 * Split 模板：左侧文字内容 + 右侧大图标
 * 这是一种经典的分屏布局，适合展示技术主题
 */
export function SplitTemplate({
  content,
  icon,
  typography,
}: SplitTemplateProps) {
  const titleSizeMap = {
    regular: 400,
    medium: 500,
    bold: 700,
    black: 900,
  }

  const hasIcon = icon.primary || icon.customLogo

  return (
    <div className="absolute inset-0 flex">
      {/* 左侧内容区 */}
      <div
        className="flex-1 flex flex-col justify-center"
        style={{ padding: `48px ${typography.contentPadding}px`, paddingRight: '32px' }}
      >
        {/* 标签 */}
        {content.tag && (
          <div
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-4 w-fit"
            style={{
              backgroundColor: 'rgba(204, 120, 92, 0.2)',
              color: '#a9583e',
            }}
          >
            {content.tag}
          </div>
        )}

        {/* 标题 */}
        <h1
          className="leading-tight mb-4"
          style={{
            fontSize: typography.titleSize === 'auto' ? '52px' : `${typography.titleSize}px`,
            fontWeight: titleSizeMap[typography.titleWeight],
            color: typography.titleColor,
            textAlign: typography.textAlign,
            whiteSpace: content.title.includes('\n') ? 'pre-wrap' : 'nowrap',
            lineHeight: 1.2,
          }}
        >
          {content.title}
        </h1>

        {/* 副标题 */}
        {content.subtitle && (
          <p
            className="text-xl mb-6"
            style={{
              color: typography.subtitleColor,
              textAlign: typography.textAlign,
              whiteSpace: content.subtitle.includes('\n') ? 'pre-wrap' : 'nowrap',
              lineHeight: 1.5,
            }}
          >
            {content.subtitle}
          </p>
        )}

        {/* 作者信息 */}
        <div
          className="flex items-center gap-4 text-sm"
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
      </div>

      {/* 中间分隔线 */}
      <div className="w-px bg-white/10" />

      {/* 右侧区域 - 主图标展示 */}
      <div className="flex-1 flex flex-col items-center justify-center p-12 relative">
        {/* 主图标（大尺寸） */}
        {hasIcon ? (
          <div className="relative">
            {/* 发光效果背景 */}
            <div
              className="absolute inset-0 blur-3xl opacity-20 rounded-full"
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
                  width: icon.size * 2,
                  height: icon.size * 2,
                  objectFit: 'contain',
                }}
              />
            ) : icon.primary && (
              <IconDisplay
                icon={icon.primary}
                size={icon.size * 2}
                colorMode={icon.color}
                customColor={icon.customColor}
              />
            )}
          </div>
        ) : (
          /* 无图标时的装饰 */
          <div className="space-y-4 opacity-20">
            <div className="w-32 h-2 bg-white rounded-full" />
            <div className="w-24 h-2 bg-white rounded-full" />
            <div className="w-28 h-2 bg-white rounded-full" />
          </div>
        )}

        {/* 辅助图标（小尺寸，在主图标下方） */}
        {icon.secondary && icon.secondary.length > 0 && (
          <div className="flex gap-4 mt-8">
            {icon.secondary.map((secIcon, index) => (
              <div key={index} className="opacity-60">
                <IconDisplay
                  icon={secIcon}
                  size={icon.size * 0.6}
                  colorMode={icon.color}
                  customColor={icon.customColor}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
