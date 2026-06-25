'use client'

import { useState, useEffect } from 'react'
import { X, Twitter, Linkedin, Facebook } from 'lucide-react'
import { toPng } from 'html-to-image'

interface SocialPreviewDialogProps {
  isOpen: boolean
  onClose: () => void
}

type Platform = 'twitter' | 'linkedin' | 'facebook'

const PLATFORM_CONFIG = {
  twitter: {
    name: 'Twitter / X',
    icon: Twitter,
    cardWidth: 506,
    cardHeight: 253,
    aspectRatio: '2:1',
    description: 'Twitter uses 2:1 aspect ratio for large summary cards',
  },
  linkedin: {
    name: 'LinkedIn',
    icon: Linkedin,
    cardWidth: 520,
    cardHeight: 272,
    aspectRatio: '1.91:1',
    description: 'LinkedIn uses 1.91:1 aspect ratio for link previews',
  },
  facebook: {
    name: 'Facebook',
    icon: Facebook,
    cardWidth: 500,
    cardHeight: 261,
    aspectRatio: '1.91:1',
    description: 'Facebook uses 1.91:1 aspect ratio for Open Graph images',
  },
}

export function SocialPreviewDialog({ isOpen, onClose }: SocialPreviewDialogProps) {
  const [activePlatform, setActivePlatform] = useState<Platform>('twitter')
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // 生成预览图片
  useEffect(() => {
    if (!isOpen) {
      setPreviewImage(null)
      return
    }

    const generatePreview = async () => {
      const canvas = document.getElementById('og-canvas')
      if (!canvas) return

      setIsLoading(true)
      try {
        const dataUrl = await toPng(canvas as HTMLElement, {
          pixelRatio: 1,
          cacheBust: true,
          skipFonts: true,
        })
        setPreviewImage(dataUrl)
      } catch (error) {
        console.error('Failed to generate preview:', error)
      } finally {
        setIsLoading(false)
      }
    }

    generatePreview()
  }, [isOpen])

  if (!isOpen) return null

  const config = PLATFORM_CONFIG[activePlatform]
  const Icon = config.icon

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--color-bg-primary)',
          borderRadius: '16px',
          border: '1px solid var(--color-border)',
          width: '90%',
          maxWidth: '720px',
          maxHeight: '90vh',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(20, 20, 19, 0.18)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 24px',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            Social Preview
          </h2>
          <button
            onClick={onClose}
            style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: 'transparent',
              border: 'none',
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Platform Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            padding: '12px 24px',
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-bg-tertiary)',
          }}
        >
          {(Object.keys(PLATFORM_CONFIG) as Platform[]).map((platform) => {
            const { name, icon: PIcon } = PLATFORM_CONFIG[platform]
            const isActive = activePlatform === platform
            return (
              <button
                key={platform}
                onClick={() => setActivePlatform(platform)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  backgroundColor: isActive ? 'var(--color-primary)' : 'transparent',
                  color: isActive ? 'white' : 'var(--color-text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 500,
                  transition: 'all 0.2s',
                }}
              >
                <PIcon size={16} />
                {name}
              </button>
            )
          })}
        </div>

        {/* Preview Content */}
        <div style={{ padding: '24px' }}>
          {/* Mock Social Card */}
          <div
            style={{
              backgroundColor: activePlatform === 'twitter' ? '#15202b' : '#ffffff',
              borderRadius: '16px',
              padding: '16px',
              maxWidth: '540px',
              margin: '0 auto',
            }}
          >
            {/* User Info Mock */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 600,
                }}
              >
                U
              </div>
              <div>
                <div
                  style={{
                    fontWeight: 600,
                    color: activePlatform === 'twitter' ? '#e7e9ea' : '#1d1d1d',
                    fontSize: '15px',
                  }}
                >
                  Your Name
                </div>
                <div
                  style={{
                    color: activePlatform === 'twitter' ? '#71767b' : '#65676b',
                    fontSize: '13px',
                  }}
                >
                  @username
                </div>
              </div>
            </div>

            {/* Post Text */}
            <p
              style={{
                color: activePlatform === 'twitter' ? '#e7e9ea' : '#1d1d1d',
                fontSize: '15px',
                lineHeight: 1.5,
                marginBottom: '12px',
              }}
            >
              Check out my latest article!
            </p>

            {/* OG Image Preview Card */}
            <div
              style={{
                border: `1px solid ${activePlatform === 'twitter' ? '#38444d' : '#ddd'}`,
                borderRadius: '16px',
                overflow: 'hidden',
              }}
            >
              {/* Image Container */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: config.aspectRatio.replace(':', '/'),
                  backgroundColor: '#1a1a24',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {isLoading && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-text-muted)',
                      fontSize: '14px',
                    }}
                  >
                    Generating preview...
                  </div>
                )}
                {previewImage && !isLoading && (
                  <img
                    src={previewImage}
                    alt="OG Image Preview"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                )}
                {!previewImage && !isLoading && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-text-muted)',
                      fontSize: '14px',
                    }}
                  >
                    Preview will appear here
                  </div>
                )}
              </div>

              {/* Card Meta */}
              <div
                style={{
                  padding: '12px',
                  backgroundColor: activePlatform === 'twitter' ? '#192734' : '#f0f2f5',
                }}
              >
                <div
                  style={{
                    fontSize: '13px',
                    color: activePlatform === 'twitter' ? '#71767b' : '#65676b',
                    marginBottom: '2px',
                  }}
                >
                  example.com
                </div>
                <div
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: activePlatform === 'twitter' ? '#e7e9ea' : '#1d1d1d',
                    marginBottom: '2px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Your Article Title
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: activePlatform === 'twitter' ? '#71767b' : '#65676b',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  A brief description of your article content...
                </div>
              </div>
            </div>
          </div>

          {/* Platform Info */}
          <div
            style={{
              marginTop: '16px',
              padding: '12px 16px',
              backgroundColor: 'var(--color-bg-tertiary)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <Icon size={20} style={{ color: 'var(--color-primary)' }} />
            <div>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--color-text-primary)' }}>
                {config.name} - Aspect Ratio: {config.aspectRatio}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                {config.description}
              </div>
            </div>
          </div>

          {/* Tips */}
          <div
            style={{
              marginTop: '12px',
              fontSize: '12px',
              color: 'var(--color-text-muted)',
              textAlign: 'center',
            }}
          >
            For best results, use OG Image size (1200×630) which works well across all platforms.
          </div>
        </div>
      </div>
    </div>
  )
}
