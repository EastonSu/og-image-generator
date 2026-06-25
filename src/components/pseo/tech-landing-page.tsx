'use client'

import Link from 'next/link'
import type { TechStackPage } from '@/types/pseo'
import {
  FileText,
  Package,
  GraduationCap,
  Share2,
  BookOpen,
  Server,
  Layers,
  Users,
  Code,
  Library,
  ArrowRightLeft,
  CheckCircle,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Sparkles,
  Home,
} from 'lucide-react'
import { useState } from 'react'
import { SiteFooter, SiteHeader } from '@/components/layout/site-chrome'

// 图标映射
const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  FileText,
  Package,
  GraduationCap,
  Share2,
  BookOpen,
  Server,
  Layers,
  Users,
  Code,
  Library,
  ArrowRightLeft,
  CheckCircle,
}

interface TechLandingPageProps {
  data: TechStackPage
}

// Header 导航
function Header() {
  return <SiteHeader />
}

// 面包屑导航
function Breadcrumb({ data }: { data: TechStackPage }) {
  return (
    <nav
      aria-label="breadcrumb"
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '16px 24px 0',
      }}
    >
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '14px',
          color: 'var(--color-text-tertiary)',
          listStyle: 'none',
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              color: 'var(--color-text-secondary)',
              textDecoration: 'none',
            }}
          >
            <Home size={14} />
            Home
          </Link>
        </li>
        <li>
          <ChevronRight size={14} />
        </li>
        <li>
          <Link
            href="/explore"
            style={{
              color: 'var(--color-text-secondary)',
              textDecoration: 'none',
              textTransform: 'capitalize',
            }}
          >
            {data.tech.category}
          </Link>
        </li>
        <li>
          <ChevronRight size={14} />
        </li>
        <li
          aria-current="page"
          style={{
            color: 'var(--color-text-primary)',
            fontWeight: 500,
          }}
        >
          {data.tech.name}
        </li>
      </ol>
    </nav>
  )
}

// Hero 区域
function HeroSection({ data }: { data: TechStackPage }) {
  // 生成编辑器 URL 参数
  const editorParams = new URLSearchParams({
    template: data.preset.template,
    theme: data.preset.theme,
    title: data.preset.sampleTitle,
    subtitle: data.preset.sampleSubtitle,
    icon: data.tech.icon,
  })
  const editorUrl = `/editor?${editorParams.toString()}`

  return (
    <section
      style={{
        padding: '80px 24px',
        background: `linear-gradient(135deg, ${data.tech.color}15 0%, transparent 50%)`,
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              backgroundColor: `${data.tech.color}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={`https://cdn.simpleicons.org/${data.tech.icon}/${data.tech.color.replace('#', '')}`}
              alt={data.tech.name}
              style={{ width: '40px', height: '40px' }}
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
          <div>
            <span
              style={{
                fontSize: '14px',
                color: data.tech.color,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {data.tech.category}
            </span>
          </div>
        </div>

        <h1
          style={{
            fontSize: '48px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '16px',
            lineHeight: 1.2,
          }}
        >
          {data.content.headline}
        </h1>

        <p
          style={{
            fontSize: '20px',
            color: 'var(--color-text-secondary)',
            marginBottom: '32px',
            maxWidth: '720px',
          }}
        >
          {data.content.subheadline}
        </p>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Link
            href={editorUrl}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              backgroundColor: data.tech.color,
              color: '#fff',
              borderRadius: '12px',
              fontWeight: 600,
              fontSize: '16px',
              textDecoration: 'none',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
          >
            <Sparkles size={20} />
            Start Creating
          </Link>

          <a
            href={data.tech.website}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              backgroundColor: 'var(--color-bg-secondary)',
              color: 'var(--color-text-primary)',
              borderRadius: '12px',
              fontWeight: 600,
              fontSize: '16px',
              textDecoration: 'none',
              border: '1px solid var(--color-border)',
            }}
          >
            Visit {data.tech.name}
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

// 介绍区域
function IntroSection({ data }: { data: TechStackPage }) {
  return (
    <section style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '24px',
          }}
        >
          Why Create OG Images for {data.tech.name}?
        </h2>
        <div
          style={{
            fontSize: '18px',
            lineHeight: 1.8,
            color: 'var(--color-text-secondary)',
          }}
        >
          {data.content.introduction.split('\n\n').map((paragraph, i) => (
            <p key={i} style={{ marginBottom: '16px' }}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

// 使用场景
function UseCasesSection({ data }: { data: TechStackPage }) {
  return (
    <section
      style={{
        padding: '80px 24px',
        backgroundColor: 'var(--color-bg-secondary)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '48px',
            textAlign: 'center',
          }}
        >
          Perfect For
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {data.content.useCases.map((useCase, i) => {
            const Icon = iconMap[useCase.icon] || FileText
            return (
              <div
                key={i}
                style={{
                  padding: '32px',
                  backgroundColor: 'var(--color-bg-primary)',
                  borderRadius: '16px',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: `${data.tech.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                  }}
                >
                  <Icon size={24} style={{ color: data.tech.color }} />
                </div>
                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    marginBottom: '8px',
                  }}
                >
                  {useCase.title}
                </h3>
                <p
                  style={{
                    fontSize: '15px',
                    color: 'var(--color-text-secondary)',
                    lineHeight: 1.6,
                  }}
                >
                  {useCase.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// 特性区域
function FeaturesSection({ data }: { data: TechStackPage }) {
  return (
    <section style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '48px',
            textAlign: 'center',
          }}
        >
          Features for {data.tech.name} Developers
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
          }}
        >
          {data.content.features.map((feature, i) => (
            <div key={i}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '12px',
                }}
              >
                <CheckCircle size={20} style={{ color: data.tech.color }} />
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {feature.title}
                </h3>
              </div>
              <p
                style={{
                  fontSize: '15px',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.6,
                  paddingLeft: '32px',
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 代码示例
function CodeExampleSection({ data }: { data: TechStackPage }) {
  return (
    <section
      style={{
        padding: '80px 24px',
        backgroundColor: 'var(--color-bg-secondary)',
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '16px',
            textAlign: 'center',
          }}
        >
          Sample Code Snippet
        </h2>
        <p
          style={{
            fontSize: '16px',
            color: 'var(--color-text-secondary)',
            marginBottom: '32px',
            textAlign: 'center',
          }}
        >
          {data.content.codeExample.description}
        </p>
        <div
          style={{
            backgroundColor: '#1e1e1e',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid var(--color-border)',
          }}
        >
          <div
            style={{
              padding: '12px 16px',
              backgroundColor: '#2d2d2d',
              borderBottom: '1px solid #404040',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27ca40' }} />
            </div>
            <span style={{ marginLeft: 'auto', fontSize: '13px', color: '#808080' }}>
              {data.content.codeExample.filename}
            </span>
          </div>
          <pre
            style={{
              padding: '24px',
              margin: 0,
              overflowX: 'auto',
              fontSize: '14px',
              lineHeight: 1.6,
              fontFamily: 'var(--font-mono)',
              color: '#d4d4d4',
            }}
          >
            <code>{data.content.codeExample.code}</code>
          </pre>
        </div>
      </div>
    </section>
  )
}

// FAQ 区域
function FAQSection({ data }: { data: TechStackPage }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '48px',
            textAlign: 'center',
          }}
        >
          Frequently Asked Questions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {data.content.faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                borderRadius: '12px',
                border: '1px solid var(--color-border)',
                overflow: 'hidden',
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: '100%',
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  style={{
                    color: 'var(--color-text-tertiary)',
                    flexShrink: 0,
                    transform: openIndex === i ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s',
                  }}
                />
              </button>
              {openIndex === i && (
                <div
                  style={{
                    padding: '0 24px 20px',
                    fontSize: '15px',
                    color: 'var(--color-text-secondary)',
                    lineHeight: 1.7,
                  }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA 区域
function CTASection({ data }: { data: TechStackPage }) {
  // 生成编辑器 URL 参数
  const editorParams = new URLSearchParams({
    template: data.preset.template,
    theme: data.preset.theme,
    title: data.preset.sampleTitle,
    subtitle: data.preset.sampleSubtitle,
    icon: data.tech.icon,
  })
  const editorUrl = `/editor?${editorParams.toString()}`

  return (
    <section
      style={{
        padding: '80px 24px',
        background: `linear-gradient(135deg, ${data.tech.color}20 0%, ${data.tech.color}05 100%)`,
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2
          style={{
            fontSize: '36px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '16px',
          }}
        >
          Ready to Create Your {data.tech.name} OG Image?
        </h2>
        <p
          style={{
            fontSize: '18px',
            color: 'var(--color-text-secondary)',
            marginBottom: '32px',
          }}
        >
          Start designing professional social cards in seconds. No design skills required.
        </p>
        <Link
          href={editorUrl}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '16px 32px',
            backgroundColor: data.tech.color,
            color: '#fff',
            borderRadius: '12px',
            fontWeight: 600,
            fontSize: '18px',
            textDecoration: 'none',
          }}
        >
          Open Generator
          <ChevronRight size={20} />
        </Link>
      </div>
    </section>
  )
}

// 有效的技术 slug 列表（与 _index.json 保持同步）
const VALID_TECH_SLUGS = new Set([
  // frontend
  'react', 'vue', 'nextjs', 'tailwindcss',
  // language
  'typescript', 'javascript', 'python', 'go', 'rust',
  // backend
  'nodejs', 'graphql',
  // database
  'postgresql', 'mongodb', 'redis',
  // devops
  'docker', 'kubernetes',
  // cloud
  'aws', 'vercel',
  // tool
  'github', 'vscode',
])

// 相关技术
function RelatedTechsSection({ data }: { data: TechStackPage }) {
  if (!data.content.relatedTechs || data.content.relatedTechs.length === 0) {
    return null
  }

  // 过滤出有效的技术链接
  const validRelatedTechs = data.content.relatedTechs.filter(slug => VALID_TECH_SLUGS.has(slug))

  if (validRelatedTechs.length === 0) {
    return null
  }

  return (
    <section style={{ padding: '60px 24px', borderTop: '1px solid var(--color-border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h3
          style={{
            fontSize: '20px',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            marginBottom: '12px',
          }}
        >
          Related Technologies
        </h3>
        <p
          style={{
            fontSize: '15px',
            color: 'var(--color-text-secondary)',
            marginBottom: '24px',
          }}
        >
          Developers who use {data.tech.name} also create OG images for these technologies:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '32px' }}>
          {validRelatedTechs.map(slug => (
            <Link
              key={slug}
              href={`/${slug}/`}
              style={{
                padding: '10px 18px',
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                color: 'var(--color-text-primary)',
                textDecoration: 'none',
                textTransform: 'capitalize',
              }}
            >
              {slug} OG Images
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Link
            href="/explore/"
            style={{
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--color-primary)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            Browse all 20+ tech templates
            <ChevronRight size={16} />
          </Link>
          <Link
            href="/"
            style={{
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--color-text-secondary)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            Or start from scratch
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer({ data: _data }: { data: TechStackPage }) {
  void _data
  return <SiteFooter />
}

// 主组件
export function TechLandingPage({ data }: TechLandingPageProps) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-primary)' }}>
      <Header />
      <Breadcrumb data={data} />
      <HeroSection data={data} />
      <IntroSection data={data} />
      <UseCasesSection data={data} />
      <FeaturesSection data={data} />
      <CodeExampleSection data={data} />
      <FAQSection data={data} />
      <CTASection data={data} />
      <RelatedTechsSection data={data} />
      <Footer data={data} />
    </div>
  )
}
