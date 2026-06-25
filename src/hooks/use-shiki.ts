'use client'

import { useState, useEffect } from 'react'
import { createHighlighter, type Highlighter, type BundledLanguage, type BundledTheme } from 'shiki'

// Shiki 主题映射
const SHIKI_THEMES: Record<string, BundledTheme> = {
  'one-dark': 'one-dark-pro',
  'github-dark': 'github-dark',
  'dracula': 'dracula',
  'nord': 'nord',
  'vitesse-dark': 'vitesse-dark',
  'github-light': 'github-light',
}

// 语言映射
const LANGUAGE_MAP: Record<string, BundledLanguage> = {
  javascript: 'javascript',
  typescript: 'typescript',
  python: 'python',
  go: 'go',
  rust: 'rust',
  java: 'java',
  csharp: 'csharp',
  cpp: 'cpp',
  php: 'php',
  ruby: 'ruby',
  swift: 'swift',
  kotlin: 'kotlin',
  html: 'html',
  css: 'css',
  sql: 'sql',
  bash: 'bash',
  json: 'json',
  yaml: 'yaml',
  markdown: 'markdown',
}

let highlighterPromise: Promise<Highlighter> | null = null

async function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: Object.values(SHIKI_THEMES),
      langs: Object.values(LANGUAGE_MAP),
    })
  }
  return highlighterPromise
}

export function useShikiHighlighter(
  code: string,
  language: string,
  theme: string
) {
  const [html, setHtml] = useState<string>('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function highlight() {
      try {
        setIsLoading(true)
        const highlighter = await getHighlighter()

        const shikiTheme = SHIKI_THEMES[theme] || 'github-dark'
        const shikiLang = LANGUAGE_MAP[language] || 'text'

        const result = highlighter.codeToHtml(code, {
          lang: shikiLang,
          theme: shikiTheme,
        })

        if (!cancelled) {
          setHtml(result)
          setIsLoading(false)
        }
      } catch (error) {
        console.error('Shiki highlighting error:', error)
        if (!cancelled) {
          // 降级为纯文本
          setHtml(`<pre><code>${escapeHtml(code)}</code></pre>`)
          setIsLoading(false)
        }
      }
    }

    highlight()

    return () => {
      cancelled = true
    }
  }, [code, language, theme])

  return { html, isLoading }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
