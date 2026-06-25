'use client'

import { useCallback, useRef, KeyboardEvent, ChangeEvent } from 'react'

interface CodeEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  className?: string
}

// 括号配对
const BRACKET_PAIRS: Record<string, string> = {
  '(': ')',
  '[': ']',
  '{': '}',
  "'": "'",
  '"': '"',
  '`': '`',
}

const CLOSING_BRACKETS = new Set(Object.values(BRACKET_PAIRS))

export function CodeEditor({
  value,
  onChange,
  placeholder = 'Enter your code here...',
  rows = 6,
  className = '',
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // 处理键盘事件
  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      const textarea = textareaRef.current
      if (!textarea) return

      const { selectionStart, selectionEnd } = textarea
      const beforeCursor = value.substring(0, selectionStart)
      const afterCursor = value.substring(selectionEnd)
      const selectedText = value.substring(selectionStart, selectionEnd)

      // Tab 键插入空格
      if (e.key === 'Tab') {
        e.preventDefault()

        if (e.shiftKey) {
          // Shift+Tab: 减少缩进
          const lineStart = beforeCursor.lastIndexOf('\n') + 1
          const lineContent = value.substring(lineStart, selectionStart)
          const spacesToRemove = lineContent.match(/^ {1,2}/)?.[0].length || 0

          if (spacesToRemove > 0) {
            const newValue =
              value.substring(0, lineStart) +
              value.substring(lineStart + spacesToRemove)
            onChange(newValue)

            // 更新光标位置
            requestAnimationFrame(() => {
              textarea.selectionStart = selectionStart - spacesToRemove
              textarea.selectionEnd = selectionStart - spacesToRemove
            })
          }
        } else {
          // Tab: 增加缩进 (2 空格)
          const newValue = beforeCursor + '  ' + afterCursor
          onChange(newValue)

          // 更新光标位置
          requestAnimationFrame(() => {
            textarea.selectionStart = selectionStart + 2
            textarea.selectionEnd = selectionStart + 2
          })
        }
        return
      }

      // 括号自动配对
      if (BRACKET_PAIRS[e.key]) {
        e.preventDefault()
        const openBracket = e.key
        const closeBracket = BRACKET_PAIRS[e.key]

        // 如果有选中文本，用括号包裹
        if (selectedText) {
          const newValue = beforeCursor + openBracket + selectedText + closeBracket + afterCursor
          onChange(newValue)

          requestAnimationFrame(() => {
            textarea.selectionStart = selectionStart + 1
            textarea.selectionEnd = selectionEnd + 1
          })
        } else {
          // 没有选中文本，插入配对括号
          const newValue = beforeCursor + openBracket + closeBracket + afterCursor
          onChange(newValue)

          requestAnimationFrame(() => {
            textarea.selectionStart = selectionStart + 1
            textarea.selectionEnd = selectionStart + 1
          })
        }
        return
      }

      // 跳过右括号
      if (CLOSING_BRACKETS.has(e.key) && afterCursor.startsWith(e.key)) {
        e.preventDefault()
        requestAnimationFrame(() => {
          textarea.selectionStart = selectionStart + 1
          textarea.selectionEnd = selectionStart + 1
        })
        return
      }

      // Backspace 删除配对括号
      if (e.key === 'Backspace' && selectionStart === selectionEnd) {
        const charBefore = beforeCursor.slice(-1)
        const charAfter = afterCursor.charAt(0)

        if (BRACKET_PAIRS[charBefore] === charAfter) {
          e.preventDefault()
          const newValue = beforeCursor.slice(0, -1) + afterCursor.slice(1)
          onChange(newValue)

          requestAnimationFrame(() => {
            textarea.selectionStart = selectionStart - 1
            textarea.selectionEnd = selectionStart - 1
          })
          return
        }
      }

      // Enter 自动缩进
      if (e.key === 'Enter') {
        const lineStart = beforeCursor.lastIndexOf('\n') + 1
        const currentLine = beforeCursor.substring(lineStart)
        const indent = currentLine.match(/^(\s*)/)?.[1] || ''
        const charBefore = beforeCursor.slice(-1)
        const charAfter = afterCursor.charAt(0)

        // 如果在括号内，增加缩进
        if (charBefore === '{' && charAfter === '}') {
          e.preventDefault()
          const newValue = beforeCursor + '\n' + indent + '  \n' + indent + afterCursor
          onChange(newValue)

          requestAnimationFrame(() => {
            const newPos = selectionStart + indent.length + 3
            textarea.selectionStart = newPos
            textarea.selectionEnd = newPos
          })
          return
        }

        // 普通换行保持缩进
        if (indent) {
          e.preventDefault()
          const newValue = beforeCursor + '\n' + indent + afterCursor
          onChange(newValue)

          requestAnimationFrame(() => {
            const newPos = selectionStart + indent.length + 1
            textarea.selectionStart = newPos
            textarea.selectionEnd = newPos
          })
          return
        }
      }
    },
    [value, onChange]
  )

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value)
    },
    [onChange]
  )

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      rows={rows}
      spellCheck={false}
      className={className}
      style={{
        width: '100%',
        padding: '14px',
        backgroundColor: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border)',
        borderRadius: '8px',
        fontSize: '13px',
        fontFamily: 'var(--font-mono)',
        color: 'var(--color-text-primary)',
        resize: 'vertical',
        outline: 'none',
        lineHeight: '1.6',
        tabSize: 2,
        minHeight: '120px',
      }}
    />
  )
}
