# 技术栈详解

本文档详细说明 HDT Study Blog 所采用的技术及其在项目中的作用。

---

## 核心框架

### Next.js 14

- **作用**：React 全栈框架，提供 App Router、SSG/SSR、API Routes 等能力
- **本项目使用**：
  - App Router 进行页面路由和布局管理
  - Server Components 读取文件系统（博客文章）
  - API Routes 处理 Agent 聊天请求（`app/api/agent/chat/route.ts`）
  - SSG 静态生成博客列表和详情页

### React 18

- **作用**：UI 组件库，提供组件化开发模型
- **本项目使用**：所有页面和组件均使用 React 函数组件 + Hooks

### TypeScript 5

- **作用**：为 JavaScript 提供静态类型系统，提升代码质量和开发体验
- **本项目使用**：定义了 BlogPost、Project、NoteCategory 等核心数据接口

---

## 样式与交互

### Tailwind CSS 3

- **作用**：原子化 CSS 框架，通过工具类快速构建界面
- **本项目使用**：
  - 深色科技风主题（自定义颜色配置）
  - 玻璃拟态效果（backdrop-blur, bg-opacity）
  - 响应式布局（sm/md/lg/xl 断点）
  - 渐变和霓虹边框效果

### Framer Motion 11

- **作用**：React 动画库，提供声明式动效
- **本项目使用**：页面过渡动画、卡片悬停效果、Agent 消息渐入动画

### lucide-react

- **作用**：轻量级图标库
- **本项目使用**：导航栏图标、功能标识、状态指示

---

## 内容系统

### MDX

- **作用**：在 Markdown 中嵌入 React 组件的内容格式
- **本项目使用**：博客文章使用 `.mdx` 格式编写，支持 Markdown + JSX

### gray-matter

- **作用**：解析 Markdown 文件顶部的 YAML frontmatter
- **本项目使用**：在 `lib/posts.ts` 中解析博客文章的标题、日期、分类、标签等元数据

### next-mdx-remote

- **作用**：在 Next.js 中远程或本地渲染 MDX 内容
- **本项目使用**：在博客详情页将 MDX 原始内容渲染为 React 组件

### remark-gfm

- **作用**：为 remark 解析器添加 GitHub Flavored Markdown 支持
- **本项目使用**：支持表格、任务列表、删除线等扩展语法

### rehype-highlight

- **作用**：为代码块添加语法高亮
- **本项目使用**：博客文章中的代码块自动高亮

### rehype-slug

- **作用**：为 Markdown 标题自动生成 ID
- **本项目使用**：支持目录导航和锚点跳转

### reading-time

- **作用**：估算文章阅读时间
- **本项目使用**：在博客列表和详情页显示预计阅读时长

---

## AI Agent 系统

### Kimi / Moonshot API

- **作用**：国产大语言模型 API，兼容 OpenAI 格式
- **本项目使用**：Agent 真实模型模式的回答生成后端

### RAG（检索增强生成）

- **作用**：将检索结果与生成模型结合，提高回答准确性和可溯源性
- **本项目使用**：
  - `lib/knowledge.ts` 构建知识库
  - `lib/rag.ts` 执行关键词检索与评分排序
  - `app/api/agent/chat/route.ts` 拼接提示词并调用 LLM

### Mock Agent

- **作用**：无 API Key 时的本地降级方案
- **本项目使用**：直接返回知识库检索结果，无需外部依赖

---

## 工程工具

### ESLint

- **作用**：静态代码分析，统一代码风格
- **本项目使用**：通过 `eslint-config-next` 配置规则

### PostCSS / Autoprefixer

- **作用**：CSS 后处理，自动添加浏览器前缀
- **本项目使用**：与 Tailwind CSS 配合处理样式

---

## 部署与运行环境

### Node.js 18+

- **作用**：JavaScript 运行时
- **要求**：Next.js 14 需要 Node.js 18 或更高版本

### npm

- **作用**：包管理器
- **要求**：npm 9+ 推荐

### Vercel

- **作用**：静态托管和 Serverless 部署平台
- **本项目使用**：自动识别 Next.js 项目，支持 Environment Variables，Git push 自动部署
