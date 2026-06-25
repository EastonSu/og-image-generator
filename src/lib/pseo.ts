import type { TechStackPage, TechIndexItem } from '@/types/pseo'
import indexData from '../../data/pseo/_index.json'

// 从索引获取所有技术列表
export function getAllTechs(): TechIndexItem[] {
  return indexData.techs as TechIndexItem[]
}

// 获取所有已发布的技术
export function getPublishedTechs(): TechIndexItem[] {
  return getAllTechs().filter(tech => tech.status === 'published')
}

// 获取所有技术 slug (用于 generateStaticParams)
export function getAllTechSlugs(): string[] {
  return getPublishedTechs().map(tech => tech.slug)
}

// 根据分类获取技术
export function getTechsByCategory(category: string): TechIndexItem[] {
  return getPublishedTechs().filter(tech => tech.category === category)
}

// 动态导入技术详情数据
export async function getTechData(slug: string): Promise<TechStackPage | null> {
  try {
    // 先从索引获取分类信息
    const techIndex = getAllTechs().find(t => t.slug === slug)
    if (!techIndex) return null

    // 动态导入对应的 JSON 文件
    const data = await import(`../../data/pseo/${techIndex.category}/${slug}.json`)
    return data.default as TechStackPage
  } catch (error) {
    console.error(`Failed to load tech data for ${slug}:`, error)
    return null
  }
}

// 批量获取多个技术数据
export async function getMultipleTechData(slugs: string[]): Promise<TechStackPage[]> {
  const results = await Promise.all(slugs.map(slug => getTechData(slug)))
  return results.filter((data): data is TechStackPage => data !== null)
}

// 获取相关技术数据
export async function getRelatedTechs(currentSlug: string, relatedSlugs: string[]): Promise<TechStackPage[]> {
  const filteredSlugs = relatedSlugs.filter(slug => slug !== currentSlug)
  return getMultipleTechData(filteredSlugs.slice(0, 4))
}
