# AI Agent 知识库助手使用指南

本文档详细介绍 HDT Study Blog 中 AI Agent 助手的功能、原理、配置与扩展方法。

---

## Agent 功能

博客内置的 AI Agent 助手位于 `/agent` 页面，具备以下能力：

- **知识库检索**：自动读取博客文章、资料库分类、项目数据，基于关键词匹配返回相关资料
- **多身份切换**：6 种预设身份，适应不同问答场景
- **来源追溯**：每个回答都附带可点击的知识库来源链接
- **Mock 模式**：无 API Key 时自动降级，使用本地检索结果生成回答
- **真实模型模式**：配置 API Key 后调用 Kimi / Moonshot API 生成自然语言回答
- **快捷问题**：提供预设问题按钮，一键体验 Agent 能力

---

## RAG 工作原理

本项目采用 **RAG（Retrieval-Augmented Generation，检索增强生成）** 架构：

1. **用户提问** → 系统接收问题文本
2. **知识检索** → 从本地知识库中检索相关内容（关键词匹配 + 评分排序）
3. **上下文构建** → 将检索结果拼接成系统提示词的上下文部分
4. **回答生成** →
   - 真实模型模式：调用 LLM API，基于上下文生成回答
   - Mock 模式：直接返回结构化的检索结果摘要
5. **来源展示** → 在回答下方列出知识库来源卡片，支持点击跳转

### 知识库范围

| 来源 | 路径 | 内容 |
|------|------|------|
| 博客文章 | `content/blog/*.mdx` | 技术文章、学习笔记、项目记录 |
| 资料库 | `lib/notes.ts` | 学习分类、主题标签 |
| 项目数据 | `lib/projects.ts` | 项目描述、技术栈、状态 |

---

## Mock 模式

当未配置 `MOONSHOT_API_KEY` 时，Agent 自动进入 Mock 模式：

- 对知识库进行关键词匹配检索
- 按相关度评分排序
- 返回结构化的检索结果，包含来源链接
- 适合本地开发、无网络环境、或保护 API Key 的场景

Mock 模式的回答质量取决于知识库内容的丰富度和关键词匹配精度。

---

## Kimi / Moonshot 接入

### 获取 API Key

1. 访问 [Moonshot AI 开放平台](https://platform.moonshot.cn/)
2. 注册并登录
3. 在控制台创建 API Key

### 配置方法

```bash
cp .env.example .env.local
```

编辑 `.env.local`：

```env
MOONSHOT_API_KEY=sk-你的APIKey
MOONSHOT_BASE_URL=https://api.moonshot.cn/v1
MOONSHOT_MODEL=kimi-k2.6
```

重启开发服务器使配置生效。

### 验证模式切换

访问 `/agent` 页面，左侧面板会显示当前模式状态：
- **Mock 模式**：未检测到 API Key
- **真实模型模式**：已检测到 API Key，回答由 Kimi API 生成

---

## 如何扩展向量数据库

当前检索基于关键词匹配，适合中小规模知识库。当内容增长到一定程度，建议升级为向量检索：

### 可选方案

| 数据库 | 特点 | 适用场景 |
|--------|------|----------|
| Chroma | 轻量、本地优先 | 个人项目、快速验证 |
| Supabase Vector | 托管、PostgreSQL 集成 | 已有 Supabase 项目 |
| Pinecone | 高性能、全托管 | 大规模生产环境 |
| PostgreSQL pgvector | 关系型 + 向量 | 需要 SQL 查询能力 |

### 接入步骤

1. 安装对应 SDK：
   ```bash
   npm install @langchain/community chromadb
   ```
2. 在 `lib/rag.ts` 中替换 `searchKnowledge` 函数：
   - 将文本分块并生成向量嵌入
   - 查询时将用户问题也转为向量
   - 执行向量相似度搜索
3. 更新 `lib/knowledge.ts` 中的知识库构建逻辑，支持向量化存储

---

## 如何保护 API Key

本项目已采取多层安全措施保护 API Key：

1. **服务端读取**：API Key 仅在服务端 API 路由（`app/api/agent/chat/route.ts`）中通过 `process.env` 读取
2. **前端不可见**：浏览器无法访问环境变量，API Key 不会泄漏到客户端
3. **Git 排除**：`.env.local` 已在 `.gitignore` 中排除，不会被上传到 GitHub
4. **部署隔离**：Vercel 的环境变量存储在服务端，构建后不会暴露在代码中

### 安全守则

- 永远不要将真实 API Key 硬编码在代码中
- 不要分享 `.env.local` 文件
- 如果怀疑 Key 泄露，立即在 Moonshot 控制台重新生成
- 定期检查 Vercel 环境变量配置是否正确
