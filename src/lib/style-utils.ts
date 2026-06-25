import type { GradientDirection, PatternType } from '@/types'

export function generateGradientCSS(
  colors: string[],
  direction: GradientDirection
): string {
  if (colors.length === 0) return '#000000'
  if (colors.length === 1) return colors[0]

  const stops = colors.map((c, i) => `${c} ${(i / (colors.length - 1)) * 100}%`)

  if (direction === 'radial') {
    return `radial-gradient(circle at center, ${stops.join(', ')})`
  }

  const directionMap: Record<Exclude<GradientDirection, 'radial'>, string> = {
    diagonal: '135deg',
    horizontal: '90deg',
    vertical: '180deg',
  }

  return `linear-gradient(${directionMap[direction]}, ${stops.join(', ')})`
}

export function generatePatternCSS(
  pattern: PatternType,
  opacity: number
): string {
  const color = `rgba(255, 255, 255, ${opacity / 100})`

  switch (pattern) {
    case 'grid':
      return `
        linear-gradient(${color} 1px, transparent 1px),
        linear-gradient(90deg, ${color} 1px, transparent 1px)
      `.trim()
    case 'dots':
      return `radial-gradient(${color} 1px, transparent 1px)`
    case 'lines':
      return `repeating-linear-gradient(45deg, ${color} 0, ${color} 1px, transparent 0, transparent 10px)`
    case 'waves':
      return `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='rgba(255,255,255,${opacity / 100})' fill-rule='evenodd'/%3E%3C/svg%3E")`
    default:
      return 'none'
  }
}

export function parseHighlightLines(input: string): number[] {
  const result: number[] = []
  if (!input.trim()) return result

  const parts = input.split(',')
  for (const part of parts) {
    const trimmed = part.trim()
    if (trimmed.includes('-')) {
      const [start, end] = trimmed.split('-').map(Number)
      if (!isNaN(start) && !isNaN(end)) {
        for (let i = start; i <= end; i++) {
          result.push(i)
        }
      }
    } else {
      const num = Number(trimmed)
      if (!isNaN(num)) {
        result.push(num)
      }
    }
  }

  return [...new Set(result)].sort((a, b) => a - b)
}
