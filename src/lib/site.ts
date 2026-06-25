const trimTrailingSlash = (url: string) => url.replace(/\/+$/, '')

export const OFFICIAL_DEMO_URL = 'https://tools.eastondev.com/og-image'
export const EASTON_TOOLS_URL = 'https://tools.eastondev.com/'
export const EASTONDEV_URL = 'https://eastondev.com'
export const EASTONDEV_BLOG_URL = 'https://eastondev.com/blog'
export const GITHUB_REPO_URL = 'https://github.com/eastondev/og-image-generator'
export const CONTACT_EMAIL = 'contact@eastondev.com'

export const SITE_URL = trimTrailingSlash(
  process.env.NEXT_PUBLIC_SITE_URL || OFFICIAL_DEMO_URL
)

export const SITE_NAME = 'OG Image Generator'
export const SITE_TITLE = 'Easton Tools OG Image Generator'
export const SITE_DESCRIPTION =
  'Create beautiful Open Graph images and social preview cards for blog posts, product pages, docs, and launches.'
