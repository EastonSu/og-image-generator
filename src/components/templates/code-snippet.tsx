'use client'

import type { ContentConfig, IconConfig, CodeConfig, TypographyConfig } from '@/types'
import { CodeWindow } from '../ui/code-window'
import { LogoOrIconDisplay } from '../ui/logo-or-icon-display'

interface CodeSnippetTemplateProps {
  content: ContentConfig
  icon: IconConfig
  code: CodeConfig
  typography: TypographyConfig
}

export function CodeSnippetTemplate({
  content,
  icon,
  code,
  typography,
}: CodeSnippetTemplateProps) {
  const titleSizeMap = {
    regular: 400,
    medium: 500,
    bold: 700,
    black: 900,
  }

  const showIcon = (icon.primary || icon.customLogo) && icon.position !== 'hidden'

  return (
    <div className="absolute inset-0 flex" style={{ padding: `48px ${typography.contentPadding}px` }}>
      {/* 左侧内容区 */}
      <div className="flex-1 flex flex-col justify-center pr-8">
        {/* 图标在标题上方 */}
        {showIcon && icon.position === 'above' && (
          <div className="mb-6">
            <LogoOrIconDisplay icon={icon} />
          </div>
        )}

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

        {/* 标题区域 */}
        <div
          className="flex items-center gap-4 mb-4"
          style={{ flexDirection: icon.position === 'inline-right' ? 'row-reverse' : 'row' }}
        >
          {/* 图标在标题左侧或右侧 */}
          {showIcon && (icon.position === 'inline-left' || icon.position === 'inline-right') && (
            <div className="shrink-0">
              <LogoOrIconDisplay icon={icon} />
            </div>
          )}
          <h1
            className="leading-tight"
            style={{
              fontSize: typography.titleSize === 'auto' ? '48px' : `${typography.titleSize}px`,
              fontWeight: titleSizeMap[typography.titleWeight],
              color: typography.titleColor,
              textAlign: typography.textAlign,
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

        {/* 图标在内容下方 */}
        {showIcon && icon.position === 'below' && (
          <div className="mt-6">
            <LogoOrIconDisplay icon={icon} />
          </div>
        )}
      </div>

      {/* 右侧代码区 */}
      <div className="flex-1 flex items-center justify-center">
        <CodeWindow
          code={code.content}
          language={code.language}
          theme={code.theme}
          windowStyle={code.windowStyle}
          windowTitle={code.windowTitle}
          showLineNumbers={code.showLineNumbers}
          startLine={code.startLine}
          highlightLines={code.highlightLines}
        />
      </div>
    </div>
  )
}
