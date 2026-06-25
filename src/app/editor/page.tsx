import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Editor } from '@/components/editor'
import { EditorSEOContent } from '@/components/editor/seo-content'
import {
  getOrganizationSchema,
  getWebApplicationSchema,
  getHowToSchema,
  getHomeFAQSchema,
} from '@/lib/schema'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'OG Image Editor - Create Social Cards in Seconds',
  description: 'Free online OG image editor for developers. Create professional social sharing cards with 5 templates, 2600+ tech icons, syntax highlighting, and instant export. No signup required.',
  keywords: [
    'og image editor',
    'og image generator',
    'open graph image maker',
    'social card creator',
    'twitter card generator',
    'linkedin preview image',
    'code screenshot',
    'github social preview',
    'free og image editor',
    'social media preview generator',
  ],
  openGraph: {
    title: 'OG Image Editor - Create Social Cards in Seconds',
    description: 'Free online editor for creating beautiful social sharing cards. 5 templates, 2600+ tech icons, syntax highlighting. No design skills needed.',
    url: `${SITE_URL}/editor`,
    images: [
      {
        url: `${SITE_URL}/og/editor.png`,
        width: 1200,
        height: 630,
        alt: 'OG Image Generator editor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OG Image Editor',
    description: 'Create pro social cards in 30 seconds. 5 templates, 2600+ icons, syntax highlighting. Free, no signup.',
    images: [`${SITE_URL}/og/editor.png`],
  },
  alternates: {
    canonical: `${SITE_URL}/editor`,
  },
}

// 加载占位符
function EditorLoading() {
  return (
    <div className="flex h-screen items-center justify-center bg-[var(--color-bg-primary)]">
      <div className="text-[var(--color-text-secondary)]">Loading editor...</div>
    </div>
  )
}

export default function EditorPage() {
  // 合并所有 Schema
  const schemas = [
    getOrganizationSchema(),
    getWebApplicationSchema(),
    getHowToSchema(),
    getHomeFAQSchema(),
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemas),
        }}
      />
      <main className="min-h-screen bg-[var(--color-bg-primary)]">
        {/* 编辑器区域 - 放在最上方 */}
        <div id="editor" className="min-h-screen">
          <Suspense fallback={<EditorLoading />}>
            <Editor />
          </Suspense>
        </div>

        {/* SEO 内容区域 - 滚动后可见 */}
        <EditorSEOContent />
      </main>
    </>
  )
}

