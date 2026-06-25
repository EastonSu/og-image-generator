# OG Image Generator

[English](README.md)

OG Image Generator 是一个开源的 Open Graph 图片生成器，可以为博客文章、产品页面、技术文档、Newsletter、更新日志、GitHub 项目和独立产品发布快速生成漂亮的社交分享预览图。

它适合独立开发者、开发者、博主和内容创作者使用。你不需要打开 Figma、Canva、Photoshop 或其他复杂设计工具，就可以在浏览器里完成 OG Image 的编辑和导出。

![OG Image Generator 界面截图](public/assets/screenshots/og-image-generator.png)

## 为什么做这个工具

每一篇文章、产品页、落地页和文档页都需要一张清晰好看的社交预览图。但手动制作这些图片很重复、很耗时，也经常容易忘记。

这个工具提供了一个简单的浏览器工作流，帮助你快速生成干净、可分享的 Open Graph 图片，让链接在 X、LinkedIn、Discord、Slack、Telegram、Facebook 等平台分享时更专业。

## 使用场景

- 为博客文章和技术教程生成 Open Graph 图片
- 为产品页和落地页生成社交分享预览图
- 为文档、更新日志和 Release Notes 制作分享卡片
- 为独立产品、SaaS 工具和 Side Project 准备发布图
- 优化 SEO、内容分发和社交平台链接预览
- 为内容站、博客或开发者个人品牌建立统一视觉风格
- 制作 GitHub social preview 图片和技术公告卡片

## 功能特性

- 在浏览器中快速生成 Open Graph 图片
- 提供适合开发者、创作者和内容营销的干净模板
- 支持 OG、X/Twitter、LinkedIn、Square 等多种画布比例
- 支持代码片段语法高亮
- 通过 Simple Icons 支持 2600+ 技术图标
- 支持导出 PNG、JPEG、WebP
- 支持可分享的编辑器 URL
- 支持本地预设，保存在浏览器存储中
- 不需要注册账号
- 开源版本不包含任何统计分析脚本
- 图片和编辑内容不会被上传到服务器

## 在线版本

你可以在 Easton Tools 使用官方在线版本：

https://tools.eastondev.com/og-image/

## 更多工具

这个项目是 Easton Tools 的一部分。Easton Tools 提供一组免费、快速、实用的独立开发者和开发者工具：

https://tools.eastondev.com

## 博客

如果你想阅读构建记录、产品思考和实用开发指南，可以访问 Easton Dev Blog：

https://eastondev.com/blog

## 本地开发

环境要求：

- 推荐使用 Node.js 22 或更新版本
- pnpm 9.15.4

安装依赖：

```bash
pnpm install
```

启动本地开发服务：

```bash
pnpm dev
```

打开：

```text
http://localhost:3000
```

构建静态站点：

```bash
pnpm build
```

运行检查：

```bash
pnpm check
pnpm audit --prod
```

## 配置

如果你希望 metadata 和生成链接指向自己的部署地址，可以创建 `.env.local`：

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

如果没有设置该变量，应用会默认回退到官方在线版本：

```text
https://tools.eastondev.com/og-image
```

## 隐私模型

OG Image Generator 完全在浏览器中运行：

- 上传图片会保存在用户设备的 IndexedDB 中。
- 编辑器预设会保存在本地浏览器存储中。
- 导出通过客户端 DOM/canvas 渲染完成。
- 这个应用不会把用户内容上传到服务器。
- 开源版本不会加载任何统计分析脚本。

## 项目结构

```text
og-image-generator/
  data/             技术落地页数据
  public/           静态资源、生成的 OG 图片、robots 和 llms 文件
  scripts/          静态资源与 llms.txt 生成脚本
  src/app/          Next.js App Router 页面
  src/components/   编辑器、模板、面板和 UI 组件
  src/lib/          共享工具、站点配置、Schema 和存储辅助方法
  src/store/        Zustand 编辑器与 toast 状态
  src/types/        TypeScript 类型
```

## 贡献

欢迎提交 Issue 和 Pull Request。开发指南请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，安全问题披露请阅读 [SECURITY.md](SECURITY.md)。

## 许可证

MIT。详见 [LICENSE](LICENSE)。
