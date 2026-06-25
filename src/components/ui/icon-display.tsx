'use client'

import { useState } from 'react'
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiVuedotjs,
  SiRust,
  SiGo,
  SiDocker,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiGraphql,
  SiVercel,
  SiGithub,
  SiGit,
  SiLinux,
} from 'react-icons/si'
import type { IconItem, IconColorMode } from '@/types'

const iconComponents: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  nodejs: SiNodedotjs,
  vuejs: SiVuedotjs,
  rust: SiRust,
  go: SiGo,
  docker: SiDocker,
  tailwindcss: SiTailwindcss,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  graphql: SiGraphql,
  vercel: SiVercel,
  github: SiGithub,
  git: SiGit,
  linux: SiLinux,
}

interface IconDisplayProps {
  icon: IconItem
  size: number
  colorMode: IconColorMode
  customColor: string
}

// 获取 Simple Icons CDN URL
function getIconUrl(slug: string, color: string): string {
  const hexColor = color.replace('#', '')
  return `https://cdn.simpleicons.org/${slug}/${hexColor}`
}

export function IconDisplay({ icon, size, colorMode, customColor }: IconDisplayProps) {
  const [imgError, setImgError] = useState(false)
  const IconComponent = iconComponents[icon.id]

  // 计算最终颜色
  const color =
    colorMode === 'original'
      ? icon.color || '#cc785c'
      : colorMode === 'white'
      ? '#ffffff'
      : customColor || '#cc785c'

  // 如果有本地组件，优先使用
  if (IconComponent) {
    return <IconComponent size={size} color={color} />
  }

  // 使用 Simple Icons CDN
  if (icon.slug && !imgError) {
    return (
      <img
        src={getIconUrl(icon.slug, color)}
        alt={icon.name}
        width={size}
        height={size}
        onError={() => setImgError(true)}
        style={{ width: size, height: size }}
        crossOrigin="anonymous"
      />
    )
  }

  // 降级显示首字母
  return (
    <div
      className="rounded-lg flex items-center justify-center font-bold"
      style={{
        width: size,
        height: size,
        backgroundColor: icon.color || '#cc785c',
        color: '#ffffff',
        fontSize: size * 0.4,
      }}
    >
      {icon.name.charAt(0)}
    </div>
  )
}
