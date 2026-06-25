'use client'

import { IconDisplay } from './icon-display'
import type { IconConfig } from '@/types'

interface LogoOrIconDisplayProps {
  icon: IconConfig
}

/**
 * 统一显示图标或自定义 Logo 的组件
 * 如果有自定义 Logo，显示自定义 Logo
 * 否则显示预设图标
 */
export function LogoOrIconDisplay({ icon }: LogoOrIconDisplayProps) {
  // 如果有自定义 Logo，显示它
  if (icon.customLogo) {
    return (
      <img
        src={icon.customLogo}
        alt="Custom Logo"
        style={{
          width: icon.size,
          height: icon.size,
          objectFit: 'contain',
        }}
      />
    )
  }

  // 否则显示预设图标
  if (icon.primary) {
    return (
      <IconDisplay
        icon={icon.primary}
        size={icon.size}
        colorMode={icon.color}
        customColor={icon.customColor}
      />
    )
  }

  return null
}
