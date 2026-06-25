// 预设背景图片配置
// 将图片放入 public/backgrounds/ 目录后，在此处添加配置

export interface PresetBackground {
  id: string
  name: string
  // 相对于 public/backgrounds/ 目录的文件名
  filename: string
  // 可选的缩略图（如果没有提供，将使用原图）
  thumbnail?: string
}

// 预设背景图片列表
// 使用时请将图片放入 public/backgrounds/ 目录，并在此处添加配置
export const PRESET_BACKGROUNDS: PresetBackground[] = [
  // 示例配置（取消注释并替换为实际图片）:
  // {
  //   id: 'abstract-1',
  //   name: 'Abstract Blue',
  //   filename: 'abstract-blue.jpg',
  // },
  // {
  //   id: 'gradient-mesh',
  //   name: 'Gradient Mesh',
  //   filename: 'gradient-mesh.png',
  // },
]

// 获取背景图片完整 URL
export function getBackgroundUrl(filename: string): string {
  return `/backgrounds/${filename}`
}
