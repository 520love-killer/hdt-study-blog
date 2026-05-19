# 部署指南

本文档说明如何将 HDT Study Blog 部署到 GitHub 和 Vercel。

---

## 上传到 GitHub

### 首次推送

```bash
# 确认当前目录为项目根目录
cd study-blog

# 检查 git 状态
git status

# 添加所有文件到暂存区
git add .

# 提交
git commit -m "init: study blog with AI agent knowledge assistant"

# 设置主分支为 main
git branch -M main

# 关联远程仓库
git remote add origin https://github.com/520love-killer/study-blog.git

# 推送到 GitHub
git push -u origin main
```

### 更新代码

```bash
git add .
git commit -m "update: 描述你的修改"
git push
```

### 如果 origin 已存在或错误

```bash
# 查看当前远程仓库
git remote -v

# 修改远程仓库地址
git remote set-url origin https://github.com/520love-killer/study-blog.git
```

---

## Vercel 部署

### 步骤

1. 访问 [vercel.com](https://vercel.com) 并登录（推荐用 GitHub 账号一键登录）
2. 进入 Dashboard，点击 **Add New Project**
3. 在 Import Git Repository 中找到并选择 `study-blog`
4. Vercel 会自动检测为 **Next.js** 项目，保持默认配置：
   - Framework Preset: Next.js
   - Root Directory: `./`
   - Build Command: `next build`
   - Output Directory: `.next`
5. 展开 **Environment Variables**，添加以下变量（如需使用 AI Agent 真实模型）：

| 变量名 | 示例值 | 说明 |
|--------|--------|------|
| `MOONSHOT_API_KEY` | `sk-...` | Kimi / Moonshot API Key |
| `MOONSHOT_BASE_URL` | `https://api.moonshot.cn/v1` | API 基础地址 |
| `MOONSHOT_MODEL` | `kimi-k2.6` | 模型名称 |

6. 点击 **Deploy**，等待 1-2 分钟完成构建和部署
7. 部署成功后，Vercel 会提供默认域名（如 `https://study-blog-xxx.vercel.app`）
8. 之后每次 `git push` 到 GitHub 的 main 分支，Vercel 会自动触发重新部署

### 自定义域名（可选）

1. 在 Vercel 项目 Dashboard → Settings → Domains
2. 输入你的自定义域名，按提示添加 DNS 记录

---

## 环境变量配置

### 本地开发

```bash
cp .env.example .env.local
```

编辑 `.env.local`，填入真实值。**不要提交 `.env.local` 到 GitHub**。

### Vercel 生产环境

在 Vercel Dashboard → Project → Settings → Environment Variables 中配置。

### 变量说明

```env
# Kimi / Moonshot AI（推荐）
MOONSHOT_API_KEY=
MOONSHOT_BASE_URL=https://api.moonshot.cn/v1
MOONSHOT_MODEL=kimi-k2.6

# 兼容旧配置（可选）
GML_API_KEY=
GML_BASE_URL=https://api.moonshot.cn/v1
GML_MODEL=kimi-k2.6

GLM_API_KEY=
GLM_BASE_URL=https://api.moonshot.cn/v1
GLM_MODEL=kimi-k2.6
```

---

## 常见问题

### Q: 部署后页面 404？
A: 检查 `next.config.mjs` 是否正确导出配置；如果是静态导出（`output: 'export'`），需要确保没有使用动态 API 路由。

### Q: Agent 页面无法使用？
A: 检查 Vercel Environment Variables 是否正确配置了 `MOONSHOT_API_KEY`。如果没有配置，Agent 会使用 Mock 模式，这是正常的降级行为。

### Q: 博客文章没有显示？
A: 确保 `content/blog/` 目录下的 `.mdx` 文件已推送到 GitHub，且 frontmatter 格式正确。

### Q: 图片无法加载？
A: 将图片放入 `public/images/` 目录，在代码中通过 `/images/xxx.png` 引用。

### Q: 构建失败？
A: 查看 Vercel 构建日志，常见原因是 TypeScript 类型错误或缺少依赖。本地运行 `npm run build` 先行排查。
