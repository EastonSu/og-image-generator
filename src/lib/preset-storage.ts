'use client'

import { nanoid } from 'nanoid'

// 设计预设类型
export interface DesignPreset {
  id: string
  name: string
  createdAt: number
  config: Record<string, unknown>
}

const STORAGE_KEY = 'og-image-generator-presets'

/**
 * 获取所有预设
 */
export function getPresets(): DesignPreset[] {
  if (typeof window === 'undefined') return []

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []
    return JSON.parse(data)
  } catch (error) {
    console.error('Failed to load presets:', error)
    return []
  }
}

/**
 * 保存预设
 */
export function savePreset(preset: DesignPreset): void {
  if (typeof window === 'undefined') return

  try {
    const presets = getPresets()
    const existingIndex = presets.findIndex((p) => p.id === preset.id)

    if (existingIndex >= 0) {
      presets[existingIndex] = preset
    } else {
      presets.unshift(preset)
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets))
  } catch (error) {
    console.error('Failed to save preset:', error)
  }
}

/**
 * 删除预设
 */
export function deletePreset(id: string): void {
  if (typeof window === 'undefined') return

  try {
    const presets = getPresets().filter((p) => p.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets))
  } catch (error) {
    console.error('Failed to delete preset:', error)
  }
}

/**
 * 创建新预设
 */
export function createPreset(name: string, config: Record<string, unknown>): DesignPreset {
  return {
    id: nanoid(8),
    name,
    createdAt: Date.now(),
    config,
  }
}

/**
 * 导出预设为 JSON
 */
export function exportPresets(): string {
  const presets = getPresets()
  return JSON.stringify(presets, null, 2)
}

/**
 * 从 JSON 导入预设
 */
export function importPresets(json: string): { success: boolean; count: number; error?: string } {
  try {
    const imported = JSON.parse(json)

    if (!Array.isArray(imported)) {
      return { success: false, count: 0, error: 'Invalid format: expected an array' }
    }

    const presets = getPresets()
    let addedCount = 0

    for (const item of imported) {
      if (item.id && item.name && item.config) {
        // 检查是否已存在
        if (!presets.some((p) => p.id === item.id)) {
          presets.push({
            id: item.id,
            name: item.name,
            createdAt: item.createdAt || Date.now(),
            config: item.config,
          })
          addedCount++
        }
      }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets))
    return { success: true, count: addedCount }
  } catch (error) {
    return { success: false, count: 0, error: 'Failed to parse JSON' }
  }
}
