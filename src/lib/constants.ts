import type { CanvasSizePreset } from '@/types'

export const CANVAS_SIZES: Record<CanvasSizePreset, { width: number; height: number; label: string }> = {
  og: { width: 1200, height: 630, label: 'OG Image (1.91:1)' },
  twitter: { width: 1200, height: 675, label: 'Twitter (16:9)' },
  linkedin: { width: 1200, height: 627, label: 'LinkedIn (1.91:1)' },
  square: { width: 1200, height: 1200, label: 'Square (1:1)' },
  custom: { width: 1200, height: 630, label: 'Custom' },
}

export const SUPPORTED_LANGUAGES = [
  { id: 'javascript', name: 'JavaScript', aliases: ['js'] },
  { id: 'typescript', name: 'TypeScript', aliases: ['ts', 'tsx'] },
  { id: 'python', name: 'Python', aliases: ['py'] },
  { id: 'go', name: 'Go', aliases: ['golang'] },
  { id: 'rust', name: 'Rust', aliases: ['rs'] },
  { id: 'java', name: 'Java', aliases: [] },
  { id: 'csharp', name: 'C#', aliases: ['cs'] },
  { id: 'cpp', name: 'C++', aliases: ['c++'] },
  { id: 'php', name: 'PHP', aliases: [] },
  { id: 'ruby', name: 'Ruby', aliases: ['rb'] },
  { id: 'swift', name: 'Swift', aliases: [] },
  { id: 'kotlin', name: 'Kotlin', aliases: ['kt'] },
  { id: 'html', name: 'HTML', aliases: [] },
  { id: 'css', name: 'CSS', aliases: [] },
  { id: 'sql', name: 'SQL', aliases: [] },
  { id: 'bash', name: 'Bash', aliases: ['shell', 'sh'] },
  { id: 'json', name: 'JSON', aliases: [] },
  { id: 'yaml', name: 'YAML', aliases: ['yml'] },
  { id: 'markdown', name: 'Markdown', aliases: ['md'] },
]

export const CODE_THEMES = [
  { id: 'one-dark', name: 'One Dark', background: '#282c34' },
  { id: 'github-dark', name: 'GitHub Dark', background: '#0d1117' },
  { id: 'dracula', name: 'Dracula', background: '#282a36' },
  { id: 'nord', name: 'Nord', background: '#2e3440' },
  { id: 'vitesse-dark', name: 'Vitesse Dark', background: '#121212' },
  { id: 'github-light', name: 'GitHub Light', background: '#ffffff' },
]

export const THEME_PRESETS = [
  { id: 'midnight', name: 'Midnight', colors: ['#0f0f23', '#1a1a3e'], direction: 'diagonal' as const },
  { id: 'warm-coral', name: 'Warm Coral', colors: ['#181715', '#cc785c', '#e8a55a'], direction: 'diagonal' as const },
  { id: 'ocean', name: 'Ocean', colors: ['#0c4a6e', '#0284c7', '#0891b2'], direction: 'horizontal' as const },
  { id: 'sunset', name: 'Sunset', colors: ['#7c2d12', '#ea580c', '#dc2626'], direction: 'diagonal' as const },
  { id: 'forest', name: 'Forest', colors: ['#14532d', '#15803d', '#166534'], direction: 'vertical' as const },
  { id: 'cyberpunk', name: 'Cyberpunk', colors: ['#701a75', '#a21caf', '#86198f'], direction: 'radial' as const },
  { id: 'slate', name: 'Slate', colors: ['#0f172a', '#1e293b', '#334155'], direction: 'diagonal' as const },
  { id: 'aurora', name: 'Aurora', colors: ['#064e3b', '#0891b2', '#cc785c'], direction: 'horizontal' as const },
  { id: 'rose', name: 'Rose', colors: ['#881337', '#be123c', '#fb7185'], direction: 'diagonal' as const },
  { id: 'amber', name: 'Amber', colors: ['#78350f', '#b45309', '#d97706'], direction: 'vertical' as const },
]

export const POPULAR_ICONS = [
  { name: 'React', id: 'react', slug: 'react', color: '#61DAFB' },
  { name: 'Next.js', id: 'nextjs', slug: 'nextdotjs', color: '#000000' },
  { name: 'TypeScript', id: 'typescript', slug: 'typescript', color: '#3178C6' },
  { name: 'JavaScript', id: 'javascript', slug: 'javascript', color: '#F7DF1E' },
  { name: 'Python', id: 'python', slug: 'python', color: '#3776AB' },
  { name: 'Node.js', id: 'nodejs', slug: 'nodedotjs', color: '#339933' },
  { name: 'Vue.js', id: 'vuejs', slug: 'vuedotjs', color: '#4FC08D' },
  { name: 'Rust', id: 'rust', slug: 'rust', color: '#000000' },
  { name: 'Go', id: 'go', slug: 'go', color: '#00ADD8' },
  { name: 'Docker', id: 'docker', slug: 'docker', color: '#2496ED' },
  { name: 'Tailwind CSS', id: 'tailwindcss', slug: 'tailwindcss', color: '#06B6D4' },
  { name: 'PostgreSQL', id: 'postgresql', slug: 'postgresql', color: '#4169E1' },
  { name: 'MongoDB', id: 'mongodb', slug: 'mongodb', color: '#47A248' },
  { name: 'Redis', id: 'redis', slug: 'redis', color: '#DC382D' },
  { name: 'GraphQL', id: 'graphql', slug: 'graphql', color: '#E10098' },
  { name: 'AWS', id: 'aws', slug: 'amazonwebservices', color: '#FF9900' },
  { name: 'Vercel', id: 'vercel', slug: 'vercel', color: '#000000' },
  { name: 'GitHub', id: 'github', slug: 'github', color: '#181717' },
  { name: 'Git', id: 'git', slug: 'git', color: '#F05032' },
  { name: 'Linux', id: 'linux', slug: 'linux', color: '#FCC624' },
]
