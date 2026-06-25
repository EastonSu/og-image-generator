import type { TemplateType, IconPosition, FontWeight, TextAlign, GradientDirection } from '@/types'

/**
 * 模板预设配置
 * 每个模板都有自己推荐的字体大小、颜色、背景等设置
 */
export interface TemplatePreset {
  id: TemplateType
  name: string
  description: string
  // 排版预设
  typography: {
    titleSize: number  // 推荐的标题字号
    titleWeight: FontWeight
    textAlign: TextAlign
    titleColor: string
    subtitleColor: string
    contentPadding: number
  }
  // 图标预设
  icon: {
    position: IconPosition
    size: number
  }
  // 主题预设
  theme: {
    presetId: string  // 推荐的背景预设
    noise: number
  }
}

export const TEMPLATE_PRESETS: Record<TemplateType, TemplatePreset> = {
  'code-snippet': {
    id: 'code-snippet',
    name: 'Code Snippet',
    description: '左侧文字 + 右侧代码窗口，适合展示代码片段',
    typography: {
      titleSize: 42,         // 较小的标题，因为需要为代码窗口留空间
      titleWeight: 'bold',
      textAlign: 'left',
      titleColor: '#ffffff',
      subtitleColor: '#a1a1aa',  // 柔和的灰色副标题
      contentPadding: 48,
    },
    icon: {
      position: 'above',
      size: 48,              // 适中的图标，不抢代码区域风头
    },
    theme: {
      presetId: 'dev-purple', // 开发者紫，专业技术感
      noise: 3,
    },
  },

  'minimalist': {
    id: 'minimalist',
    name: 'Minimalist',
    description: '居中简洁布局，适合简洁优雅的内容展示',
    typography: {
      titleSize: 64,         // 大标题，居中布局需要视觉冲击
      titleWeight: 'bold',
      textAlign: 'center',
      titleColor: '#ffffff',
      subtitleColor: '#94a3b8',  // 蓝灰色，与 aurora 背景呼应
      contentPadding: 64,    // 更大的内边距，呼吸感
    },
    icon: {
      position: 'above',
      size: 72,              // 大图标，成为视觉焦点
    },
    theme: {
      presetId: 'aurora',    // 极光色彩，优雅现代
      noise: 5,
    },
  },

  'split': {
    id: 'split',
    name: 'Split',
    description: '左右分屏布局，左侧文字 + 右侧大图标',
    typography: {
      titleSize: 48,         // 中等标题，平衡左右区域
      titleWeight: 'bold',
      textAlign: 'left',
      titleColor: '#ffffff',
      subtitleColor: '#94a3b8',  // 与 ocean 背景协调的蓝灰色
      contentPadding: 56,
    },
    icon: {
      position: 'above',     // split 模板图标在右侧区域显示
      size: 96,              // 大图标，右侧区域的主角
    },
    theme: {
      presetId: 'ocean',     // 海洋蓝，清新专业
      noise: 3,
    },
  },

  'banner': {
    id: 'banner',
    name: 'Banner',
    description: '醒目横幅布局，大图标带发光效果',
    typography: {
      titleSize: 56,         // 大标题，横幅需要醒目
      titleWeight: 'bold',
      textAlign: 'center',
      titleColor: '#ffffff',
      subtitleColor: '#e2e8f0',  // 更亮的副标题，赛博朋克风格
      contentPadding: 56,
    },
    icon: {
      position: 'above',
      size: 64,              // 中等图标，配合发光效果
    },
    theme: {
      presetId: 'cyberpunk', // 赛博朋克，炫酷霓虹
      noise: 4,
    },
  },

  'quote': {
    id: 'quote',
    name: 'Quote',
    description: '引用风格布局，适合展示金句名言',
    typography: {
      titleSize: 40,         // 中等大小，引用文字不宜过大
      titleWeight: 'medium', // 中等字重，文学感
      textAlign: 'left',
      titleColor: '#f1f5f9', // 略带灰度的白色，柔和
      subtitleColor: '#94a3b8',
      contentPadding: 72,    // 大内边距，给引号装饰留空间
    },
    icon: {
      position: 'hidden',    // 引用模板默认隐藏图标
      size: 48,
    },
    theme: {
      presetId: 'slate',     // 石板灰，沉稳内敛
      noise: 6,              // 更多噪点，复古质感
    },
  },

  'hero': {
    id: 'hero',
    name: 'Hero',
    description: '大背景居中布局，适合产品发布',
    typography: {
      titleSize: 72,         // 超大标题，视觉冲击
      titleWeight: 'bold',
      textAlign: 'center',
      titleColor: '#ffffff',
      subtitleColor: '#c4b5fd',  // 淡紫色，与主题呼应
      contentPadding: 64,
    },
    icon: {
      position: 'above',
      size: 64,
    },
    theme: {
      presetId: 'dev-purple',
      noise: 2,
    },
  },

  'gradient-card': {
    id: 'gradient-card',
    name: 'Gradient Card',
    description: '现代渐变卡片风格，适合技术博客',
    typography: {
      titleSize: 56,
      titleWeight: 'bold',
      textAlign: 'left',
      titleColor: '#ffffff',
      subtitleColor: '#94a3b8',
      contentPadding: 48,
    },
    icon: {
      position: 'above',
      size: 56,
    },
    theme: {
      presetId: 'deep-sea',
      noise: 3,
    },
  },

  'terminal': {
    id: 'terminal',
    name: 'Terminal',
    description: '终端命令行风格，适合 CLI 工具',
    typography: {
      titleSize: 48,
      titleWeight: 'bold',
      textAlign: 'left',
      titleColor: '#e5e5e5',
      subtitleColor: '#8b949e',
      contentPadding: 40,
    },
    icon: {
      position: 'above',
      size: 24,              // 小图标，终端风格
    },
    theme: {
      presetId: 'midnight',  // 深色主题
      noise: 1,
    },
  },
}

/**
 * 获取模板预设
 */
export function getTemplatePreset(templateId: TemplateType): TemplatePreset {
  return TEMPLATE_PRESETS[templateId]
}

/**
 * 模板信息（用于 UI 展示）
 */
export const TEMPLATE_INFO: Array<{
  id: TemplateType
  name: string
  description: string
}> = [
  { id: 'code-snippet', name: 'Code Snippet', description: '代码片段展示' },
  { id: 'minimalist', name: 'Minimalist', description: '简约居中' },
  { id: 'split', name: 'Split', description: '左右分屏' },
  { id: 'banner', name: 'Banner', description: '醒目横幅' },
  { id: 'quote', name: 'Quote', description: '引用名言' },
  { id: 'hero', name: 'Hero', description: '产品发布' },
  { id: 'gradient-card', name: 'Gradient Card', description: '渐变卡片' },
  { id: 'terminal', name: 'Terminal', description: '终端风格' },
]
