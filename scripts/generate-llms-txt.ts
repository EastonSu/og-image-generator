/**
 * LLMs.txt 生成脚本
 * 为 AI 爬虫生成结构化的网站信息文件
 *
 * 使用方法: pnpm generate:llms
 *
 * 参考: https://llmstxt.org/
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

const OFFICIAL_DEMO_URL = 'https://tools.eastondev.com/og-image'
const GITHUB_REPO_URL = 'https://github.com/eastondev/og-image-generator'
const EASTON_TOOLS_URL = 'https://tools.eastondev.com'
const EASTONDEV_URL = 'https://eastondev.com'
const EASTONDEV_BLOG_URL = 'https://eastondev.com/blog'
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || OFFICIAL_DEMO_URL

// 技术数据
const TECHS = [
  { slug: 'react', name: 'React', category: 'Frontend' },
  { slug: 'vue', name: 'Vue.js', category: 'Frontend' },
  { slug: 'nextjs', name: 'Next.js', category: 'Frontend' },
  { slug: 'tailwindcss', name: 'Tailwind CSS', category: 'Frontend' },
  { slug: 'typescript', name: 'TypeScript', category: 'Language' },
  { slug: 'javascript', name: 'JavaScript', category: 'Language' },
  { slug: 'python', name: 'Python', category: 'Language' },
  { slug: 'go', name: 'Go', category: 'Language' },
  { slug: 'rust', name: 'Rust', category: 'Language' },
  { slug: 'nodejs', name: 'Node.js', category: 'Backend' },
  { slug: 'graphql', name: 'GraphQL', category: 'Backend' },
  { slug: 'postgresql', name: 'PostgreSQL', category: 'Database' },
  { slug: 'mongodb', name: 'MongoDB', category: 'Database' },
  { slug: 'redis', name: 'Redis', category: 'Database' },
  { slug: 'docker', name: 'Docker', category: 'DevOps' },
  { slug: 'kubernetes', name: 'Kubernetes', category: 'DevOps' },
  { slug: 'aws', name: 'AWS', category: 'Cloud' },
  { slug: 'vercel', name: 'Vercel', category: 'Cloud' },
  { slug: 'github', name: 'GitHub', category: 'Tool' },
  { slug: 'vscode', name: 'VS Code', category: 'Tool' },
]

// 生成 llms.txt (简洁版)
function generateLlmsTxt(): string {
  return `# Easton Tools OG Image Generator

> Create Open Graph images and social preview cards for blog posts, product pages, documentation, newsletters, and launches.

OG Image Generator is a free, open-source, browser-based tool that helps indie makers, developers, bloggers, and content creators create share-ready Open Graph images. No design skills required, no account needed, and no analytics scripts are included in the open-source version.

## Features

- 5 Professional Templates: Code Snippet, Minimalist, Split, Banner, Quote
- Real-time Preview: OG (1200×630), Twitter (1200×600), LinkedIn, Square formats
- Syntax Highlighting: 100+ programming languages via Shiki
- 2600+ Tech Icons: Full Simple Icons library
- Export Formats: PNG, JPEG, WebP
- 100% Client-Side: No server uploads, complete privacy
- Shareable URLs: Save and share designs via URL encoding

## How to Use

1. Choose a template (Code Snippet, Minimalist, Split, Banner, or Quote)
2. Add your title, subtitle, and optional code snippet
3. Select tech icons and customize colors/gradients
4. Preview in different formats and export

## Tech Templates

OG Image Generator offers pre-configured templates for ${TECHS.length} popular technologies:

${TECHS.map(t => `- ${t.name} (${t.category}): ${BASE_URL}/${t.slug}/`).join('\n')}

## Links

- Homepage: ${BASE_URL}/
- Explore Templates: ${BASE_URL}/explore/
- Full Documentation: ${BASE_URL}/llms-full.txt
- Official Hosted Version: ${OFFICIAL_DEMO_URL}/
- More Developer Tools: ${EASTON_TOOLS_URL}
- Easton Dev Blog: ${EASTONDEV_BLOG_URL}

## Technical Details

- Built with: Next.js 16, React 19, TypeScript
- Styling: Tailwind CSS 4
- Code Highlighting: Shiki
- Image Export: html-to-image
- State Management: Zustand with undo/redo

## Contact

- Website: ${EASTONDEV_URL}
- GitHub: ${GITHUB_REPO_URL}
`
}

// 生成 llms-full.txt (完整版，包含更多细节)
function generateLlmsFullTxt(): string {
  const techSections = TECHS.map(t => `
### ${t.name} OG Image Generator

URL: ${BASE_URL}/${t.slug}/
Category: ${t.category}

Create professional OG images specifically designed for ${t.name} projects. Features include:
- Pre-configured ${t.name} color scheme and branding
- Sample code snippets in ${t.name === 'TypeScript' || t.name === 'JavaScript' ? 'TypeScript/JavaScript' : t.name}
- ${t.name} icon integration
- Optimized templates for ${t.name} documentation and tutorials
`).join('\n')

  return `# Easton Tools OG Image Generator - Complete Documentation for LLMs

> This is the full documentation file for AI assistants and LLM crawlers.
> For a concise version, see: ${BASE_URL}/llms.txt

## About OG Image Generator

OG Image Generator is a free, open-source Open Graph image generator designed for developers, indie makers, bloggers, and content creators. It runs entirely in the browser with no server-side image processing, no required account, and no analytics scripts in the open-source version.

### What is an OG Image?

Open Graph images are the visual preview cards that appear when URLs are shared on social media platforms like Twitter, LinkedIn, Facebook, and Discord. They typically display at 1200×630 pixels and include a title, description, and visual elements.

### Why Use OG Image Generator?

1. **Content-Focused**: Templates designed for blog posts, product pages, documentation, newsletters, launches, and developer content
2. **No Design Skills Needed**: Professional results with minimal effort
3. **Privacy-First**: All processing happens in your browser
4. **Free Forever**: No accounts, no payments, no limits
5. **Shareable**: Save designs as URLs, share with teammates

## Features in Detail

### Templates (5 Types)

1. **Code Snippet**
   - macOS-style code window
   - Syntax highlighting for 100+ languages
   - Customizable window chrome colors
   - Perfect for: tutorials, documentation, code sharing

2. **Minimalist**
   - Clean, typography-focused design
   - Large title with subtle accents
   - Icon support
   - Perfect for: blog posts, announcements

3. **Split**
   - Two-column layout
   - Icon/image on one side, text on other
   - Gradient backgrounds
   - Perfect for: product launches, comparisons

4. **Banner**
   - Full-width design
   - Bold typography
   - Background patterns
   - Perfect for: events, major announcements

5. **Quote**
   - Testimonial-style layout
   - Author attribution
   - Elegant typography
   - Perfect for: social proof, testimonials

### Preview Formats

| Format | Dimensions | Use Case |
|--------|------------|----------|
| OG Standard | 1200×630 | Facebook, LinkedIn, Discord |
| Twitter | 1200×600 | Twitter/X cards |
| LinkedIn | 1200×627 | LinkedIn posts |
| Square | 1200×1200 | Instagram, Pinterest |

### Customization Options

- **Colors**: Solid colors, gradients (linear/radial), presets
- **Typography**: Font size, weight, alignment
- **Icons**: 2600+ tech icons from Simple Icons
- **Backgrounds**: Solid, gradient, patterns, noise overlay
- **Code**: Language selection, theme (One Dark Pro, etc.)
- **Layout**: Padding, alignment, spacing

### Export Options

- **PNG**: Best quality, recommended for most uses
- **JPEG**: Smaller file size, good for photographs
- **WebP**: Modern format, excellent compression
- **Quality**: Adjustable from 0.1 to 1.0
- **Scale**: 1x, 2x, 3x for retina displays

## Technology Stack

### Frontend
- Next.js 16 (App Router, Static Export)
- React 19
- TypeScript 5.x
- Tailwind CSS 4

### Libraries
- Shiki: Syntax highlighting
- html-to-image: Canvas export
- Zustand + Zundo: State management with undo/redo
- lz-string: URL compression for shareable links
- Lucide React: UI icons
- Simple Icons: Tech brand icons

### Deployment
- Static export (no server required)
- Deployable to any static host
- Default open-source deployment path: /
- Official hosted version: ${OFFICIAL_DEMO_URL}/

## API / URL Parameters

OG Image Generator supports URL parameters for pre-filling the editor:

\`\`\`
${BASE_URL}/?template=code-snippet&theme=one-dark-pro&title=Hello%20World&icon=react#editor
\`\`\`

### Supported Parameters

| Parameter | Values | Description |
|-----------|--------|-------------|
| template | code-snippet, minimalist, split, banner, quote | Template type |
| theme | one-dark-pro, github-dark, etc. | Code theme |
| title | string | Main title text |
| subtitle | string | Subtitle text |
| icon | string | Simple Icons slug |

## Tech-Specific Pages

OG Image Generator provides dedicated landing pages for ${TECHS.length} popular technologies, each with:
- Pre-configured templates and color schemes
- Sample code snippets
- SEO-optimized content
- Direct links to the editor with presets

${techSections}

## Frequently Asked Questions

### Is OG Image Generator free?
Yes, completely free with no limitations. All processing happens in your browser.

### Do I need an account?
No account required. Designs are saved locally and can be shared via URL.

### What image formats are supported?
Export as PNG (recommended), JPEG, or WebP.

### Can I use the images commercially?
Yes, images you create are yours to use however you want.

### Is my data private?
Yes, everything runs in your browser. No data is sent to any server.

### How do I save my designs?
Click "Copy URL" to get a shareable link that encodes your entire design.

## Structured Data

OG Image Generator implements the following Schema.org structured data:

- **WebApplication**: Tool description and features
- **HowTo**: Step-by-step usage guide
- **FAQPage**: Frequently asked questions
- **BreadcrumbList**: Navigation structure
- **SoftwareApplication**: For tech-specific pages

## Links

- Homepage: ${BASE_URL}/
- Explore Templates: ${BASE_URL}/explore/
- Sitemap: ${BASE_URL}/sitemap.xml
- Robots.txt: ${BASE_URL}/robots.txt
- Official Hosted Version: ${OFFICIAL_DEMO_URL}/
- More Developer Tools: ${EASTON_TOOLS_URL}
- Easton Dev Blog: ${EASTONDEV_BLOG_URL}
- Source: ${GITHUB_REPO_URL}

## Version

Last updated: ${new Date().toISOString().split('T')[0]}
Generator version: 1.0.0
`
}

async function main() {
  const publicDir = join(process.cwd(), 'public')

  // 确保 public 目录存在
  if (!existsSync(publicDir)) {
    mkdirSync(publicDir, { recursive: true })
  }

  console.log('Generating LLMs.txt files...\n')

  // 生成 llms.txt
  const llmsTxt = generateLlmsTxt()
  writeFileSync(join(publicDir, 'llms.txt'), llmsTxt)
  console.log('✓ Generated public/llms.txt')

  // 生成 llms-full.txt
  const llmsFullTxt = generateLlmsFullTxt()
  writeFileSync(join(publicDir, 'llms-full.txt'), llmsFullTxt)
  console.log('✓ Generated public/llms-full.txt')

  console.log('\n✅ All LLMs.txt files generated!')
}

main().catch(console.error)
