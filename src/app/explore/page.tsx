import Link from 'next/link'
import type { Metadata } from 'next'
import { Sparkles, ArrowRight, Code, Database, Cloud, Terminal, Wrench, Globe } from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/layout/site-chrome'
import { SITE_URL } from '@/lib/site'


// 技术数据按类别分组
const TECH_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: Globe,
    techs: [
      { slug: 'react', name: 'React', color: '#61DAFB', icon: 'react' },
      { slug: 'vue', name: 'Vue.js', color: '#4FC08D', icon: 'vuedotjs' },
      { slug: 'nextjs', name: 'Next.js', color: '#000000', icon: 'nextdotjs' },
      { slug: 'tailwindcss', name: 'Tailwind CSS', color: '#06B6D4', icon: 'tailwindcss' },
    ],
  },
  {
    id: 'language',
    name: 'Languages',
    icon: Code,
    techs: [
      { slug: 'typescript', name: 'TypeScript', color: '#3178C6', icon: 'typescript' },
      { slug: 'javascript', name: 'JavaScript', color: '#F7DF1E', icon: 'javascript' },
      { slug: 'python', name: 'Python', color: '#3776AB', icon: 'python' },
      { slug: 'go', name: 'Go', color: '#00ADD8', icon: 'go' },
      { slug: 'rust', name: 'Rust', color: '#000000', icon: 'rust' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: Terminal,
    techs: [
      { slug: 'nodejs', name: 'Node.js', color: '#339933', icon: 'nodedotjs' },
      { slug: 'graphql', name: 'GraphQL', color: '#E10098', icon: 'graphql' },
    ],
  },
  {
    id: 'database',
    name: 'Database',
    icon: Database,
    techs: [
      { slug: 'postgresql', name: 'PostgreSQL', color: '#4169E1', icon: 'postgresql' },
      { slug: 'mongodb', name: 'MongoDB', color: '#47A248', icon: 'mongodb' },
      { slug: 'redis', name: 'Redis', color: '#DC382D', icon: 'redis' },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    icon: Cloud,
    techs: [
      { slug: 'docker', name: 'Docker', color: '#2496ED', icon: 'docker' },
      { slug: 'kubernetes', name: 'Kubernetes', color: '#326CE5', icon: 'kubernetes' },
      { slug: 'aws', name: 'AWS', color: '#FF9900', icon: 'amazonwebservices' },
      { slug: 'vercel', name: 'Vercel', color: '#000000', icon: 'vercel' },
    ],
  },
  {
    id: 'tool',
    name: 'Tools',
    icon: Wrench,
    techs: [
      { slug: 'github', name: 'GitHub', color: '#181717', icon: 'github' },
      { slug: 'vscode', name: 'VS Code', color: '#007ACC', icon: 'visualstudiocode' },
    ],
  },
]

// 获取所有技术用于 ItemList Schema
const ALL_TECHS = TECH_CATEGORIES.flatMap(cat => cat.techs)

export const metadata: Metadata = {
  title: 'Explore Tech OG Image Templates',
  description: 'Browse 20+ OG image templates for popular programming languages and frameworks. Create professional social cards for React, TypeScript, Python, Docker, Node.js, and more. Free, instant export.',
  keywords: [
    'og image templates',
    'developer social cards',
    'programming og images',
    'react og image generator',
    'typescript social card',
    'python og image',
    'docker og image',
    'tech templates',
    'github social preview',
    'developer tools',
  ],
  openGraph: {
    title: 'Explore Tech OG Image Templates | OG Image Generator',
    description: 'Browse 20+ OG image templates for React, TypeScript, Python, Docker, and more.',
    url: `${SITE_URL}/explore`,
    images: [
      {
        url: `${SITE_URL}/og/explore.png`,
        width: 1200,
        height: 630,
        alt: 'OG Image Generator Tech Templates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Explore Tech OG Image Templates | OG Image Generator',
    description: 'Browse 20+ OG image templates for popular tech stacks. Free, no signup.',
    images: [`${SITE_URL}/og/explore.png`],
  },
}

// ItemList Schema 生成函数
function getExploreItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Tech OG Image Templates',
    description: 'Collection of OG image templates for popular programming technologies',
    numberOfItems: ALL_TECHS.length,
    itemListElement: ALL_TECHS.map((tech, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${tech.name} OG Image Generator`,
      url: `${SITE_URL}/${tech.slug}/`,
    })),
  }
}

// 面包屑 Schema
function getExploreBreadcrumbSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'OG Image Generator',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Explore Templates',
      },
    ],
  }
}

export default function ExplorePage() {
  // 合并所有 Schema
  const schemas = [
    getExploreItemListSchema(),
    getExploreBreadcrumbSchema(),
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-primary)' }}>
      {/* JSON-LD 结构化数据 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemas),
        }}
      />

      <SiteHeader />

      {/* Hero Section */}
      <section
        style={{
          padding: '80px 24px 60px',
          background: 'linear-gradient(135deg, var(--color-primary)10 0%, transparent 50%)',
          borderBottom: '1px solid var(--color-border)',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '48px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '16px',
            lineHeight: 1.2,
          }}
        >
          Explore Tech Templates
        </h1>
        <p
          style={{
            fontSize: '20px',
            color: 'var(--color-text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 32px',
          }}
        >
          Create stunning OG images for your favorite technologies.
          Choose a template and start designing in seconds.
        </p>
        <Link
          href="/editor"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '14px 28px',
            backgroundColor: 'var(--color-primary)',
            color: '#fff',
            borderRadius: '12px',
            fontWeight: 600,
            fontSize: '16px',
            textDecoration: 'none',
          }}
        >
          <Sparkles size={20} />
          Start from Scratch
        </Link>
      </section>

      {/* Tech Categories */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {TECH_CATEGORIES.map((category) => {
            const CategoryIcon = category.icon
            return (
              <div key={category.id} style={{ marginBottom: '48px' }}>
                {/* Category Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '24px',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-bg-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CategoryIcon size={20} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <h2
                    style={{
                      fontSize: '24px',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {category.name}
                  </h2>
                  <span
                    style={{
                      fontSize: '14px',
                      color: 'var(--color-text-muted)',
                      marginLeft: '4px',
                    }}
                  >
                    {category.techs.length} templates
                  </span>
                </div>

                {/* Tech Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '16px',
                  }}
                >
                  {category.techs.map((tech) => (
                    <Link
                      key={tech.slug}
                      href={`/${tech.slug}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        padding: '20px',
                        backgroundColor: 'var(--color-bg-secondary)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        transition: 'all 0.2s',
                      }}
                    >
                      {/* Tech Icon */}
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '12px',
                          backgroundColor: `${tech.color}15`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <img
                          src={`https://cdn.simpleicons.org/${tech.icon}/${tech.color.replace('#', '')}`}
                          alt={tech.name}
                          style={{ width: '28px', height: '28px' }}
                        />
                      </div>

                      {/* Tech Info */}
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: '16px',
                            fontWeight: 600,
                            color: 'var(--color-text-primary)',
                            marginBottom: '4px',
                          }}
                        >
                          {tech.name}
                        </div>
                        <div
                          style={{
                            fontSize: '13px',
                            color: 'var(--color-text-muted)',
                          }}
                        >
                          OG Image Template
                        </div>
                      </div>

                      {/* Arrow */}
                      <ArrowRight
                        size={18}
                        style={{ color: 'var(--color-text-muted)', flexShrink: 0 }}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          padding: '80px 24px',
          background: 'linear-gradient(135deg, var(--color-primary)15 0%, var(--color-primary)05 100%)',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '16px',
          }}
        >
          Can&apos;t Find Your Tech?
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
          Our generator supports 2600+ technology icons. Start from scratch and customize everything.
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
            borderRadius: '12px',
            fontWeight: 600,
            fontSize: '18px',
            textDecoration: 'none',
          }}
        >
          Open Generator
          <ArrowRight size={20} />
        </Link>
      </section>

      <SiteFooter />
    </div>
  )
}
