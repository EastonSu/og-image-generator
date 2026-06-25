/**
 * OG 图像生成脚本
 * 使用 satori 生成 SVG，然后转换为 PNG
 *
 * 使用方法: pnpm generate:og
 */

import satori from 'satori'
import type { Font, SatoriOptions } from 'satori'
import type { ReactNode } from 'react'
import { Resvg } from '@resvg/resvg-js'
import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

const WIDTH = 1200
const HEIGHT = 630

// 获取字体 - 使用 Google Fonts API
async function loadFont() {
  // Inter Regular
  const fontRegularUrl = 'https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-400-normal.woff'
  // Inter Bold
  const fontBoldUrl = 'https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.8/files/inter-latin-700-normal.woff'

  const [fontData, fontBoldData] = await Promise.all([
    fetch(fontRegularUrl).then(res => res.arrayBuffer()),
    fetch(fontBoldUrl).then(res => res.arrayBuffer()),
  ])

  return [
    { name: 'Inter', data: fontData, weight: 400 as const, style: 'normal' as const },
    { name: 'Inter', data: fontBoldData, weight: 700 as const, style: 'normal' as const },
  ]
}

// 首页 OG 图像
function HomeOG() {
  return {
    type: 'div',
    props: {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0a0a0f 0%, #12121a 50%, #1a1a24 100%)',
        padding: '60px',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '32px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                  children: {
                    type: 'span',
                    props: {
                      style: { fontSize: '32px', color: '#fff' },
                      children: '✨'
                    }
                  }
                }
              },
              {
                type: 'span',
                props: {
                  style: {
                    fontSize: '36px',
                    fontWeight: 700,
                    color: '#f8fafc',
                  },
                  children: 'OG Image Generator'
                }
              }
            ]
          }
        },
        {
          type: 'h1',
          props: {
            style: {
              fontSize: '56px',
              fontWeight: 700,
              color: '#f8fafc',
              textAlign: 'center',
              margin: 0,
              marginBottom: '24px',
              lineHeight: 1.2,
            },
            children: 'OG Image Generator for Developers'
          }
        },
        {
          type: 'p',
          props: {
            style: {
              fontSize: '24px',
              color: '#94a3b8',
              textAlign: 'center',
              margin: 0,
              maxWidth: '800px',
            },
            children: 'Create professional social sharing cards in 30 seconds. 5 templates, 2600+ tech icons, syntax highlighting.'
          }
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              gap: '12px',
              marginTop: '40px',
            },
            children: ['React', 'TypeScript', 'Python', 'Docker', 'Node.js'].map(tech => ({
              type: 'span',
              props: {
                style: {
                  padding: '8px 16px',
                  backgroundColor: 'rgba(139, 92, 246, 0.2)',
                  borderRadius: '8px',
                  fontSize: '16px',
                  color: '#c4b5fd',
                },
                children: tech
              }
            }))
          }
        }
      ]
    }
  }
}

// 探索页 OG 图像
function ExploreOG() {
  return {
    type: 'div',
    props: {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0a0a0f 0%, #12121a 50%, #1a1a24 100%)',
        padding: '60px',
      },
      children: [
        {
          type: 'h1',
          props: {
            style: {
              fontSize: '56px',
              fontWeight: 700,
              color: '#f8fafc',
              textAlign: 'center',
              margin: 0,
              marginBottom: '24px',
            },
            children: 'Explore Tech Templates'
          }
        },
        {
          type: 'p',
          props: {
            style: {
              fontSize: '24px',
              color: '#94a3b8',
              textAlign: 'center',
              margin: 0,
              marginBottom: '48px',
            },
            children: '20+ templates for popular programming languages and frameworks'
          }
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              justifyContent: 'center',
              maxWidth: '900px',
            },
            children: [
              { name: 'React', color: '#61DAFB' },
              { name: 'TypeScript', color: '#3178C6' },
              { name: 'Python', color: '#3776AB' },
              { name: 'Go', color: '#00ADD8' },
              { name: 'Docker', color: '#2496ED' },
              { name: 'Node.js', color: '#339933' },
            ].map(tech => ({
              type: 'div',
              props: {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                },
                children: [
                  {
                    type: 'div',
                    props: {
                      style: {
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: tech.color,
                      }
                    }
                  },
                  {
                    type: 'span',
                    props: {
                      style: {
                        fontSize: '18px',
                        fontWeight: 500,
                        color: '#f8fafc',
                      },
                      children: tech.name
                    }
                  }
                ]
              }
            }))
          }
        }
      ]
    }
  }
}

// 技术页 OG 图像
function TechOG(name: string, color: string, tagline: string) {
  return {
    type: 'div',
    props: {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, #0a0a0f 0%, ${color}15 50%, #0a0a0f 100%)`,
        padding: '60px',
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              width: '100px',
              height: '100px',
              borderRadius: '24px',
              backgroundColor: `${color}25`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '32px',
              border: `2px solid ${color}40`,
            },
            children: {
              type: 'span',
              props: {
                style: {
                  fontSize: '48px',
                  fontWeight: 700,
                  color: color,
                },
                children: name.charAt(0).toUpperCase()
              }
            }
          }
        },
        {
          type: 'h1',
          props: {
            style: {
              fontSize: '52px',
              fontWeight: 700,
              color: '#f8fafc',
              textAlign: 'center',
              margin: 0,
              marginBottom: '16px',
            },
            children: `${name} OG Image Generator`
          }
        },
        {
          type: 'p',
          props: {
            style: {
              fontSize: '24px',
              color: '#94a3b8',
              textAlign: 'center',
              margin: 0,
              maxWidth: '700px',
            },
            children: tagline
          }
        },
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginTop: '48px',
              padding: '12px 24px',
              backgroundColor: color,
              borderRadius: '12px',
            },
            children: [
              {
                type: 'span',
                props: {
                  style: {
                    fontSize: '18px',
                    fontWeight: 600,
                    color: '#fff',
                  },
                  children: 'Create Now on OG Image Generator'
                }
              }
            ]
          }
        }
      ]
    }
  }
}

// 技术数据
const TECHS = [
  { slug: 'react', name: 'React', color: '#61DAFB', tagline: 'Create stunning social cards for React projects, libraries, and tutorials' },
  { slug: 'vue', name: 'Vue.js', color: '#4FC08D', tagline: 'Design beautiful OG images for Vue.js components and applications' },
  { slug: 'nextjs', name: 'Next.js', color: '#000000', tagline: 'Generate professional preview cards for Next.js projects' },
  { slug: 'tailwindcss', name: 'Tailwind CSS', color: '#06B6D4', tagline: 'Create eye-catching social cards for Tailwind CSS projects' },
  { slug: 'typescript', name: 'TypeScript', color: '#3178C6', tagline: 'Design professional OG images for TypeScript libraries and tools' },
  { slug: 'javascript', name: 'JavaScript', color: '#F7DF1E', tagline: 'Generate social preview cards for JavaScript projects' },
  { slug: 'python', name: 'Python', color: '#3776AB', tagline: 'Create beautiful OG images for Python packages and tutorials' },
  { slug: 'go', name: 'Go', color: '#00ADD8', tagline: 'Design professional social cards for Go libraries and CLIs' },
  { slug: 'rust', name: 'Rust', color: '#CE422B', tagline: 'Generate stunning preview images for Rust crates and projects' },
  { slug: 'nodejs', name: 'Node.js', color: '#339933', tagline: 'Create OG images for Node.js packages and backend projects' },
  { slug: 'graphql', name: 'GraphQL', color: '#E10098', tagline: 'Design beautiful social cards for GraphQL APIs and schemas' },
  { slug: 'postgresql', name: 'PostgreSQL', color: '#4169E1', tagline: 'Generate preview cards for PostgreSQL tutorials and tools' },
  { slug: 'mongodb', name: 'MongoDB', color: '#47A248', tagline: 'Create OG images for MongoDB database projects' },
  { slug: 'redis', name: 'Redis', color: '#DC382D', tagline: 'Design social cards for Redis caching solutions' },
  { slug: 'docker', name: 'Docker', color: '#2496ED', tagline: 'Generate beautiful OG images for Docker containers and configs' },
  { slug: 'kubernetes', name: 'Kubernetes', color: '#326CE5', tagline: 'Create professional cards for K8s deployments and tutorials' },
  { slug: 'aws', name: 'AWS', color: '#FF9900', tagline: 'Design OG images for AWS cloud solutions and architectures' },
  { slug: 'vercel', name: 'Vercel', color: '#000000', tagline: 'Generate preview cards for Vercel deployments and templates' },
  { slug: 'github', name: 'GitHub', color: '#181717', tagline: 'Create stunning social cards for GitHub repositories' },
  { slug: 'vscode', name: 'VS Code', color: '#007ACC', tagline: 'Design OG images for VS Code extensions and themes' },
]

interface SatoriObjectNode {
  type: string
  props?: Record<string, unknown>
}

type SatoriElement = ReactNode | SatoriObjectNode

async function generateImage(element: SatoriElement, filename: string, fonts: Font[]) {
  console.log(`Generating ${filename}...`)

  const svg = await satori(element as ReactNode, {
    width: WIDTH,
    height: HEIGHT,
    fonts: fonts as SatoriOptions['fonts'],
  })

  const resvg = new Resvg(svg, {
    fitTo: {
      mode: 'width',
      value: WIDTH,
    },
  })

  const pngData = resvg.render()
  const pngBuffer = pngData.asPng()

  writeFileSync(filename, pngBuffer)
  console.log(`✓ Generated ${filename}`)
}

async function main() {
  const outputDir = join(process.cwd(), 'public', 'og')

  // 确保输出目录存在
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true })
  }

  console.log('Loading fonts...')
  const fonts = await loadFont()

  console.log('\nGenerating OG images...\n')

  // 生成首页 OG
  await generateImage(HomeOG(), join(outputDir, 'home.png'), fonts)

  // 生成探索页 OG
  await generateImage(ExploreOG(), join(outputDir, 'explore.png'), fonts)

  // 生成技术页 OG
  for (const tech of TECHS) {
    await generateImage(
      TechOG(tech.name, tech.color, tech.tagline),
      join(outputDir, `${tech.slug}.png`),
      fonts
    )
  }

  console.log(`\n✅ All OG images generated in ${outputDir}`)
}

main().catch(console.error)
