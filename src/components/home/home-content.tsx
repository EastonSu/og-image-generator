'use client'

import Link from 'next/link'
import {
  Sparkles,
  ArrowRight,
  Layers,
  Eye,
  Code,
  Download,
  Palette,
  Zap,
  MousePointer,
  Share2,
  ChevronDown
} from 'lucide-react'
import { useState } from 'react'
import { SiteFooter, SiteHeader } from '@/components/layout/site-chrome'

// 热门技术
const POPULAR_TECHS = [
  { slug: 'react', name: 'React', color: '#61DAFB' },
  { slug: 'typescript', name: 'TypeScript', color: '#3178C6' },
  { slug: 'nextjs', name: 'Next.js', color: '#000000' },
  { slug: 'python', name: 'Python', color: '#3776AB' },
  { slug: 'docker', name: 'Docker', color: '#2496ED' },
  { slug: 'nodejs', name: 'Node.js', color: '#339933' },
]

// 功能特性
const FEATURES = [
  {
    icon: Layers,
    title: '5 Professional Templates',
    description: 'Code Snippet, Minimalist, Split, Banner, and Quote templates designed for developers.',
  },
  {
    icon: Eye,
    title: 'Real-time Preview',
    description: 'See your changes instantly with support for OG, Twitter, LinkedIn, and Square formats.',
  },
  {
    icon: Code,
    title: 'Syntax Highlighting',
    description: 'Beautiful code display with Shiki supporting 100+ programming languages.',
  },
  {
    icon: Download,
    title: 'One-Click Export',
    description: 'Export as PNG, JPEG, or WebP in seconds. No watermarks, no signup required.',
  },
  {
    icon: Palette,
    title: '2600+ Tech Icons',
    description: 'Access Simple Icons library with all popular tech logos and brand icons.',
  },
  {
    icon: Zap,
    title: '100% Client-Side',
    description: 'All processing happens in your browser. No uploads, no server, complete privacy.',
  },
]

// 使用步骤
const HOW_TO_STEPS = [
  {
    step: 1,
    title: 'Choose a Template',
    description: 'Select from 5 professional templates: Code Snippet for showcasing code, Minimalist for clean designs, Split for two-column layouts, Banner for announcements, or Quote for testimonials.',
  },
  {
    step: 2,
    title: 'Customize Content',
    description: 'Add your title, subtitle, and optional code snippet. Choose from 2600+ tech icons to represent your project or technology stack.',
  },
  {
    step: 3,
    title: 'Style Your Design',
    description: 'Pick colors, gradients, and background patterns. Adjust layout, spacing, and typography to match your brand.',
  },
  {
    step: 4,
    title: 'Export & Share',
    description: 'Download your image as PNG, JPEG, or WebP. Copy the shareable URL to save your design and share with others.',
  },
]

// FAQ 数据
const FAQS = [
  {
    question: 'What is an OG Image?',
    answer: 'Open Graph (OG) images are the visual preview cards that appear when you share a URL on social media platforms like Twitter, LinkedIn, Facebook, and Discord. They typically display a title, description, and visual elements that make your content stand out in feeds. The recommended size is 1200×630 pixels.',
  },
  {
    question: 'Is OG Image Generator free to use?',
    answer: 'Yes. OG Image Generator is free to use, browser-based, and does not require an account. All image processing happens locally in your browser.',
  },
  {
    question: 'What image formats are supported?',
    answer: 'You can export Open Graph images as PNG, JPEG, or WebP. PNG is best for crisp text, JPEG is useful for photo-heavy cards, and WebP gives strong compression.',
  },
  {
    question: 'What are the recommended OG image dimensions?',
    answer: 'The recommended dimensions vary by platform: 1200×630 pixels for standard Open Graph cards (Facebook, LinkedIn), 1200×600 for Twitter cards, and 1200×1200 for square formats. OG Image Generator supports all these formats and lets you preview how your image will look on each platform.',
  },
  {
    question: 'Do I need design skills to use OG Image Generator?',
    answer: 'No design skills are required. Choose a template, add your title and subtitle, customize the style, and export a social preview image in seconds.',
  },
  {
    question: 'Can I save my designs?',
    answer: 'Yes! OG Image Generator automatically saves your work to your browser\'s local storage. You can also copy a shareable URL that encodes your entire design, allowing you to share it with others or bookmark it for later. Your recent designs are saved in the history panel.',
  },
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

export function HomeContent() {
  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <SiteHeader />

      {/* Hero Section */}
      <section
        style={{
          padding: '80px 24px 56px',
          background:
            'radial-gradient(circle at 12% 8%, rgba(204, 120, 92, 0.12), transparent 30%), radial-gradient(circle at 86% 16%, rgba(93, 184, 166, 0.1), transparent 32%)',
          borderBottom: '1px solid var(--color-border)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '6px 14px',
            borderRadius: '999px',
            backgroundColor: 'rgba(204, 120, 92, 0.14)',
            color: 'var(--color-primary-hover)',
            fontSize: '12px',
            fontWeight: 700,
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}
        >
          Free browser tool, no signup required
        </div>
        <h1
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 'clamp(42px, 7vw, 78px)',
            fontWeight: 500,
            color: 'var(--color-text-primary)',
            marginBottom: '20px',
            lineHeight: 1.03,
            letterSpacing: 0,
          }}
        >
          OG Image Generator for Developers
        </h1>
        <p
          style={{
            fontSize: '18px',
            color: 'var(--color-text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 24px',
            lineHeight: 1.6,
          }}
        >
          Create professional social sharing cards for your tech content in 30 seconds.
          Support for 20+ programming languages and frameworks. No design skills required.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/editor"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 24px',
              backgroundColor: 'var(--color-primary)',
              color: '#fff',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '16px',
              textDecoration: 'none',
              boxShadow: '0 14px 30px rgba(204, 120, 92, 0.18)',
            }}
          >
            <MousePointer size={20} />
            Start Creating
          </Link>
          <Link
            href="/explore"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 24px',
              backgroundColor: 'var(--color-bg-primary)',
              color: 'var(--color-text-primary)',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '16px',
              textDecoration: 'none',
              border: '1px solid var(--color-border)',
            }}
          >
            Browse Templates
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '32px',
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 500,
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            Why Developers Choose This OG Image Generator
          </h2>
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
            Everything you need to create stunning social cards, built with developers in mind.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '24px',
            }}
          >
            {FEATURES.map((feature) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={feature.title}
                  style={{
                    padding: '24px',
                    backgroundColor: 'var(--color-bg-secondary)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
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
                      marginBottom: '16px',
                    }}
                  >
                    <IconComponent size={24} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <h3
                    style={{
                      fontSize: '18px',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                      marginBottom: '8px',
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.6,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How To Section */}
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
              fontSize: '32px',
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 500,
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            How to Create Your OG Image
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '48px',
            }}
          >
            Create professional social cards in 4 simple steps. No account required.
          </p>

          <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {HOW_TO_STEPS.map((item) => (
              <li
                key={item.step}
                style={{
                  display: 'flex',
                  gap: '24px',
                  marginBottom: '32px',
                  alignItems: 'flex-start',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(204, 120, 92, 0.18)',
                    color: 'var(--color-primary-hover)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '18px',
                    flexShrink: 0,
                  }}
                >
                  {item.step}
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '18px',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                      marginBottom: '8px',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '15px',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.7,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Popular Techs Section */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '28px',
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 500,
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            Popular Tech Templates
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '32px',
            }}
          >
            Quick-start templates for popular programming languages and frameworks.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            {POPULAR_TECHS.map((tech) => (
              <Link
                key={tech.slug}
                href={`/${tech.slug}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  backgroundColor: 'var(--color-bg-secondary)',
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
              View All 20+ Templates
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* What is OG Image Section */}
      <section
        style={{
          padding: '60px 24px',
          backgroundColor: 'var(--color-bg-secondary)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '28px',
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 500,
              color: 'var(--color-text-primary)',
              marginBottom: '20px',
            }}
          >
            What is an OG Image?
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.8,
              marginBottom: '24px',
            }}
          >
            <strong style={{ color: 'var(--color-text-primary)' }}>Open Graph (OG) images</strong> are
            the visual preview cards that appear when a URL is shared on social media platforms.
            Defined by the <a href="https://ogp.me/" target="_blank" rel="noopener" style={{ color: 'var(--color-primary)' }}>Open Graph Protocol</a>,
            these images help content stand out in crowded social feeds by providing a visual summary
            of the linked page.
          </p>

          <h3
            style={{
              fontSize: '20px',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: '16px',
            }}
          >
            Key Benefits of OG Images
          </h3>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: '0 0 24px 0',
            }}
          >
            {[
              { title: 'Increased Click-through Rates', desc: 'Posts with custom images receive 2-3x more engagement than those without.' },
              { title: 'Brand Recognition', desc: 'Consistent visual style builds recognition across platforms.' },
              { title: 'Professional Appearance', desc: 'Custom images look more credible than auto-generated previews.' },
              { title: 'SEO Value', desc: 'Rich previews can improve search appearance in Google and other engines.' },
            ].map((item) => (
              <li
                key={item.title}
                style={{
                  display: 'flex',
                  gap: '12px',
                  marginBottom: '12px',
                  alignItems: 'flex-start',
                }}
              >
                <Share2 size={18} style={{ color: 'var(--color-primary)', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <strong style={{ color: 'var(--color-text-primary)' }}>{item.title}:</strong>{' '}
                  <span style={{ color: 'var(--color-text-secondary)' }}>{item.desc}</span>
                </div>
              </li>
            ))}
          </ul>

          <h3
            style={{
              fontSize: '20px',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: '16px',
            }}
          >
            Recommended Dimensions
          </h3>
          <div
            style={{
              backgroundColor: 'var(--color-bg-primary)',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
            }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Platform</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Dimensions</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Aspect Ratio</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { platform: 'Open Graph (Facebook, LinkedIn)', dimensions: '1200 × 630 px', ratio: '1.91:1' },
                  { platform: 'Twitter', dimensions: '1200 × 600 px', ratio: '2:1' },
                  { platform: 'Square (Instagram, Pinterest)', dimensions: '1200 × 1200 px', ratio: '1:1' },
                ].map((row, i) => (
                  <tr key={row.platform} style={{ borderTop: i > 0 ? '1px solid var(--color-border)' : undefined }}>
                    <td style={{ padding: '12px 16px', fontSize: '14px', color: 'var(--color-text-secondary)' }}>{row.platform}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', color: 'var(--color-text-primary)', fontFamily: 'var(--font-mono)' }}>{row.dimensions}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', color: 'var(--color-text-muted)' }}>{row.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '32px',
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 500,
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            Frequently Asked Questions
          </h2>
          <p
            style={{
              fontSize: '16px',
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              marginBottom: '40px',
            }}
          >
            Everything you need to know about creating Open Graph images and social preview cards.
          </p>

          <div>
            {FAQS.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          padding: '80px 24px',
          background: 'linear-gradient(135deg, rgba(204, 120, 92, 0.14) 0%, rgba(232, 165, 90, 0.08) 100%)',
          textAlign: 'center',
          borderTop: '1px solid var(--color-border)',
        }}
      >
        <h2
          style={{
            fontSize: '32px',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 500,
            color: 'var(--color-text-primary)',
            marginBottom: '16px',
          }}
        >
          Ready to Create Your OG Image?
        </h2>
        <p
          style={{
            fontSize: '18px',
            color: 'var(--color-text-secondary)',
            marginBottom: '32px',
            maxWidth: '500px',
            margin: '0 auto 32px',
          }}
        >
          Join thousands of developers creating beautiful social cards. Free, no signup required.
        </p>
        <Link
          href="/editor"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '16px 32px',
            backgroundColor: 'var(--color-primary)',
            color: '#fff',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '18px',
            textDecoration: 'none',
          }}
        >
          <Sparkles size={20} />
          Start Creating Now
        </Link>
      </section>

      <SiteFooter />
    </div>
  )
}

// 导出 FAQ 数据供 Schema 使用
export const HOME_FAQS = FAQS
export const HOW_TO_DATA = HOW_TO_STEPS
