# OG Image Generator

[简体中文](README.zh-CN.md)

OG Image Generator is an open-source tool for creating beautiful Open Graph images, social preview cards, and share-ready visuals for blog posts, product pages, documentation, newsletters, changelogs, GitHub projects, and indie product launches.

中文简介：OG Image Generator 是一个开源的 OG Image 生成器，适合为博客、产品页、文档和社交分享快速生成预览图，所有编辑和导出都在浏览器本地完成。

It helps indie makers, developers, bloggers, and content creators generate polished social sharing images quickly, without opening Figma, Canva, Photoshop, or another heavy design tool.

![OG Image Generator screenshot](public/assets/screenshots/og-image-generator.png)

## Why This Exists

Every article, product page, landing page, and documentation page needs a strong social preview image. Creating those images manually is repetitive, slow, and easy to forget.

This project gives you a simple browser-based workflow for generating clean Open Graph images, so links look better when shared on X, LinkedIn, Discord, Slack, Telegram, Facebook, and other social platforms.

## Use Cases

- Create Open Graph images for blog posts and tutorials
- Generate social preview images for product pages and landing pages
- Make share cards for documentation, changelogs, and release notes
- Prepare launch images for indie products, SaaS tools, and side projects
- Improve link previews for SEO, content distribution, and social sharing
- Build a repeatable visual style for a content site, blog, or developer brand
- Create GitHub social preview images and technical announcement cards

## Features

- Generate Open Graph images quickly in the browser
- Clean templates for developer, maker, and content marketing use cases
- Multiple canvas formats for OG, X/Twitter, LinkedIn, and square previews
- Syntax highlighting for code snippets
- 2600+ technology icons through Simple Icons
- Export to PNG, JPEG, or WebP
- Shareable editor URLs for repeatable designs
- Local presets stored in browser storage
- No account required
- No analytics scripts in the open-source version
- No server upload for your images or editor content

## Live Demo

Try the official hosted version on Easton Tools:

https://tools.eastondev.com/og-image/

## More Tools

This project is part of Easton Tools, a collection of free, fast, and practical tools for indie makers and developers:

https://tools.eastondev.com

## Blog

For build notes, product thinking, and practical guides, visit Easton Dev Blog:

https://eastondev.com/blog

## Local Development

Requirements:

- Node.js 22 or newer recommended
- pnpm 9.15.4

Install dependencies:

```bash
pnpm install
```

Start the local dev server:

```bash
pnpm dev
```

Open:

```text
http://localhost:3000
```

Build the static site:

```bash
pnpm build
```

Run checks:

```bash
pnpm check
pnpm audit --prod
```

## Configuration

Create `.env.local` if you want generated metadata and links to point to your own deployment:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

If unset, the app falls back to the official hosted version:

```text
https://tools.eastondev.com/og-image
```

## Privacy Model

OG Image Generator runs entirely in the browser:

- Uploaded images are stored in IndexedDB on the user's device.
- Editor presets are stored in local browser storage.
- Export happens client-side through DOM/canvas rendering.
- User content is not uploaded to a server by this app.
- The open-source version does not load analytics scripts.

## Project Structure

```text
og-image-generator/
  data/             Tech landing page data
  public/           Static assets, generated OG images, robots and llms files
  scripts/          Static asset and llms.txt generators
  src/app/          Next.js App Router pages
  src/components/   Editor, templates, panels, and UI components
  src/lib/          Shared utilities, site config, schemas, and storage helpers
  src/store/        Zustand editor and toast stores
  src/types/        TypeScript types
```

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines and [SECURITY.md](SECURITY.md) for responsible disclosure.

## License

MIT. See [LICENSE](LICENSE).
