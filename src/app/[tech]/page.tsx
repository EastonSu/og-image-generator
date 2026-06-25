import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllTechSlugs, getTechData } from '@/lib/pseo'
import { getTechProductSchema, getFAQSchema, getBreadcrumbSchema } from '@/lib/schema'
import { TechLandingPage } from '@/components/pseo/tech-landing-page'
import { SITE_URL } from '@/lib/site'

// 生成静态路径
export async function generateStaticParams() {
  const slugs = getAllTechSlugs()
  return slugs.map(slug => ({ tech: slug }))
}


// 生成 SEO 元数据
export async function generateMetadata({
  params,
}: {
  params: Promise<{ tech: string }>
}): Promise<Metadata> {
  const { tech } = await params
  const data = await getTechData(tech)

  if (!data) {
    return {
      title: 'Page Not Found',
    }
  }

  return {
    title: data.seo.title,
    description: data.seo.description,
    keywords: data.seo.keywords,
    openGraph: {
      title: data.seo.title,
      description: data.seo.description,
      type: 'website',
      images: [
        {
          url: `/og/${data.slug}.png`,
          width: 1200,
          height: 630,
          alt: `${data.tech.name} OG Image Generator`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.seo.title,
      description: data.seo.description,
      images: [`/og/${data.slug}.png`],
    },
    alternates: {
      canonical: `${SITE_URL}/${tech}/`,
    },
  }
}

// 页面组件
export default async function TechPage({
  params,
}: {
  params: Promise<{ tech: string }>
}) {
  const { tech } = await params
  const data = await getTechData(tech)

  if (!data) {
    notFound()
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            getTechProductSchema(data),
            getFAQSchema(data.content.faqs),
            getBreadcrumbSchema(data.tech),
          ]),
        }}
      />
      <TechLandingPage data={data} />
    </>
  )
}
