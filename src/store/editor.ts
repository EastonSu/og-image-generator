import { create } from 'zustand'
import { temporal } from 'zundo'
import type {
  EditorState,
  TemplateType,
  CanvasSizePreset,
  IconItem,
  IconPosition,
  IconColorMode,
  CodeTheme,
  WindowStyle,
  BackgroundType,
  BackgroundFit,
  GradientDirection,
  PatternType,
  FontFamily,
  FontWeight,
  TextAlign,
  ShadowLevel,
  WatermarkPosition,
} from '@/types'
import { CANVAS_SIZES, THEME_PRESETS } from '@/lib/constants'
import { TEMPLATE_PRESETS } from '@/lib/template-presets'

// Aurora preset - more visually appealing default
const defaultPreset = THEME_PRESETS.find(p => p.id === 'aurora') || THEME_PRESETS[0]

// 默认使用 code-snippet 模板的预设
const defaultTemplatePreset = TEMPLATE_PRESETS['code-snippet']
const defaultThemePreset = THEME_PRESETS.find(p => p.id === defaultTemplatePreset.theme.presetId) || defaultPreset

const initialState: EditorState = {
  template: 'code-snippet',
  canvas: {
    size: 'og',
    width: 1200,
    height: 630,
    showSafeZone: false,
  },
  content: {
    title: 'My Awesome Post',
    subtitle: 'A deep dive into modern development',
    author: '@developer',
    showDate: false,
    date: new Date().toISOString().split('T')[0],
    showReadingTime: false,
    readingTime: 5,
    tag: '',
  },
  icon: {
    primary: { name: 'React', id: 'react', slug: 'react', color: '#61DAFB' },
    secondary: [],
    position: defaultTemplatePreset.icon.position,
    size: defaultTemplatePreset.icon.size,
    color: 'original',
    customColor: '#ffffff',
    customLogo: null,
  },
  code: {
    content: `function greet(name: string) {
  return \`Hello, \${name}!\`
}

console.log(greet('World'))`,
    language: 'typescript',
    theme: 'one-dark',
    showLineNumbers: true,
    windowStyle: 'macos',
    windowTitle: 'index.ts',
    startLine: 1,
    highlightLines: '',
  },
  theme: {
    preset: defaultTemplatePreset.theme.presetId,
    backgroundType: 'gradient',
    colors: defaultThemePreset.colors,
    gradientDirection: defaultThemePreset.direction,
    pattern: 'none',
    patternOpacity: 8,
    noise: defaultTemplatePreset.theme.noise,
    backgroundImage: null,
    backgroundFit: 'cover',
    backgroundOpacity: 100,
  },
  typography: {
    fontFamily: 'inter',
    titleSize: defaultTemplatePreset.typography.titleSize,
    titleWeight: defaultTemplatePreset.typography.titleWeight,
    textAlign: defaultTemplatePreset.typography.textAlign,
    titleColor: defaultTemplatePreset.typography.titleColor,
    subtitleColor: defaultTemplatePreset.typography.subtitleColor,
    contentPadding: defaultTemplatePreset.typography.contentPadding,
  },
  decoration: {
    border: false,
    borderColor: '#ffffff',
    borderWidth: 1,
    cornerRadius: 0,
    shadow: 'none',
    glow: false,
    glowColor: '#cc785c',
  },
  watermark: {
    show: true,
    text: 'tools.eastondev.com',
    position: 'bottom-right',
  },
}

interface EditorActions {
  // 模板
  setTemplate: (template: TemplateType) => void

  // 画布
  setCanvasSize: (preset: CanvasSizePreset) => void
  setCustomSize: (width: number, height: number) => void
  toggleSafeZone: (show: boolean) => void

  // 内容
  setTitle: (title: string) => void
  setSubtitle: (subtitle: string) => void
  setAuthor: (author: string) => void
  setTag: (tag: string) => void
  toggleDate: (show: boolean) => void
  setDate: (date: string) => void
  toggleReadingTime: (show: boolean) => void
  setReadingTime: (minutes: number) => void

  // 图标
  setPrimaryIcon: (icon: IconItem | null) => void
  addSecondaryIcon: (icon: IconItem) => void
  removeSecondaryIcon: (index: number) => void
  setIconPosition: (position: IconPosition) => void
  setIconSize: (size: number) => void
  setIconColor: (mode: IconColorMode, customColor?: string) => void
  setCustomLogo: (dataUrl: string | null) => void

  // 代码
  setCode: (content: string) => void
  setLanguage: (language: string) => void
  setCodeTheme: (theme: CodeTheme) => void
  setWindowStyle: (style: WindowStyle) => void
  setWindowTitle: (title: string) => void
  toggleLineNumbers: (show: boolean) => void
  setStartLine: (line: number) => void
  setHighlightLines: (lines: string) => void

  // 主题
  applyPreset: (presetId: string) => void
  setBackgroundType: (type: BackgroundType) => void
  setGradientColors: (colors: string[]) => void
  setGradientDirection: (direction: GradientDirection) => void
  setPattern: (pattern: PatternType) => void
  setPatternOpacity: (opacity: number) => void
  setNoise: (level: number) => void
  setBackgroundImage: (imageUrl: string | null) => void
  setBackgroundFit: (fit: BackgroundFit) => void
  setBackgroundOpacity: (opacity: number) => void

  // 排版
  setFontFamily: (font: FontFamily) => void
  setTitleSize: (size: number | 'auto') => void
  setTitleWeight: (weight: FontWeight) => void
  setTextAlign: (align: TextAlign) => void
  setTitleColor: (color: string) => void
  setSubtitleColor: (color: string) => void
  setContentPadding: (padding: number) => void

  // 装饰
  toggleBorder: (show: boolean) => void
  setBorderColor: (color: string) => void
  setBorderWidth: (width: number) => void
  setCornerRadius: (radius: number) => void
  setShadow: (level: ShadowLevel) => void
  toggleGlow: (show: boolean) => void
  setGlowColor: (color: string) => void

  // 水印
  toggleWatermark: (show: boolean) => void
  setWatermarkText: (text: string) => void
  setWatermarkPosition: (position: WatermarkPosition) => void

  // 全局
  reset: () => void
  loadConfig: (config: Partial<EditorState>) => void
  getState: () => EditorState
}

export const useEditorStore = create<EditorState & EditorActions>()(
  temporal(
    (set, get) => ({
      ...initialState,

      // 模板 - 切换时应用预设配置
      setTemplate: (template) => {
        const preset = TEMPLATE_PRESETS[template]
        const themePreset = THEME_PRESETS.find((p) => p.id === preset.theme.presetId)

        set({
          template,
          typography: {
            ...get().typography,
            titleSize: preset.typography.titleSize,
            titleWeight: preset.typography.titleWeight,
            textAlign: preset.typography.textAlign,
            titleColor: preset.typography.titleColor,
            subtitleColor: preset.typography.subtitleColor,
            contentPadding: preset.typography.contentPadding,
          },
          icon: {
            ...get().icon,
            position: preset.icon.position,
            size: preset.icon.size,
          },
          theme: {
            ...get().theme,
            preset: preset.theme.presetId,
            colors: themePreset?.colors || get().theme.colors,
            gradientDirection: themePreset?.direction || get().theme.gradientDirection,
            noise: preset.theme.noise,
          },
        })
      },

      // 画布
      setCanvasSize: (preset) => {
        const size = CANVAS_SIZES[preset]
        set({
          canvas: {
            ...get().canvas,
            size: preset,
            width: size.width,
            height: size.height,
          },
        })
      },
      setCustomSize: (width, height) =>
        set({
          canvas: { ...get().canvas, size: 'custom', width, height },
        }),
      toggleSafeZone: (show) =>
        set({ canvas: { ...get().canvas, showSafeZone: show } }),

      // 内容
      setTitle: (title) => set({ content: { ...get().content, title } }),
      setSubtitle: (subtitle) => set({ content: { ...get().content, subtitle } }),
      setAuthor: (author) => set({ content: { ...get().content, author } }),
      setTag: (tag) => set({ content: { ...get().content, tag } }),
      toggleDate: (show) => set({ content: { ...get().content, showDate: show } }),
      setDate: (date) => set({ content: { ...get().content, date } }),
      toggleReadingTime: (show) =>
        set({ content: { ...get().content, showReadingTime: show } }),
      setReadingTime: (minutes) =>
        set({ content: { ...get().content, readingTime: minutes } }),

      // 图标
      setPrimaryIcon: (icon) => set({ icon: { ...get().icon, primary: icon } }),
      addSecondaryIcon: (icon) => {
        const current = get().icon.secondary
        if (current.length < 3) {
          set({ icon: { ...get().icon, secondary: [...current, icon] } })
        }
      },
      removeSecondaryIcon: (index) => {
        const current = get().icon.secondary
        set({
          icon: {
            ...get().icon,
            secondary: current.filter((_, i) => i !== index),
          },
        })
      },
      setIconPosition: (position) =>
        set({ icon: { ...get().icon, position } }),
      setIconSize: (size) => set({ icon: { ...get().icon, size } }),
      setIconColor: (mode, customColor) =>
        set({
          icon: {
            ...get().icon,
            color: mode,
            customColor: customColor ?? get().icon.customColor,
          },
        }),
      setCustomLogo: (dataUrl) =>
        set({ icon: { ...get().icon, customLogo: dataUrl } }),

      // 代码
      setCode: (content) => set({ code: { ...get().code, content } }),
      setLanguage: (language) => set({ code: { ...get().code, language } }),
      setCodeTheme: (theme) => set({ code: { ...get().code, theme } }),
      setWindowStyle: (style) =>
        set({ code: { ...get().code, windowStyle: style } }),
      setWindowTitle: (title) =>
        set({ code: { ...get().code, windowTitle: title } }),
      toggleLineNumbers: (show) =>
        set({ code: { ...get().code, showLineNumbers: show } }),
      setStartLine: (line) => set({ code: { ...get().code, startLine: line } }),
      setHighlightLines: (lines) =>
        set({ code: { ...get().code, highlightLines: lines } }),

      // 主题
      applyPreset: (presetId) => {
        const preset = THEME_PRESETS.find((p) => p.id === presetId)
        if (preset) {
          set({
            theme: {
              ...get().theme,
              preset: presetId,
              colors: preset.colors,
              gradientDirection: preset.direction,
            },
          })
        }
      },
      setBackgroundType: (type) =>
        set({ theme: { ...get().theme, backgroundType: type, preset: null } }),
      setGradientColors: (colors) =>
        set({ theme: { ...get().theme, colors, preset: null } }),
      setGradientDirection: (direction) =>
        set({ theme: { ...get().theme, gradientDirection: direction, preset: null } }),
      setPattern: (pattern) =>
        set({ theme: { ...get().theme, pattern } }),
      setPatternOpacity: (opacity) =>
        set({ theme: { ...get().theme, patternOpacity: opacity } }),
      setNoise: (level) => set({ theme: { ...get().theme, noise: level } }),
      setBackgroundImage: (imageUrl) =>
        set({
          theme: {
            ...get().theme,
            backgroundImage: imageUrl,
            backgroundType: imageUrl ? 'image' : 'gradient',
            preset: null,
          },
        }),
      setBackgroundFit: (fit) =>
        set({ theme: { ...get().theme, backgroundFit: fit } }),
      setBackgroundOpacity: (opacity) =>
        set({ theme: { ...get().theme, backgroundOpacity: opacity } }),

      // 排版
      setFontFamily: (font) =>
        set({ typography: { ...get().typography, fontFamily: font } }),
      setTitleSize: (size) =>
        set({ typography: { ...get().typography, titleSize: size } }),
      setTitleWeight: (weight) =>
        set({ typography: { ...get().typography, titleWeight: weight } }),
      setTextAlign: (align) =>
        set({ typography: { ...get().typography, textAlign: align } }),
      setTitleColor: (color) =>
        set({ typography: { ...get().typography, titleColor: color } }),
      setSubtitleColor: (color) =>
        set({ typography: { ...get().typography, subtitleColor: color } }),
      setContentPadding: (padding) =>
        set({ typography: { ...get().typography, contentPadding: padding } }),

      // 装饰
      toggleBorder: (show) =>
        set({ decoration: { ...get().decoration, border: show } }),
      setBorderColor: (color) =>
        set({ decoration: { ...get().decoration, borderColor: color } }),
      setBorderWidth: (width) =>
        set({ decoration: { ...get().decoration, borderWidth: width } }),
      setCornerRadius: (radius) =>
        set({ decoration: { ...get().decoration, cornerRadius: radius } }),
      setShadow: (level) =>
        set({ decoration: { ...get().decoration, shadow: level } }),
      toggleGlow: (show) =>
        set({ decoration: { ...get().decoration, glow: show } }),
      setGlowColor: (color) =>
        set({ decoration: { ...get().decoration, glowColor: color } }),

      // 水印
      toggleWatermark: (show) =>
        set({ watermark: { ...get().watermark, show } }),
      setWatermarkText: (text) =>
        set({ watermark: { ...get().watermark, text } }),
      setWatermarkPosition: (position) =>
        set({ watermark: { ...get().watermark, position } }),

      // 全局
      reset: () => set(initialState),
      loadConfig: (config) => set((state) => ({ ...state, ...config })),
      getState: () => {
        const { reset, loadConfig, getState, ...state } = get() as EditorState & EditorActions
        return state as unknown as EditorState
      },
    }),
    {
      limit: 50,
      partialize: (state) => {
        const { reset, loadConfig, getState, ...rest } = state as EditorState & EditorActions
        return rest
      },
    }
  )
)

// 获取 temporal store 用于撤销/重做
export const useTemporalStore = <T>(
  selector: (state: {
    pastStates: EditorState[]
    futureStates: EditorState[]
    undo: () => void
    redo: () => void
    clear: () => void
  }) => T
) => {
  const temporal = useEditorStore.temporal
  return temporal.getState()
}
