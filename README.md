# HDT Study Blog

一个计算机专业学生的个人技术博客，用于记录代码、项目、AI Agent、后端开发、鸿蒙实验与大学学习之路。

## Preview / 视图演示

> 截图将补充到 `docs/images/` 目录，当前预留展示位。

![Home Preview](docs/images/home-preview.png)
![Agent Preview](docs/images/agent-preview.png)

*提示：如果图片未显示，请查看 [docs/images/README.md](docs/images/README.md) 了解如何补充截图。*

## 网站特色

- **深色科技风 UI** — 蓝紫渐变、玻璃拟态卡片、霓虹边框，营造沉浸式技术阅读体验
- **Markdown / MDX 写作** — 在 `content/blog` 目录中新建 `.mdx` 文件即可发布文章
- **搜索与筛选** — 支持按标题/摘要搜索、按分类和标签筛选博客文章
- **响应式设计** — 完美适配电脑、平板和手机
- **高性能 SSG** — 基于 Next.js App Router，所有页面静态生成，加载飞快
- **AI Agent 知识库助手** — 内置 `/agent` 页面，支持本地知识库检索与问答
- **一键部署 Vercel** — 与 GitHub 联动，每次 push 自动重新部署

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Next.js | 14 | 前端框架，App Router，SSG/SSR |
| React | 18 | UI 组件库 |
| TypeScript | 5 | 类型安全与开发体验 |
| Tailwind CSS | 3 | 原子化样式系统 |
| Framer Motion | 11 | 页面动效与交互动画 |
| lucide-react | - | 统一图标库 |
| MDX | - | Markdown / MDX 内容写作 |
| gray-matter | 4 | Frontmatter 元数据解析 |
| next-mdx-remote | 5 | MDX 内容远程/本地渲染 |
| remark-gfm | 4 | GitHub Flavored Markdown 扩展 |
| rehype-highlight | 7 | 代码块语法高亮 |
| rehype-slug | 6 | 标题自动生成 ID（目录导航） |
| reading-time | 1 | 文章阅读时间估算 |
| Kimi / Moonshot API | - | AI Agent 真实模型接入（可选） |
| RAG | - | 检索增强生成架构 |
| Mock Agent | - | 无 API Key 时的本地降级方案 |
| Vercel | - | 静态托管与自动部署 |
| ESLint | 8 | 代码规范检查 |

## 页面功能

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `/` | Hero 区域、技术方向展示、最新博客预览 |
| 博客列表 | `/blog` | 所有文章列表，支持搜索、分类筛选、标签筛选 |
| 博客详情 | `/blog/[slug]` | MDX 文章渲染、目录导航、阅读时间、分类标签 |
| 项目展示 | `/projects` | 个人项目卡片，展示技术栈、状态和 GitHub 链接 |
| 资料库 | `/notes` | 学习资料分类浏览，涵盖 Java、AI、鸿蒙、算法等 |
| 关于我 | `/about` | 个人简介、学习路线、技术成长记录 |
| AI 助手 | `/agent` | AI Agent 知识库助手，支持多身份切换与问答 |

## AI Agent 知识库助手

博客内置了 AI Agent 学习助手，集成在 `/agent` 页面，基于 RAG（检索增强生成）架构实现。

### 知识库来源

Agent 可以检索以下内容作为知识来源：

- `content/blog/` 下的所有博客文章（Markdown / MDX）
- `lib/notes.ts` 中的资料分类与主题数据
- `lib/projects.ts` 中的项目数据

### 支持的身份

| 身份 | 风格 | 适用场景 |
|------|------|----------|
| 学习老师 | 循序渐进、耐心讲解、多举例子 | 概念理解、基础知识 |
| 技术学长 | 轻松聊天、经验分享、踩坑解答 | 学习路线、项目建议 |
| 代码导师 | 分析代码、解释报错、给出方案 | 代码问题、调试优化 |
| 面试官 | 高频考点、面试技巧、模拟问答 | 面试准备、考点梳理 |
| 资料检索助手 | 优先检索知识库、返回带链接的资料 | 快速查资料、找文章 |
| AI Agent 教练 | 专注 Agent、LangChain、RAG、API 调用 | AI 技术深入探讨 |

### 工作模式

- **Mock 模式（默认）**：不配置 API Key 时自动使用。系统对知识库进行关键词匹配与评分排序，返回结构化的本地检索结果。
- **真实模型模式**：在 `.env.local` 中配置 `MOONSHOT_API_KEY` 后自动切换，调用 Kimi / Moonshot API 基于检索结果生成自然语言回答。
- 所有回答均附带来源链接，可直接跳转到对应博客、资料或项目页面。

### 扩展方向

当前使用关键词匹配检索，知识库规模扩大后可升级为向量数据库（Chroma、Pinecone、Supabase Vector 等）。详见 [docs/agent-guide.md](docs/agent-guide.md)。

## 项目结构

```
study-blog/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # 根布局（导航栏 + 页脚 + 全局样式）
│   ├── page.tsx                # 首页
│   ├── globals.css             # 全局样式（深色科技风主题）
│   ├── not-found.tsx           # 404 页面
│   ├── about/
│   │   └── page.tsx            # 关于我
│   ├── agent/
│   │   └── page.tsx            # AI Agent 助手页面
│   ├── api/
│   │   └── agent/
│   │       └── chat/
│   │           └── route.ts    # Agent 聊天 API 路由
│   ├── blog/
│   │   ├── page.tsx            # 博客列表（服务端获取）
│   │   ├── BlogList.tsx        # 博客列表（客户端交互）
│   │   └── [slug]/
│   │       └── page.tsx        # 博客详情页（MDX 渲染）
│   ├── notes/
│   │   ├── page.tsx            # 资料库首页
│   │   └── [id]/
│   │       └── page.tsx        # 资料分类详情
│   └── projects/
│       └── page.tsx            # 项目展示页
├── components/                 # 可复用 React 组件
│   ├── Navbar.tsx              # 顶部导航栏
│   ├── Footer.tsx              # 页脚
│   ├── Hero.tsx                # 首页 Hero 区域
│   ├── BlogCard.tsx            # 博客卡片
│   ├── ProjectCard.tsx         # 项目卡片
│   ├── NoteCard.tsx            # 资料分类卡片
│   ├── TechStack.tsx           # 技术方向展示
│   ├── SearchBar.tsx           # 搜索栏
│   ├── Tag.tsx                 # 标签胶囊
│   ├── TableOfContents.tsx     # 文章目录导航
│   ├── AgentChat.tsx           # Agent 聊天面板
│   ├── AgentRoleSelector.tsx   # Agent 身份选择器
│   ├── QuickQuestions.tsx      # 快捷问题按钮
│   ├── SourceCard.tsx          # 来源链接卡片
│   └── MDXContent.tsx          # MDX 渲染组件
├── content/
│   └── blog/                   # 博客文章（.mdx / .md）
│       ├── first-blog.mdx
│       ├── java-web-roadmap.mdx
│       ├── github-project-upload.mdx
│       ├── ai-agent-intro.mdx
│       └── student-tech-notes.mdx
├── lib/                        # 工具库与数据
│   ├── posts.ts                # 博客文章读取与处理
│   ├── projects.ts             # 项目数据
│   ├── notes.ts                # 资料库分类数据
│   ├── utils.ts                # 通用工具函数
│   ├── rag.ts                  # RAG 检索逻辑
│   ├── llm.ts                  # LLM API 调用封装
│   ├── knowledge.ts            # 知识库构建
│   └── agent-roles.ts          # Agent 身份与提示词
├── public/
│   └── images/                 # 静态图片资源
├── docs/                       # 项目文档
│   ├── deployment.md           # 部署指南
│   ├── agent-guide.md          # Agent 使用与扩展指南
│   ├── blog-writing-guide.md   # 博客写作指南
│   ├── tech-stack.md           # 技术栈详解
│   ├── privacy-checklist.md    # 隐私检查清单
│   ├── images/                 # 截图存放目录
│   └── agent-prompts.md        # Agent 提示词模板
├── .gitignore
├── .env.example                # 环境变量模板（不上传真实密钥）
├── package.json
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── next.config.mjs
```

## 本地运行

### 前置要求

- Node.js 18+
- npm 9+

### 安装和启动

```bash
# 克隆仓库
git clone https://github.com/520love-killer/study-blog.git

# 进入项目目录
cd study-blog

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问：[http://localhost:3000](http://localhost:3000)

### 生产构建

```bash
npm run build
npm run start
```

## 新增博客文章

1. 在 `content/blog/` 目录中新建 `.mdx` 文件，例如 `my-article.mdx`
2. 在文件顶部添加 frontmatter：

```yaml
---
title: "你的文章标题"
date: "2026-05-20"
category: "学习记录"
tags: ["Java", "Spring Boot", "后端"]
summary: "这篇文章的简短摘要，会显示在博客列表中。"
---
```

3. 在 frontmatter 下方使用 Markdown 书写正文
4. 保存文件后刷新页面即可看到新文章

> 文件名将作为文章 URL 的一部分。例如 `my-article.mdx` → `/blog/my-article`

## AI Agent 的 Kimi / Moonshot 配置

### 两套配置，不要混用

你的 Kimi 账户有两套完全不同的 Key，用途不同，**绝对不能混用**：

| 用途 | 控制台 | Base URL | 协议 | 模型示例 |
|------|--------|----------|------|----------|
| **Claude Code / CC Switch** | Kimi Code 控制台 | `https://api.kimi.com/coding/` | Anthropic Messages | `kimi-k2.6` |
| **网页 /agent** | Kimi / Moonshot 开放平台 | `https://api.moonshot.cn/v1` | OpenAI chat completions | `kimi-k2.6` |

把 Kimi Code 的 `sk-kimi-xxx` Key 填进网页 Agent 的 `.env.local`，就会报 **401 Invalid Authentication**。

### 网页 Agent 正确配置

1. 将 `.env.example` 复制为 `.env.local`：

```bash
cp .env.example .env.local
```

2. 编辑 `.env.local`，填入 **Moonshot 普通开放平台** 的 Key：

```env
MOONSHOT_API_KEY=你的Kimi开放平台APIKey
MOONSHOT_BASE_URL=https://api.moonshot.cn/v1
MOONSHOT_MODEL=kimi-k2.6
```

3. 如果是国际站账号，请改为：

```env
MOONSHOT_BASE_URL=https://api.moonshot.ai/v1
```

4. 修改 `.env.local` 后**必须重启开发服务器**：

```bash
npm run dev
```

5. 运行诊断脚本检查配置是否正确：

```bash
npm run check:agent-env
```

### 401 Invalid Authentication 的常见原因

- **Key 不属于当前平台**：你拿了 Kimi Code Key（`sk-kimi-...`）去调 Moonshot 普通 API
- **Base URL 错误**：误填成 `https://api.kimi.com/coding/`
- **Key 多了空格或引号**：复制时带上了前后空格，请检查 `.env.local`
- **Key 已删除或失效**：在 Moonshot 控制台重新生成
- **使用了国内站 Key 调国际站接口**（或反之）

### 没有 Key 会怎样

如果未配置 `MOONSHOT_API_KEY`，Agent **不会报错或白屏**，而是自动进入 **本地知识库 Mock 模式**：

- 仍然可以进行关键词检索
- 仍然返回资料来源链接
- 只是回答内容由模板生成，而不是由真实模型生成
- 模型调用失败（401 / 429 / 网络异常）时也会自动降级到 Mock 模式

## 配置 AI Agent API Key

Agent 默认使用 Mock 模式，无需任何配置即可运行。如需接入真实模型：

1. 复制环境变量模板：

```bash
cp .env.example .env.local
```

2. 编辑 `.env.local`，填入 Kimi / Moonshot API 配置：

```env
MOONSHOT_API_KEY=你的APIKey
MOONSHOT_BASE_URL=https://api.moonshot.cn/v1
MOONSHOT_MODEL=kimi-k2.6
```

3. **重要**：`.env.local` 包含真实密钥，不要将其提交到 GitHub（已在 `.gitignore` 中排除）。
4. 修改配置后需要重启开发服务器使配置生效：

```bash
npm run dev
```

5. 部署到 Vercel 时，在 Vercel Dashboard → Settings → Environment Variables 中配置上述变量。

## 部署到 Vercel

1. 将代码推送到 GitHub 仓库
2. 打开 [vercel.com](https://vercel.com) 并登录（推荐用 GitHub 账号）
3. 点击 **New Project** → 选择 `study-blog` 仓库
4. Vercel 会自动识别为 Next.js 项目，Framework Preset 保持默认即可
5. 如需使用 AI Agent 真实模型，在 Environment Variables 中添加：
   - `MOONSHOT_API_KEY`
   - `MOONSHOT_BASE_URL`
   - `MOONSHOT_MODEL`
6. 点击 **Deploy**，等待部署完成
7. 之后每次 `git push` 到 main 分支，Vercel 会自动重新部署

详细步骤见 [docs/deployment.md](docs/deployment.md)。

## 学习资料展示

本博客收录和整理了以下技术方向的学习资料与笔记：

- **Java Web 与后端** — Java 基础、Spring Boot、MyBatis、RESTful API
- **数据库** — MySQL 设计优化、SQL、Redis 缓存策略
- **Git / GitHub** — 版本控制、分支管理、PR 流程、开源协作
- **OpenHarmony / Hi3861** — 系统架构、应用开发、硬件适配、分布式
- **AI Agent** — LLM API、Agent 架构、工具调用、提示词工程、RAG
- **FastAPI / Python** — 后端 API 开发、自动化脚本
- **算法学习** — 数组与链表、树与图、动态规划、LeetCode 题解
- **前端开发** — HTML/CSS/JS、React、Next.js、Tailwind CSS
- **操作系统** — 进程线程、内存管理、Linux 命令、Shell 脚本
- **大学课程笔记** — 计算机专业课程学习与实验记录
- **项目实战记录** — 从零搭建到部署的完整项目复盘

## 后续计划

- [ ] 评论系统（Giscus / Disqus）
- [ ] RSS 订阅支持
- [ ] 自动生成 sitemap.xml
- [ ] 深色 / 浅色模式切换
- [ ] 资料库详情页接入真实笔记内容
- [ ] Agent 接入向量数据库检索
- [ ] Agent 接入更多真实模型 API
- [ ] 文章阅读量统计
- [ ] SEO 优化（OG 标签、结构化数据）
- [ ] PWA 离线支持

## 当前版本

**v1.2.0** — 新增 AI Agent 知识库助手，支持 RAG 检索、多身份 Agent、Mock/真实模型双模式。

详见 [CHANGELOG.md](CHANGELOG.md)。

## License

MIT
