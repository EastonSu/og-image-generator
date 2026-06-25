'use client'

import { useState, useCallback } from 'react'
import { toPng, toJpeg, toBlob } from 'html-to-image'
import { useEditorStore } from '@/store/editor'
import { toast } from '@/store/toast'

export interface ExportConfig {
  format: 'png' | 'jpeg' | 'webp'
  quality: number
  scale: 1 | 2 | 3
}

const DEFAULT_CONFIG: ExportConfig = {
  format: 'png',
  quality: 90,
  scale: 2,
}

// 等待字体加载完成
async function waitForFonts() {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready
  }
  // 额外等待确保字体完全应用
  await new Promise(resolve => setTimeout(resolve, 100))
}

export function useExport() {
  const [isExporting, setIsExporting] = useState(false)
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [exportConfig, setExportConfig] = useState<ExportConfig>(DEFAULT_CONFIG)
  const title = useEditorStore((state) => state.content.title)

  // 生成文件名
  const generateFilename = useCallback((format: string) => {
    const sanitized = title
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50)
    return `${sanitized || 'og-image'}.${format}`
  }, [title])

  // 导出为指定格式
  const exportImage = useCallback(async (config: ExportConfig = exportConfig) => {
    const canvas = document.getElementById('og-canvas')
    if (!canvas || isExporting) return

    setIsExporting(true)
    setExportStatus('idle')

    try {
      // 等待字体加载
      await waitForFonts()

      // 获取画布的原始尺寸
      const canvasWidth = canvas.offsetWidth
      const canvasHeight = canvas.offsetHeight

      const baseOptions = {
        pixelRatio: config.scale,
        cacheBust: true,
        width: canvasWidth,
        height: canvasHeight,
        // 跳过字体处理以避免跨域问题
        skipFonts: true,
        // 过滤掉可能导致问题的元素
        filter: (node: HTMLElement) => {
          // 跳过 script 和 noscript 标签
          if (node.tagName === 'SCRIPT' || node.tagName === 'NOSCRIPT') {
            return false
          }
          return true
        },
      }

      let dataUrl: string

      switch (config.format) {
        case 'jpeg':
          dataUrl = await toJpeg(canvas, {
            ...baseOptions,
            quality: config.quality / 100,
            backgroundColor: '#000000',
          })
          break

        case 'webp':
          // html-to-image 不直接支持 webp，先转 canvas 再转 webp
          const blob = await toBlob(canvas, baseOptions)
          if (!blob) throw new Error('Failed to create blob')

          // 创建 canvas 转换为 webp
          const img = new Image()
          const blobUrl = URL.createObjectURL(blob)

          dataUrl = await new Promise<string>((resolve, reject) => {
            img.onload = () => {
              const cvs = document.createElement('canvas')
              cvs.width = img.width
              cvs.height = img.height
              const ctx = cvs.getContext('2d')
              if (!ctx) {
                reject(new Error('Failed to get canvas context'))
                return
              }
              ctx.drawImage(img, 0, 0)
              resolve(cvs.toDataURL('image/webp', config.quality / 100))
              URL.revokeObjectURL(blobUrl)
            }
            img.onerror = () => {
              URL.revokeObjectURL(blobUrl)
              reject(new Error('Failed to load image'))
            }
            img.src = blobUrl
          })
          break

        case 'png':
        default:
          dataUrl = await toPng(canvas, baseOptions)
          break
      }

      // 触发下载
      const link = document.createElement('a')
      link.download = generateFilename(config.format)
      link.href = dataUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      setExportStatus('success')
      toast.success(`Image exported as ${config.format.toUpperCase()}`)
    } catch (error) {
      console.error('Export failed:', error)
      setExportStatus('error')
      toast.error('Export failed. Please try again.')
    } finally {
      setIsExporting(false)
      setTimeout(() => setExportStatus('idle'), 3000)
    }
  }, [isExporting, exportConfig, generateFilename])

  // 复制到剪贴板
  const copyToClipboard = useCallback(async () => {
    const canvas = document.getElementById('og-canvas')
    if (!canvas || isExporting) return

    setIsExporting(true)

    try {
      // 等待字体加载
      await waitForFonts()

      const canvasWidth = canvas.offsetWidth
      const canvasHeight = canvas.offsetHeight

      const blob = await toBlob(canvas, {
        pixelRatio: exportConfig.scale,
        width: canvasWidth,
        height: canvasHeight,
        skipFonts: true,
      })
      if (!blob) throw new Error('Failed to create blob')

      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ])

      setExportStatus('success')
      toast.success('Copied to clipboard')
    } catch (error) {
      console.error('Copy failed:', error)
      setExportStatus('error')
      toast.error('Failed to copy. Please try again.')
    } finally {
      setIsExporting(false)
      setTimeout(() => setExportStatus('idle'), 3000)
    }
  }, [isExporting, exportConfig.scale])

  // 批量导出所有尺寸
  const exportAllSizes = useCallback(async () => {
    const sizes = [
      { name: 'og', width: 1200, height: 630 },
      { name: 'twitter', width: 1200, height: 675 },
      { name: 'linkedin', width: 1200, height: 627 },
      { name: 'square', width: 1200, height: 1200 },
    ]

    // TODO: 实现批量导出逻辑
    console.log('Batch export:', sizes)
  }, [])

  return {
    isExporting,
    exportStatus,
    exportConfig,
    setExportConfig,
    exportImage,
    copyToClipboard,
    exportAllSizes,
  }
}
