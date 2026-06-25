import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// 静态导出配置
export const dynamic = 'force-static'


// 所有技术页面的 slug
const TECH_SLUGS = [
  // Frontend
  'react', 'vue', 'nextjs', 'tailwindcss',
  // Languages
  'typescript', 'javascript', 'python', 'go', 'rust',
  // Backend
  'nodejs', 'graphql',
  // Database
  'postgresql', 'mongodb', 'redis',
  // DevOps
  'docker', 'kubernetes',
  // Cloud
  'aws', 'vercel',
  // Tools
  'github', 'vscode',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  // 主页
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/editor`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/explore`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]

  // 技术页面
  const techPages: MetadataRoute.Sitemap = TECH_SLUGS.map(slug => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...mainPages, ...techPages]
}

