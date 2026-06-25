// pSEO 数据类型定义

// 技术分类
export type TechCategory =
  | 'frontend'
  | 'backend'
  | 'language'
  | 'database'
  | 'devops'
  | 'cloud'
  | 'mobile'
  | 'ai-ml'
  | 'tool'

// 使用场景
export interface UseCase {
  title: string
  description: string
  icon: string // Lucide icon name
}

// 特性
export interface Feature {
  title: string
  description: string
}

// 代码示例
export interface CodeExample {
  language: string
  filename: string
  code: string
  description: string
}

// FAQ
export interface FAQ {
  question: string
  answer: string
}

// 技术栈页面数据
export interface TechStackPage {
  // 基础标识
  id: string
  slug: string

  // SEO 元数据
  seo: {
    title: string
    description: string
    keywords: string[]
  }

  // 技术栈信息
  tech: {
    name: string
    fullName: string
    category: TechCategory
    icon: string
    color: string
    website: string
    github?: string
  }

  // 页面内容
  content: {
    headline: string
    subheadline: string
    introduction: string
    useCases: UseCase[]
    features: Feature[]
    codeExample: CodeExample
    faqs: FAQ[]
    relatedTechs: string[]
  }

  // 编辑器预设
  preset: {
    template: 'code-snippet' | 'minimalist' | 'split' | 'banner' | 'quote'
    theme: string
    sampleTitle: string
    sampleSubtitle: string
    sampleCode?: string
  }

  // 元信息
  meta: {
    priority: 1 | 2 | 3 | 4 | 5
    searchVolume?: number
    status: 'draft' | 'review' | 'published'
    createdAt: string
    updatedAt: string
  }
}

// 分类配置
export interface CategoryConfig {
  id: TechCategory
  name: string
  description: string
  slug: string
}

// 索引项
export interface TechIndexItem {
  id: string
  slug: string
  name: string
  category: TechCategory
  status: 'draft' | 'review' | 'published'
  priority: number
}
