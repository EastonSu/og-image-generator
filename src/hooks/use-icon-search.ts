'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useDebounce } from 'use-debounce'
import type { IconItem } from '@/types'

// Simple Icons 数据接口
interface SimpleIcon {
  title: string
  slug?: string
  hex: string
}

// 缓存图标数据
let cachedIcons: SimpleIcon[] | null = null
let fetchPromise: Promise<SimpleIcon[]> | null = null

// 生成 slug (从 title 转换)
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/\+/g, 'plus')
    .replace(/\./g, 'dot')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]/g, '')
}

// 获取所有 Simple Icons 数据
async function fetchSimpleIcons(): Promise<SimpleIcon[]> {
  if (cachedIcons) return cachedIcons

  if (fetchPromise) return fetchPromise

  fetchPromise = fetch(
    'https://cdn.jsdelivr.net/npm/simple-icons@latest/_data/simple-icons.json'
  )
    .then((res) => res.json())
    .then((data: SimpleIcon[]) => {
      // 数据是数组格式，添加 slug
      cachedIcons = data.map(icon => ({
        ...icon,
        slug: icon.slug || generateSlug(icon.title)
      }))
      return cachedIcons!
    })
    .catch((error) => {
      console.error('Failed to fetch Simple Icons:', error)
      fetchPromise = null
      return []
    })

  return fetchPromise
}

// 转换为 IconItem 格式
function toIconItem(icon: SimpleIcon): IconItem {
  const slug = icon.slug || generateSlug(icon.title)
  return {
    id: slug,
    name: icon.title,
    slug: slug,
    color: `#${icon.hex}`,
  }
}

export function useIconSearch(query: string) {
  const [allIcons, setAllIcons] = useState<SimpleIcon[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 防抖搜索词 (300ms)
  const [debouncedQuery] = useDebounce(query, 300)

  // 加载图标数据
  useEffect(() => {
    // 只在有搜索词时加载完整数据
    if (!debouncedQuery.trim()) {
      return
    }

    // 如果已经有缓存数据，使用缓存
    if (cachedIcons) {
      setAllIcons(cachedIcons)
      return
    }

    setIsLoading(true)
    setError(null)

    fetchSimpleIcons()
      .then((icons) => {
        setAllIcons(icons)
      })
      .catch((err) => {
        setError('Failed to load icons')
        console.error(err)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [debouncedQuery])

  // 搜索过滤 - 使用防抖后的查询
  const searchResults = useMemo(() => {
    const trimmedQuery = debouncedQuery.trim().toLowerCase()
    if (!trimmedQuery) return []

    return allIcons
      .filter((icon) => {
        // 匹配名称或 slug
        const nameMatch = icon.title.toLowerCase().includes(trimmedQuery)
        const slug = icon.slug || generateSlug(icon.title)
        const slugMatch = slug.toLowerCase().includes(trimmedQuery)
        return nameMatch || slugMatch
      })
      .slice(0, 50) // 限制返回数量
      .map(toIconItem)
  }, [allIcons, debouncedQuery])

  // 预加载图标数据
  const preload = useCallback(() => {
    if (!cachedIcons && !fetchPromise) {
      fetchSimpleIcons()
    }
  }, [])

  return {
    results: searchResults,
    isLoading,
    error,
    preload,
    totalCount: allIcons.length,
  }
}

// 获取 Simple Icons SVG URL
export function getSimpleIconUrl(slug: string, color?: string): string {
  // 移除颜色的 # 前缀
  const hexColor = color?.replace('#', '') || ''
  if (hexColor) {
    return `https://cdn.simpleicons.org/${slug}/${hexColor}`
  }
  return `https://cdn.simpleicons.org/${slug}`
}

// 获取白色版本的图标 URL
export function getSimpleIconWhiteUrl(slug: string): string {
  return `https://cdn.simpleicons.org/${slug}/white`
}
