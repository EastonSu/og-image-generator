'use client'

import { useRef, useCallback } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { fileToDataUrl, compressImage, generateImageId, saveImage } from '@/lib/image-storage'
import { toast } from '@/store/toast'
import type { UploadedImage } from '@/types'

const MAX_UPLOAD_SIZE = 5 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp'])

interface ImageUploadProps {
  type: 'background' | 'logo'
  onUpload: (dataUrl: string) => void
  onSaveToLibrary?: (image: UploadedImage) => void
  maxWidth?: number
  quality?: number
  accept?: string
  label?: string
}

export function ImageUpload({
  type,
  onUpload,
  onSaveToLibrary,
  maxWidth = 1920,
  quality = 0.85,
  accept = 'image/png,image/jpeg,image/webp',
  label = 'Upload Image',
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClick = useCallback(() => {
    inputRef.current?.click()
  }, [])

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return

      if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
        toast.error('Please upload a PNG, JPEG, or WebP image.')
        if (inputRef.current) {
          inputRef.current.value = ''
        }
        return
      }

      if (file.size > MAX_UPLOAD_SIZE) {
        toast.error('Image must be 5MB or smaller.')
        if (inputRef.current) {
          inputRef.current.value = ''
        }
        return
      }

      try {
        // 读取文件
        let dataUrl = await fileToDataUrl(file)

        // 压缩图片（背景图需要压缩，logo 保持原尺寸）
        if (type === 'background') {
          dataUrl = await compressImage(dataUrl, maxWidth, quality)
        }

        // 立即应用到编辑器
        onUpload(dataUrl)

        // 同时保存到本地库
        if (onSaveToLibrary) {
          const image: UploadedImage = {
            id: generateImageId(),
            name: file.name,
            dataUrl,
            createdAt: Date.now(),
            type,
          }
          await saveImage(image)
          onSaveToLibrary(image)
        }
      } catch (error) {
        console.error('Failed to upload image:', error)
        toast.error('Failed to upload image. Please try another file.')
      }

      // 清空 input 以便重复上传同一文件
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    },
    [type, maxWidth, quality, onUpload, onSaveToLibrary]
  )

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      <button
        onClick={handleClick}
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '12px',
          border: '1px dashed var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '12px',
          color: 'var(--color-text-muted)',
          backgroundColor: 'transparent',
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-primary)'
          e.currentTarget.style.color = 'var(--color-primary)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-border)'
          e.currentTarget.style.color = 'var(--color-text-muted)'
        }}
      >
        <Upload size={14} />
        {label}
      </button>
    </>
  )
}

// 图片卡片组件
interface ImageCardProps {
  src: string
  name?: string
  isSelected?: boolean
  onClick: () => void
  onDelete?: () => void
}

export function ImageCard({ src, name, isSelected, onClick, onDelete }: ImageCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
      style={{
        position: 'relative',
        aspectRatio: '16/9',
        borderRadius: '8px',
        overflow: 'hidden',
        transition: 'all 0.2s',
        outline: isSelected ? '2px solid var(--color-primary)' : 'none',
        outlineOffset: '2px',
        boxShadow: isSelected ? '0 10px 15px -3px rgba(0,0,0,0.1)' : 'none',
        transform: isSelected ? 'scale(1.02)' : 'scale(1)',
        cursor: 'pointer',
        backgroundColor: 'var(--color-bg-tertiary)',
      }}
      title={name}
    >
      <img
        src={src}
        alt={name || 'Background'}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          style={{
            position: 'absolute',
            top: '4px',
            right: '4px',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            backgroundColor: 'rgba(0,0,0,0.6)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            opacity: 0.8,
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.8'
          }}
        >
          <X size={12} color="white" />
        </button>
      )}
    </div>
  )
}

// 图片占位符
export function ImagePlaceholder({ text = 'No image' }: { text?: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '24px',
        borderRadius: '8px',
        backgroundColor: 'var(--color-bg-tertiary)',
        color: 'var(--color-text-muted)',
        fontSize: '12px',
      }}
    >
      <ImageIcon size={24} />
      <span>{text}</span>
    </div>
  )
}
