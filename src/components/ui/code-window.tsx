'use client'

import { useMemo } from 'react'
import type { CodeTheme, WindowStyle } from '@/types'
import { useShikiHighlighter } from '@/hooks/use-shiki'
import { parseHighlightLines } from '@/lib/style-utils'

interface CodeWindowProps {
  code: string
  language: string
  theme: CodeTheme
  windowStyle: WindowStyle
  windowTitle: string
  showLineNumbers: boolean
  startLine: number
  highlightLines: string
}

const themeColors: Record<CodeTheme, { bg: string; text: string; lineNum: string }> = {
  'one-dark': { bg: '#282c34', text: '#abb2bf', lineNum: '#636d83' },
  'github-dark': { bg: '#0d1117', text: '#c9d1d9', lineNum: '#6e7681' },
  'dracula': { bg: '#282a36', text: '#f8f8f2', lineNum: '#6272a4' },
  'nord': { bg: '#2e3440', text: '#d8dee9', lineNum: '#4c566a' },
  'vitesse-dark': { bg: '#121212', text: '#dbd7ca', lineNum: '#444444' },
  'github-light': { bg: '#ffffff', text: '#24292f', lineNum: '#8c959f' },
}

// 从 Shiki HTML 输出中提取单行代码
function getHighlightedLine(html: string, lineIndex: number): string {
  if (!html) return ''

  // Shiki 输出格式: <pre...><code...>行内容</code></pre>
  // 每行由 \n 分隔，或者每行是一个 <span class="line">...</span>
  const codeMatch = html.match(/<code[^>]*>([\s\S]*?)<\/code>/)
  if (!codeMatch) return ''

  const codeContent = codeMatch[1]

  // 检查是否使用 line span 格式
  const lineSpans = codeContent.match(/<span class="line"[^>]*>[\s\S]*?<\/span>/g)
  if (lineSpans && lineSpans[lineIndex]) {
    // 移除外层 span.line 标签，保留内部内容
    return lineSpans[lineIndex].replace(/<span class="line"[^>]*>([\s\S]*?)<\/span>/, '$1')
  }

  // 否则按换行符分割
  const lines = codeContent.split('\n')
  return lines[lineIndex] || ''
}

// HTML 转义
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export function CodeWindow({
  code,
  language,
  theme,
  windowStyle,
  windowTitle,
  showLineNumbers,
  startLine,
  highlightLines,
}: CodeWindowProps) {
  const colors = themeColors[theme]
  const lines = code.split('\n')
  const highlightedLineNumbers = useMemo(
    () => parseHighlightLines(highlightLines),
    [highlightLines]
  )

  // 使用 Shiki 高亮
  const { html: highlightedHtml, isLoading } = useShikiHighlighter(code, language, theme)

  // 处理高亮后的 HTML，移除背景色
  const processedHtml = useMemo(() => {
    if (!highlightedHtml) return ''
    // 移除 shiki 生成的背景色，使用我们自己的
    return highlightedHtml
      .replace(/background-color:[^;]+;/g, '')
      .replace(/style="[^"]*background[^"]*"/g, '')
  }, [highlightedHtml])

  return (
    <div
      className="rounded-lg overflow-hidden shadow-2xl w-full max-w-lg"
      style={{ backgroundColor: colors.bg }}
    >
      {/* 窗口标题栏 */}
      {windowStyle !== 'none' && (
        <div
          className="flex items-center px-4 py-3"
          style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}
        >
          {windowStyle === 'macos' && (
            <div className="flex gap-2 mr-4">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
          )}
          {windowStyle === 'windows' && (
            <div className="flex gap-2 ml-auto">
              <div className="w-3 h-3 border border-current opacity-50" />
              <div className="w-3 h-3 border border-current opacity-50" />
              <div className="w-3 h-3 text-xs flex items-center justify-center opacity-50">×</div>
            </div>
          )}
          {windowTitle && (
            <span
              className="text-sm flex-1 text-center"
              style={{ color: colors.lineNum }}
            >
              {windowTitle}
            </span>
          )}
          {windowStyle === 'macos' && <div className="w-14" />}
        </div>
      )}

      {/* 代码内容 */}
      <div className="p-4 overflow-auto font-mono text-sm leading-relaxed">
        {isLoading ? (
          // 加载中显示普通文本
          <pre style={{ margin: 0 }}>
            {lines.map((line, index) => {
              const lineNumber = startLine + index
              const isHighlighted = highlightedLineNumbers.includes(lineNumber)

              return (
                <div
                  key={index}
                  className="flex"
                  style={{
                    backgroundColor: isHighlighted ? 'rgba(255,255,255,0.1)' : 'transparent',
                    margin: isHighlighted ? '0 -1rem' : 0,
                    padding: isHighlighted ? '0 1rem' : 0,
                  }}
                >
                  {showLineNumbers && (
                    <span
                      className="select-none mr-4 text-right"
                      style={{ color: colors.lineNum, minWidth: '2rem' }}
                    >
                      {lineNumber}
                    </span>
                  )}
                  <span style={{ color: colors.text }}>{line || ' '}</span>
                </div>
              )
            })}
          </pre>
        ) : (
          // Shiki 高亮代码
          <div>
            {lines.map((line, index) => {
              const lineNumber = startLine + index
              const isHighlighted = highlightedLineNumbers.includes(lineNumber)
              return (
                <div
                  key={index}
                  className="flex"
                  style={{
                    backgroundColor: isHighlighted ? 'rgba(255,255,255,0.1)' : 'transparent',
                    marginLeft: isHighlighted ? '-1rem' : 0,
                    marginRight: isHighlighted ? '-1rem' : 0,
                    paddingLeft: isHighlighted ? '1rem' : 0,
                    paddingRight: isHighlighted ? '1rem' : 0,
                    borderLeft: isHighlighted ? '2px solid rgba(204, 120, 92, 0.8)' : '2px solid transparent',
                  }}
                >
                  {/* 行号 */}
                  {showLineNumbers && (
                    <span
                      className="select-none mr-4 text-right shrink-0"
                      style={{ color: colors.lineNum, minWidth: '2rem' }}
                    >
                      {lineNumber}
                    </span>
                  )}
                  {/* 代码行 */}
                  <span
                    className="flex-1"
                    style={{ color: colors.text }}
                    dangerouslySetInnerHTML={{
                      __html: getHighlightedLine(processedHtml, index) || escapeHtml(line) || ' '
                    }}
                  />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
