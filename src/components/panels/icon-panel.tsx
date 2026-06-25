'use client'

import { useState, useEffect, useCallback } from 'react'
import { Search, X, Loader2, Trash2, Upload } from 'lucide-react'
import { useEditorStore } from '@/store/editor'
import { POPULAR_ICONS } from '@/lib/constants'
import { useIconSearch } from '@/hooks/use-icon-search'
import { getImagesByType, deleteImage, saveImage, generateImageId, fileToDataUrl } from '@/lib/image-storage'
import { IconDisplay } from '../ui/icon-display'
import { Section, Divider } from '@/components/ui/section'
import { Slider } from '@/components/ui/slider'
import { GridSelector } from '@/components/ui/grid-selector'
import type { IconItem, UploadedImage } from '@/types'

// Preset colors for icon
const PRESET_COLORS = [
  '#ffffff', // White
  '#61DAFB', // React Blue
  '#3178C6', // TypeScript Blue
  '#F7DF1E', // JS Yellow
  '#22c55e', // Green
  '#ef4444', // Red
  '#e8a55a', // Purple
]

export function IconPanel() {
  const { icon, setPrimaryIcon, setIconPosition, setIconSize, setIconColor, setCustomLogo } = useEditorStore()

  const [search, setSearch] = useState('')
  const { results: searchResults, isLoading, preload } = useIconSearch(search)

  // 用户上传的 Logo 图片库
  const [uploadedLogos, setUploadedLogos] = useState<UploadedImage[]>([])

  // 加载用户上传的 Logo
  useEffect(() => {
    getImagesByType('logo').then(setUploadedLogos).catch(console.error)
  }, [])

  // 处理 Logo 文件上传
  const handleLogoUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const dataUrl = await fileToDataUrl(file)

      // 应用到编辑器
      setCustomLogo(dataUrl)
      setPrimaryIcon(null) // 使用自定义 Logo 时清除预设图标

      // 保存到本地库
      const image: UploadedImage = {
        id: generateImageId(),
        name: file.name,
        dataUrl,
        createdAt: Date.now(),
        type: 'logo',
      }
      await saveImage(image)
      setUploadedLogos((prev) => [image, ...prev])
    } catch (error) {
      console.error('Failed to upload logo:', error)
    }

    // 清空 input
    e.target.value = ''
  }, [setCustomLogo, setPrimaryIcon])

  // 删除 Logo
  const handleDeleteLogo = useCallback(async (id: string) => {
    const logoToDelete = uploadedLogos.find((img) => img.id === id)
    await deleteImage(id)
    setUploadedLogos((prev) => prev.filter((img) => img.id !== id))

    // 如果删除的是当前使用的 Logo，清空
    if (logoToDelete && icon.customLogo === logoToDelete.dataUrl) {
      setCustomLogo(null)
    }
  }, [uploadedLogos, icon.customLogo, setCustomLogo])

  const hasSearch = search.trim().length > 0
  const displayIcons = hasSearch ? searchResults : POPULAR_ICONS

  const handleSelectIcon = (iconItem: IconItem) => {
    setPrimaryIcon(iconItem)
    setCustomLogo(null) // 使用预设图标时清除自定义 Logo
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Custom Logo Upload Section */}
      <Section title="Custom Logo">
        {/* 当前使用的自定义 Logo */}
        {icon.customLogo && (
          <div
            style={{
              position: 'relative',
              padding: '16px',
              background: 'linear-gradient(135deg, var(--color-bg-tertiary), var(--color-bg-hover))',
              borderRadius: '12px',
              border: '1px solid var(--color-border)',
              marginBottom: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--color-bg-tertiary)',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={icon.customLogo}
                  alt="Custom Logo"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                  }}
                />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>Custom Logo</div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  Your uploaded logo
                </div>
              </div>
              <button
                onClick={() => setCustomLogo(null)}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-muted)',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
                title="Remove logo"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        )}

        {/* 上传按钮 */}
        <label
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
        >
          <Upload size={14} />
          Upload Logo
          <input
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            style={{ display: 'none' }}
          />
        </label>

        {/* 已上传的 Logo 库 */}
        {uploadedLogos.length > 0 && (
          <div style={{ marginTop: '12px' }}>
            <div
              style={{
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                marginBottom: '8px',
              }}
            >
              Your Logos
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {uploadedLogos.map((logo) => {
                const isSelected = icon.customLogo === logo.dataUrl
                return (
                  <div key={logo.id} style={{ position: 'relative' }}>
                    <button
                      onClick={() => {
                        setCustomLogo(logo.dataUrl)
                        setPrimaryIcon(null)
                      }}
                      style={{
                        width: '100%',
                        aspectRatio: '1',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.15)' : 'var(--color-bg-tertiary)',
                        outline: isSelected ? '2px solid var(--color-primary)' : 'none',
                        outlineOffset: '-2px',
                        border: 'none',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        padding: '4px',
                      }}
                      title={logo.name}
                    >
                      <img
                        src={logo.dataUrl}
                        alt={logo.name}
                        style={{
                          maxWidth: '100%',
                          maxHeight: '100%',
                          objectFit: 'contain',
                        }}
                      />
                    </button>
                    <button
                      onClick={() => handleDeleteLogo(logo.id)}
                      style={{
                        position: 'absolute',
                        top: '2px',
                        right: '2px',
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(0,0,0,0.6)',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        opacity: 0.8,
                      }}
                    >
                      <X size={10} color="white" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </Section>

      <Divider />

      {/* Selected Icon Display */}
      {icon.primary && (
        <div
          style={{
            position: 'relative',
            padding: '16px',
            background: 'linear-gradient(135deg, var(--color-bg-tertiary), var(--color-bg-hover))',
            borderRadius: '12px',
            border: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Icon preview with brand color glow */}
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: `${icon.primary.color || '#cc785c'}15`,
                boxShadow: `0 0 20px ${icon.primary.color || '#cc785c'}20`,
              }}
            >
              <IconDisplay
                icon={icon.primary}
                size={32}
                colorMode={icon.color}
                customColor={icon.customColor}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: '15px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {icon.primary.name}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                {icon.primary.slug}
              </div>
            </div>
            <button
              onClick={() => setPrimaryIcon(null)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-muted)',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
              title="Remove icon"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Search Input */}
      <div style={{ position: 'relative' }}>
        <Search
          size={16}
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--color-text-muted)',
            zIndex: 10,
          }}
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={preload}
          placeholder="Search 2600+ icons..."
          style={{
            width: '100%',
            height: '44px',
            paddingLeft: '48px',
            paddingRight: '40px',
            backgroundColor: 'var(--color-bg-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            color: 'var(--color-text-primary)',
            fontSize: '14px',
            outline: 'none',
          }}
        />
        {search ? (
          <button
            onClick={() => setSearch('')}
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <X size={16} />
          </button>
        ) : isLoading ? (
          <Loader2
            size={16}
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)',
              animation: 'spin 1s linear infinite',
            }}
          />
        ) : null}
      </div>

      {/* Icon Grid - 4 columns for better visibility */}
      <Section title={hasSearch ? `Results (${searchResults.length})` : 'Popular Icons'}>
        {isLoading && hasSearch ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '32px',
              color: 'var(--color-text-muted)',
            }}
          >
            <Loader2 size={20} style={{ marginRight: '8px', animation: 'spin 1s linear infinite' }} />
            <span style={{ fontSize: '13px' }}>Searching...</span>
          </div>
        ) : displayIcons.length === 0 && hasSearch ? (
          <div style={{ textAlign: 'center', padding: '32px', color: 'var(--color-text-muted)', fontSize: '13px' }}>
            No icons found for "{search}"
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '8px',
              maxHeight: '224px',
              overflowY: 'auto',
              paddingRight: '4px',
            }}
          >
            {displayIcons.map((iconItem) => {
              const isSelected = icon.primary?.id === iconItem.id
              return (
                <button
                  key={iconItem.id}
                  onClick={() => handleSelectIcon(iconItem)}
                  style={{
                    aspectRatio: '1',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                    backgroundColor: isSelected ? 'rgba(204, 120, 92, 0.15)' : 'var(--color-bg-tertiary)',
                    boxShadow: isSelected ? '0 10px 15px -3px rgba(0,0,0,0.1)' : 'none',
                    outline: isSelected ? '2px solid var(--color-primary)' : 'none',
                    outlineOffset: '-2px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  title={iconItem.name}
                >
                  <IconDisplay icon={iconItem} size={24} colorMode="original" customColor="" />
                </button>
              )
            })}
          </div>
        )}
      </Section>

      <Divider />

      {/* Position - 图标相对于内容的位置 */}
      <Section title="Position">
        <GridSelector value={icon.position} onChange={setIconPosition} />
      </Section>

      <Divider />

      {/* Size Slider */}
      <Slider label="Size" value={icon.size} min={32} max={128} unit="px" onChange={setIconSize} />

      <Divider />

      {/* Color Mode with preset colors */}
      <Section title="Color">
        {/* Mode Selection */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          {(['original', 'white', 'custom'] as const).map((mode) => {
            const isSelected = icon.color === mode
            return (
              <button
                key={mode}
                onClick={() => setIconColor(mode)}
                style={{
                  padding: '10px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 500,
                  textTransform: 'capitalize',
                  transition: 'all 0.2s',
                  backgroundColor: isSelected ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
                  color: isSelected ? 'white' : 'var(--color-text-secondary)',
                  boxShadow: isSelected ? '0 10px 15px -3px rgba(204, 120, 92, 0.18)' : 'none',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {mode}
              </button>
            )
          })}
        </div>

        {/* Custom Color Options */}
        {icon.color === 'custom' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
            {/* Preset colors */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setIconColor('custom', color)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    backgroundColor: color,
                    outline: icon.customColor === color ? '2px solid var(--color-primary)' : 'none',
                    outlineOffset: '2px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  title={color}
                />
              ))}
            </div>
            {/* Custom color picker */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <input
                type="color"
                value={icon.customColor}
                onChange={(e) => setIconColor('custom', e.target.value)}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'transparent',
                }}
              />
              <input
                type="text"
                value={icon.customColor}
                onChange={(e) => setIconColor('custom', e.target.value)}
                placeholder="#FFFFFF"
                style={{
                  flex: 1,
                  height: '40px',
                  padding: '0 12px',
                  backgroundColor: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-primary)',
                  outline: 'none',
                }}
              />
            </div>
          </div>
        )}
      </Section>

      {/* Spinner animation */}
      <style>{`
        @keyframes spin {
          from { transform: translateY(-50%) rotate(0deg); }
          to { transform: translateY(-50%) rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
