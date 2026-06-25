// 模板类型
export type TemplateType = 'code-snippet' | 'minimalist' | 'split' | 'banner' | 'quote' | 'hero' | 'gradient-card' | 'terminal'

// 画布尺寸预设
export type CanvasSizePreset = 'og' | 'twitter' | 'linkedin' | 'square' | 'custom'

// 图标位置（相对于内容）
export type IconPosition = 'above' | 'inline-left' | 'inline-right' | 'below' | 'hidden'

// 图标颜色模式
export type IconColorMode = 'original' | 'white' | 'custom'

// 渐变方向
export type GradientDirection = 'diagonal' | 'horizontal' | 'vertical' | 'radial'

// 背景类型
export type BackgroundType = 'gradient' | 'solid' | 'pattern' | 'image'

// 背景图片适应模式
export type BackgroundFit = 'cover' | 'contain' | 'fill' | 'none'

// 用户上传图片项
export interface UploadedImage {
  id: string
  name: string
  dataUrl: string
  createdAt: number
  type: 'background' | 'logo'
}

// 图案类型
export type PatternType = 'none' | 'grid' | 'dots' | 'lines' | 'waves'

// 代码主题
export type CodeTheme = 'one-dark' | 'github-dark' | 'dracula' | 'nord' | 'vitesse-dark' | 'github-light'

// 窗口样式
export type WindowStyle = 'macos' | 'windows' | 'plain' | 'none'

// 字体
export type FontFamily = 'inter' | 'jetbrains-mono' | 'space-grotesk' | 'outfit'

// 字重
export type FontWeight = 'regular' | 'medium' | 'bold' | 'black'

// 文字对齐
export type TextAlign = 'left' | 'center' | 'right'

// 阴影级别
export type ShadowLevel = 'none' | 'light' | 'medium' | 'heavy'

// 水印位置
export type WatermarkPosition = 'bottom-left' | 'bottom-center' | 'bottom-right'

// 图标项
export interface IconItem {
  name: string
  id: string
  slug: string
  color?: string
}

// 画布配置
export interface CanvasConfig {
  size: CanvasSizePreset
  width: number
  height: number
  showSafeZone: boolean
}

// 内容配置
export interface ContentConfig {
  title: string
  subtitle: string
  author: string
  showDate: boolean
  date: string
  showReadingTime: boolean
  readingTime: number
  tag: string
}

// 图标配置
export interface IconConfig {
  primary: IconItem | null
  secondary: IconItem[]
  position: IconPosition
  size: number
  color: IconColorMode
  customColor: string
  // 自定义 Logo
  customLogo: string | null // 用户上传的 logo data URL
}

// 代码配置
export interface CodeConfig {
  content: string
  language: string
  theme: CodeTheme
  showLineNumbers: boolean
  windowStyle: WindowStyle
  windowTitle: string
  startLine: number
  highlightLines: string
}

// 主题配置
export interface ThemeConfig {
  preset: string | null
  backgroundType: BackgroundType
  colors: string[]
  gradientDirection: GradientDirection
  pattern: PatternType
  patternOpacity: number
  noise: number
  // 图片背景相关
  backgroundImage: string | null // 图片 URL 或 data URL
  backgroundFit: BackgroundFit
  backgroundOpacity: number // 0-100
}

// 排版配置
export interface TypographyConfig {
  fontFamily: FontFamily
  titleSize: number | 'auto'
  titleWeight: FontWeight
  textAlign: TextAlign
  titleColor: string
  subtitleColor: string
  contentPadding: number // 内容区域左边距
}

// 装饰配置
export interface DecorationConfig {
  border: boolean
  borderColor: string
  borderWidth: number
  cornerRadius: number
  shadow: ShadowLevel
  glow: boolean
  glowColor: string
}

// 水印配置
export interface WatermarkConfig {
  show: boolean
  text: string
  position: WatermarkPosition
}

// 编辑器状态
export interface EditorState {
  template: TemplateType
  canvas: CanvasConfig
  content: ContentConfig
  icon: IconConfig
  code: CodeConfig
  theme: ThemeConfig
  typography: TypographyConfig
  decoration: DecorationConfig
  watermark: WatermarkConfig
}

// 历史记录项
export interface HistoryItem {
  id: string
  timestamp: number
  config: EditorState
  thumbnail?: string
}

// 预设项
export interface PresetItem {
  id: string
  name: string
  createdAt: number
  updatedAt: number
  config: EditorState
  thumbnail?: string
}

// 导出配置
export interface ExportConfig {
  format: 'png' | 'jpeg' | 'webp'
  quality: number
  scale: 1 | 2 | 3
}
