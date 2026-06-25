import type { Metadata } from 'next'
import { HomeContent } from '@/components/home'
import {
  getOrganizationSchema,
  getWebApplicationSchema,
  getHowToSchema,
  getHomeFAQSchema,
} from '@/lib/schema'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'OG Image Generator - Free Open Graph Image Maker for Developers',
  description: 'Create professional Open Graph images and social preview cards for blog posts, product pages, docs, launches, and developer content. Browser-only, no signup, no analytics.',
  keywords: [
    'og image generator',
    'open graph image maker',
    'social card creator',
    'developer tools',
    'twitter card generator',
    'linkedin preview image',
    'code screenshot',
    'github social preview',
    'free og image',
    'social media preview generator',
  ],
  openGraph: {
    title: 'Easton Tools OG Image Generator',
    description: 'Create beautiful Open Graph images and social preview cards in your browser. No account, no uploads, no analytics.',
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/og/home.png`,
        width: 1200,
        height: 630,
        alt: 'Easton Tools OG Image Generator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OG Image Generator - Free Open Graph Image Maker',
    description: 'Create social preview images for blogs, products, docs, and launches. Free, browser-only, no signup.',
    images: [`${SITE_URL}/og/home.png`],
  },
}

export default function Home() {
  // 合并所有首页 Schema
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
        {/* SEO 落地页内容 */}
        <HomeContent />
      </main>
    </>
  )
}
