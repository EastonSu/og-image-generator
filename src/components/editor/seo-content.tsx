'use client'

import Link from 'next/link'
import {
  Sparkles,
  ArrowRight,
  ChevronDown,
  Wrench,
  Lightbulb,
  Target,
  FileCode,
  Palette,
  Layout,
  Type,
  Image,
  Share,
  Keyboard,
} from 'lucide-react'
import { useState } from 'react'
import { SiteFooter } from '@/components/layout/site-chrome'
import { EASTONDEV_BLOG_URL, EASTON_TOOLS_URL } from '@/lib/site'

// 编辑器使用技巧 - 独特内容
const EDITOR_TIPS = [
  {
    icon: Keyboard,
    title: 'Keyboard Shortcuts',
    description: 'Press Ctrl/Cmd + S to quick save, Ctrl/Cmd + E to export. Use arrow keys to fine-tune element positions.',
  },
  {
    icon: FileCode,
    title: 'Code Snippet Best Practices',
    description: 'Keep code snippets under 15 lines for readability. Use meaningful variable names that showcase your coding style.',
  },
  {
    icon: Palette,
    title: 'Color Harmony Tips',
    description: 'Use contrasting colors for text and background. Stick to 2-3 colors maximum for a professional look.',
  },
  {
    icon: Type,
    title: 'Typography Guidelines',
    description: 'Main title: 48-72px, Subtitle: 24-32px. Keep text concise - aim for 5-8 words in the title.',
  },
  {
    icon: Layout,
    title: 'Layout Optimization',
    description: 'Leave breathing room around elements. The "safe zone" is 50px from edges to avoid cropping on some platforms.',
  },
  {
    icon: Image,
    title: 'Export Settings',
    description: 'Use PNG for sharp text, JPEG for photo backgrounds (smaller file), WebP for best compression with quality.',
  },
]

// 模板使用场景 - 独特内容
const TEMPLATE_USE_CASES = [
  {
    template: 'Code Snippet',
    useCases: [
      'Sharing a clever algorithm solution',
      'Promoting your npm package with code example',
      'Tutorial article headers showing code output',
      'GitHub repository social preview',
    ],
  },
  {
    template: 'Minimalist',
    useCases: [
      'Blog post announcements',
      'Product launch teasers',
      'Conference talk promotions',
      'Newsletter header images',
    ],
  },
  {
    template: 'Split Layout',
    useCases: [
      'Before/after comparisons',
      'Feature highlights with icon',
      'Course or ebook promotions',
      'Tool or framework introductions',
    ],
  },
  {
    template: 'Banner',
    useCases: [
      'Major version releases',
      'Event announcements',
      'Sale or discount promotions',
      'Community milestones',
    ],
  },
  {
    template: 'Quote',
    useCases: [
      'Testimonial cards',
      'Inspirational developer quotes',
      'Code review feedback highlights',
      'User success stories',
    ],
  },
]

// 平台优化指南 - 独特内容
const PLATFORM_GUIDES = [
  {
    platform: 'Twitter/X',
    tips: [
      'Use high contrast colors - Twitter compresses images',
      'Text should be readable at 50% size',
      'Avoid text in the bottom 60px (gets cropped in feeds)',
      'Best format: 1200×600px (2:1 ratio)',
    ],
  },
  {
    platform: 'LinkedIn',
    tips: [
      'Professional, clean designs work best',
      'Include your name or brand logo',
      'Use business-appropriate colors',
      'Best format: 1200×630px (1.91:1 ratio)',
    ],
  },
  {
    platform: 'GitHub',
    tips: [
      'Show your tech stack icons',
      'Include repo name prominently',
      'Dark themes match GitHub\'s UI well',
      'Best format: 1280×640px',
    ],
  },
  {
    platform: 'Discord',
    tips: [
      'Vibrant colors stand out in chat',
      'Larger text for embed previews',
      'Consider dark mode visibility',
      'Best format: 1200×630px',
    ],
  },
]

// 高级技巧 FAQ - 独特内容
const ADVANCED_FAQS = [
  {
    question: 'How do I create a consistent brand style across multiple OG images?',
    answer: 'Use the Presets feature to save your brand colors, fonts, and layout preferences. You can create multiple presets for different content types (blog posts, tutorials, announcements) while maintaining brand consistency. Export presets as shareable URLs to use across your team.',
  },
  {
    question: 'What\'s the best way to showcase code in my OG image?',
    answer: 'Select the Code Snippet or Terminal template. Keep code under 12-15 lines for readability. Choose a syntax highlighting theme that matches your brand. For dark themes, use VSCode Dark+ or Dracula. For light themes, GitHub Light works well. Ensure sufficient contrast between code and background.',
  },
  {
    question: 'How can I make my OG image load faster?',
    answer: 'Export as WebP format for 25-35% smaller file sizes compared to PNG with similar quality. Keep dimensions at 1200×630 (don\'t upscale). Use solid color backgrounds instead of complex gradients when possible. Avoid embedding high-resolution photos.',
  },
  {
    question: 'Can I batch create OG images for multiple blog posts?',
    answer: 'While OG Image Generator doesn\'t have batch export, you can use URL parameters to automate. Save your base design, then modify the URL parameters (title, subtitle, icon) programmatically. Each unique URL generates a unique design that you can screenshot or export.',
  },
  {
    question: 'How do I ensure my OG image looks good on all platforms?',
    answer: 'Use the Preview feature to check how your image appears on Twitter, LinkedIn, and Facebook before exporting. Keep important content in the center 80% of the image. Test with the Square (1200×1200) format for Instagram and Pinterest compatibility.',
  },
  {
    question: 'What makes an OG image "click-worthy"?',
    answer: 'Strong visual hierarchy with clear title, relevant tech icon, and contrasting colors. Include a value proposition or curiosity hook. Use numbers when possible ("5 Tips", "2024 Guide"). Avoid generic stock photo looks - developer audiences prefer authentic, tech-focused designs.',
  },
]

// 热门技术快捷入口
const QUICK_TEMPLATES = [
  { slug: 'react', name: 'React', color: '#61DAFB' },
  { slug: 'typescript', name: 'TypeScript', color: '#3178C6' },
  { slug: 'python', name: 'Python', color: '#3776AB' },
  { slug: 'nextjs', name: 'Next.js', color: '#000000' },
  { slug: 'docker', name: 'Docker', color: '#2496ED' },
  { slug: 'nodejs', name: 'Node.js', color: '#339933' },
]

// FAQ 项组件
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      style={{
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '20px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span
          style={{
            fontSize: '16px',
            fontWeight: 500,
            color: 'var(--color-text-primary)',
          }}
        >
          {question}
        </span>
        <ChevronDown
          size={20}
          style={{
            color: 'var(--color-text-muted)',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
            transition: 'transform 0.2s',
            flexShrink: 0,
            marginLeft: '16px',
          }}
        />
      </button>
      {isOpen && (
        <div
          style={{
            paddingBottom: '20px',
            fontSize: '15px',
            lineHeight: 1.7,
            color: 'var(--color-text-secondary)',
          }}
        >
          {answer}
        </div>
      )}
    </div>
  )
}

export function EditorSEOContent() {
  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* Editor Tips Section */}
      <section
        style={{
          padding: '80px 24px',
          backgroundColor: 'var(--color-bg-secondary)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', marginBottom: '12px' }}>
            <Lightbulb size={28} style={{ color: 'var(--color-primary)' }} />
            <h2
              style={{
                fontSize: '32px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                textAlign: 'center',
              }}
            >
              Editor Tips & Tricks
            </h2>
          </div>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '48px',
              maxWidth: '600px',
              margin: '0 auto 48px',
            }}
          >
            Master these techniques to create professional OG images faster.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '20px',
            }}
          >
            {EDITOR_TIPS.map((tip) => {
              const IconComponent = tip.icon
              return (
                <div
                  key={tip.title}
                  style={{
                    padding: '24px',
                    backgroundColor: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <IconComponent size={20} style={{ color: 'var(--color-primary)' }} />
                    <h3
                      style={{
                        fontSize: '16px',
                        fontWeight: 600,
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      {tip.title}
                    </h3>
                  </div>
                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.6,
                    }}
                  >
                    {tip.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Template Use Cases Section */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', marginBottom: '12px' }}>
            <Target size={28} style={{ color: 'var(--color-primary)' }} />
            <h2
              style={{
                fontSize: '32px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                textAlign: 'center',
              }}
            >
              When to Use Each Template
            </h2>
          </div>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '48px',
              maxWidth: '600px',
              margin: '0 auto 48px',
            }}
          >
            Choose the right template for your content type to maximize engagement.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {TEMPLATE_USE_CASES.map((item) => (
              <div
                key={item.template}
                style={{
                  padding: '24px',
                  backgroundColor: 'var(--color-bg-secondary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                }}
              >
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '16px',
                  }}
                >
                  {item.template} Template
                </h3>
                <ul
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '8px',
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {item.useCases.map((useCase) => (
                    <li
                      key={useCase}
                      style={{
                        fontSize: '14px',
                        color: 'var(--color-text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <span style={{ color: 'var(--color-primary)' }}>→</span>
                      {useCase}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Optimization Guide */}
      <section
        style={{
          padding: '80px 24px',
          backgroundColor: 'var(--color-bg-secondary)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', marginBottom: '12px' }}>
            <Share size={28} style={{ color: 'var(--color-primary)' }} />
            <h2
              style={{
                fontSize: '32px',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                textAlign: 'center',
              }}
            >
              Platform-Specific Optimization
            </h2>
          </div>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '48px',
              maxWidth: '600px',
              margin: '0 auto 48px',
            }}
          >
            Optimize your OG images for each social platform&apos;s unique requirements.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            {PLATFORM_GUIDES.map((guide) => (
              <div
                key={guide.platform}
                style={{
                  padding: '24px',
                  backgroundColor: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                }}
              >
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '16px',
                  }}
                >
                  {guide.platform}
                </h3>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  {guide.tips.map((tip) => (
                    <li
                      key={tip}
                      style={{
                        fontSize: '14px',
                        color: 'var(--color-text-secondary)',
                        lineHeight: 1.5,
                        paddingLeft: '16px',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          left: 0,
                          color: 'var(--color-primary)',
                        }}
                      >
                        •
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced FAQ Section */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '32px',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            Advanced Tips & FAQ
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '40px',
            }}
          >
            Pro techniques to take your OG images to the next level.
          </p>

          <div>
            {ADVANCED_FAQS.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start Templates */}
      <section
        style={{
          padding: '60px 24px',
          backgroundColor: 'var(--color-bg-secondary)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            Quick Start with Tech Templates
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '32px',
            }}
          >
            Jump-start your design with pre-configured templates for popular technologies.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            {QUICK_TEMPLATES.map((tech) => (
              <Link
                key={tech.slug}
                href={`/${tech.slug}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  backgroundColor: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s',
                }}
              >
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: tech.color,
                  }}
                />
                <span
                  style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {tech.name}
                </span>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link
              href="/explore"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '15px',
                fontWeight: 500,
                color: 'var(--color-primary)',
                textDecoration: 'none',
              }}
            >
              Browse All Templates
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Other Tools */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            More Developer Tools
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '32px',
            }}
          >
            Explore our other free tools built for developers.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            <a
              href={EASTON_TOOLS_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px 24px',
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border)',
                borderRadius: '12px',
                textDecoration: 'none',
                transition: 'border-color 0.2s',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: '#2496ED20',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Wrench size={24} style={{ color: '#2496ED' }} />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '4px',
                  }}
                >
                  Easton Tools
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  Explore more free developer utilities
                </p>
              </div>
            </a>

            <a
              href={EASTONDEV_BLOG_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px 24px',
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border)',
                borderRadius: '12px',
                textDecoration: 'none',
                transition: 'border-color 0.2s',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--color-primary)15',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Sparkles size={24} style={{ color: 'var(--color-primary)' }} />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '4px',
                  }}
                >
                  Easton Dev Blog
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  Read build notes and developer articles
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
