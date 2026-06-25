// JSON-LD 结构化数据生成器
import type { TechStackPage, FAQ } from '@/types/pseo'
import { EASTONDEV_URL, SITE_URL } from '@/lib/site'


// Organization Schema (根页面)
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Easton Tools',
    url: EASTONDEV_URL,
    description: 'Free, fast, and practical tools for indie makers and developers.',
    logo: `${SITE_URL}/logo.png`,
  }
}

// WebApplication Schema (首页)
export function getWebApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'OG Image Generator',
    alternateName: 'Easton Tools OG Image Generator',
    description: 'Free online tool to create professional Open Graph images and social preview cards for blogs, products, docs, newsletters, and launches.',
    url: SITE_URL,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
    softwareVersion: '1.0',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      '5 Professional Templates (Code Snippet, Minimalist, Split, Banner, Quote)',
      'Real-time Preview for OG, Twitter, LinkedIn, Square formats',
      'Syntax Highlighting for 100+ programming languages',
      'Export as PNG, JPEG, WebP',
      '2600+ Tech Icons from Simple Icons',
      'No Account Required',
      '100% Client-Side Processing',
      'Shareable URLs',
      'Undo/Redo Support',
    ],
    screenshot: `${SITE_URL}/screenshot.png`,
    author: {
      '@type': 'Organization',
      name: 'Easton Dev',
      url: EASTONDEV_URL,
    },
  }
}

// HowTo Schema (首页使用指南)
export function getHowToSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Create Open Graph Images with OG Image Generator',
    description: 'A step-by-step guide to creating professional social preview cards in your browser.',
    totalTime: 'PT30S',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '0',
    },
    tool: [
      {
        '@type': 'HowToTool',
        name: 'Web Browser (Chrome, Firefox, Safari, or Edge)',
      },
    ],
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Choose a Template',
        text: 'Select from 5 professional templates: Code Snippet for showcasing code, Minimalist for clean designs, Split for two-column layouts, Banner for announcements, or Quote for testimonials.',
        url: `${SITE_URL}/#editor`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Customize Content',
        text: 'Add your title, subtitle, and optional code snippet. Choose from 2600+ tech icons to represent your project or technology stack.',
        url: `${SITE_URL}/#editor`,
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Style Your Design',
        text: 'Pick colors, gradients, and background patterns. Adjust layout, spacing, and typography to match your brand.',
        url: `${SITE_URL}/#editor`,
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Export and Share',
        text: 'Download your image as PNG, JPEG, or WebP. Copy the shareable URL to save your design and share with others.',
        url: `${SITE_URL}/#editor`,
      },
    ],
  }
}

// 首页 FAQPage Schema
export function getHomeFAQSchema() {
  const faqs = [
    {
      question: 'What is an OG Image?',
      answer: 'Open Graph (OG) images are the visual preview cards that appear when you share a URL on social media platforms like Twitter, LinkedIn, Facebook, and Discord. They typically display a title, description, and visual elements that make your content stand out in feeds. The recommended size is 1200×630 pixels.',
    },
    {
      question: 'Is OG Image Generator free to use?',
      answer: 'Yes, OG Image Generator is free to use. All image processing happens in your browser, so you can create OG images without creating an account or uploading your content to a server.',
    },
    {
      question: 'What image formats are supported?',
      answer: 'OG Image Generator supports exporting Open Graph images in PNG, JPEG, and WebP formats.',
    },
    {
      question: 'What are the recommended OG image dimensions?',
      answer: 'The recommended dimensions vary by platform: 1200×630 pixels for standard Open Graph cards, 1200×600 for X/Twitter cards, and 1200×1200 for square formats. OG Image Generator supports these formats and lets you preview each layout.',
    },
    {
      question: 'Do I need design skills to use OG Image Generator?',
      answer: 'No design skills are required. OG Image Generator provides ready-made templates with pre-configured layouts, colors, and typography. Add your content, adjust the style, and export.',
    },
    {
      question: 'Can I save my designs?',
      answer: "Yes! OG Image Generator automatically saves your work to your browser's local storage. You can also copy a shareable URL that encodes your entire design, allowing you to share it with others or bookmark it for later. Your recent designs are saved in the history panel.",
    },
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// 首页面包屑 Schema
export function getHomeBreadcrumbSchema() {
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
    ],
  }
}

// SoftwareApplication Schema (技术页面)
export function getTechProductSchema(data: TechStackPage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${data.tech.name} OG Image Generator`,
    description: data.seo.description,
    url: `${SITE_URL}/${data.slug}/`,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  }
}

// FAQPage Schema (FAQ 部分)
export function getFAQSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// BreadcrumbList Schema (面包屑导航)
export function getBreadcrumbSchema(tech: { name: string; category: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tech.category,
        item: `${SITE_URL}/explore`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tech.name,
      },
    ],
  }
}
