'use client'

import { useRef, useMemo } from 'react'
import { useEditorStore } from '@/store/editor'
import { CodeSnippetTemplate } from '../templates/code-snippet'
import { MinimalistTemplate } from '../templates/minimalist'
import { SplitTemplate } from '../templates/split'
import { BannerTemplate } from '../templates/banner'
import { QuoteTemplate } from '../templates/quote'
import { HeroTemplate } from '../templates/hero'
import { GradientCardTemplate } from '../templates/gradient-card'
import { TerminalTemplate } from '../templates/terminal'
import { generateGradientCSS, generatePatternCSS } from '@/lib/style-utils'

export function Canvas() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const {
    template,
    canvas,
    content,
    icon,
    code,
    theme,
    typography,
    decoration,
    watermark,
  } = useEditorStore()

  // 计算画布缩放比例
  const scale = useMemo(() => {
    const maxWidth = 800
    const maxHeight = 600
    const scaleX = maxWidth / canvas.width
    const scaleY = maxHeight / canvas.height
    return Math.min(scaleX, scaleY, 1)
  }, [canvas.width, canvas.height])

  // 生成背景样式
  const backgroundStyle = useMemo(() => {
    // 如果是图片背景
    if (theme.backgroundType === 'image' && theme.backgroundImage) {
      const fitStyle: Record<string, React.CSSProperties> = {
        cover: { backgroundSize: 'cover', backgroundPosition: 'center' },
        contain: { backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' },
        fill: { backgroundSize: '100% 100%' },
        none: { backgroundSize: 'auto' },
      }
      return {
        backgroundImage: `url(${theme.backgroundImage})`,
        ...fitStyle[theme.backgroundFit || 'cover'],
      }
    }

    // 渐变背景
    const gradient = generateGradientCSS(theme.colors, theme.gradientDirection)
    const pattern = generatePatternCSS(theme.pattern, theme.patternOpacity)

    if (pattern !== 'none') {
      // Pattern 需要配合 backgroundSize
      const patternSize = theme.pattern === 'dots' ? '16px 16px' :
                          theme.pattern === 'grid' ? '20px 20px' :
                          theme.pattern === 'lines' ? '10px 10px' : '100px 20px'
      return {
        backgroundImage: `${pattern}, ${gradient}`,
        backgroundSize: `${patternSize}, 100% 100%`,
      }
    }

    return {
      background: gradient,
    }
  }, [theme])

  // 选择模板组件
  const TemplateComponent = useMemo(() => {
    switch (template) {
      case 'minimalist':
        return MinimalistTemplate
      case 'split':
        return SplitTemplate
      case 'banner':
        return BannerTemplate
      case 'quote':
        return QuoteTemplate
      case 'hero':
        return HeroTemplate
      case 'gradient-card':
        return GradientCardTemplate
      case 'terminal':
        return TerminalTemplate
      case 'code-snippet':
      default:
        return CodeSnippetTemplate
    }
  }, [template])

  return (
    <div className="relative">
      {/* 画布容器 */}
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <div
          ref={canvasRef}
          id="og-canvas"
          className="relative overflow-hidden"
          style={{
            width: canvas.width,
            height: canvas.height,
            borderRadius: decoration.cornerRadius,
            fontFamily: typography.fontFamily === 'inter' ? 'Inter, sans-serif'
              : typography.fontFamily === 'jetbrains-mono' ? 'JetBrains Mono, monospace'
              : typography.fontFamily === 'space-grotesk' ? 'Space Grotesk, sans-serif'
              : typography.fontFamily === 'outfit' ? 'Outfit, sans-serif'
              : 'Inter, sans-serif',
            ...backgroundStyle,
          }}
        >
          {/* 图片背景透明度遮罩层 */}
          {theme.backgroundType === 'image' && theme.backgroundImage && theme.backgroundOpacity < 100 && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundColor: '#000',
                opacity: 1 - theme.backgroundOpacity / 100,
              }}
            />
          )}

          {/* 噪点层 - 使用 CSS filter 实现 */}
          {theme.noise > 0 && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(`<svg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`,
                opacity: theme.noise / 100,
                mixBlendMode: 'overlay',
              }}
            />
          )}

          {/* 模板内容 */}
          <TemplateComponent
            content={content}
            icon={icon}
            code={code}
            typography={typography}
          />

          {/* 水印 */}
          {watermark.show && (
            <div
              className={`absolute text-xs opacity-50 ${
                watermark.position === 'bottom-left'
                  ? 'bottom-4 left-6'
                  : watermark.position === 'bottom-center'
                  ? 'bottom-4 left-1/2 -translate-x-1/2'
                  : 'bottom-4 right-6'
              }`}
              style={{ color: typography.subtitleColor }}
            >
              {watermark.text}
            </div>
          )}

          {/* 边框 */}
          {decoration.border && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                border: `${decoration.borderWidth}px solid ${decoration.borderColor}`,
                borderRadius: decoration.cornerRadius,
              }}
            />
          )}

          {/* Glow 效果 */}
          {decoration.glow && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: decoration.cornerRadius,
                boxShadow: `0 0 60px 20px ${decoration.glowColor}40, 0 0 100px 40px ${decoration.glowColor}20`,
              }}
            />
          )}

          {/* 内部阴影效果 - 创建深度感 */}
          {decoration.shadow !== 'none' && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: decoration.cornerRadius,
                boxShadow: decoration.shadow === 'light'
                  ? 'inset 0 2px 4px rgba(0,0,0,0.1), inset 0 -1px 2px rgba(255,255,255,0.05)'
                  : decoration.shadow === 'medium'
                  ? 'inset 0 4px 8px rgba(0,0,0,0.15), inset 0 -2px 4px rgba(255,255,255,0.05)'
                  : 'inset 0 8px 16px rgba(0,0,0,0.2), inset 0 -4px 8px rgba(255,255,255,0.05)',
              }}
            />
          )}

          {/* 安全区域指示 */}
          {canvas.showSafeZone && (
            <div
              className="absolute pointer-events-none border-2 border-dashed border-yellow-500/50"
              style={{
                top: '5%',
                left: '5%',
                right: '5%',
                bottom: '5%',
              }}
            />
          )}
        </div>
      </div>

      {/* 尺寸指示 */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-[var(--color-text-muted)]">
        {canvas.width} × {canvas.height}
      </div>
    </div>
  )
}
