# 博客写作指南

本文档说明如何在 HDT Study Blog 中新增和管理博客文章。

---

## 如何新增 MDX 文章

1. 在 `content/blog/` 目录中新建文件，扩展名为 `.mdx` 或 `.md`
2. 文件名建议使用英文或拼音，单词间用短横线连接，例如：
   - `spring-boot-tutorial.mdx`
   - `openharmony-hi3861-guide.mdx`
   - `ai-agent-rag-intro.mdx`
3. 文件名将自动成为 URL 的一部分，例如 `spring-boot-tutorial.mdx` → `/blog/spring-boot-tutorial`

---

## Frontmatter 模板

每篇文章顶部必须包含 frontmatter 元数据，格式如下：

```yaml
---
title: "文章标题"
date: "2026-05-20"
category: "学习记录"
tags: ["Java", "Spring Boot", "后端"]
summary: "这篇文章的简短摘要，会显示在博客列表卡片中。"
---
```

### 字段说明

| 字段 | 必填 | 说明 |
|------|------|------|
| `title` | 是 | 文章标题，显示在列表和详情页 |
| `date` | 是 | 发布日期，格式 `YYYY-MM-DD`，影响排序 |
| `category` | 是 | 文章分类，用于筛选 |
| `tags` | 是 | 标签数组，用于筛选和搜索 |
| `summary` | 是 | 文章摘要，显示在博客列表卡片中 |

---

## 分类和标签建议

### 推荐分类

- 学习记录
- 项目实战
- 技术教程
- 踩坑记录
- 读书笔记
- 面试准备
- 算法题解

### 常用标签

根据博客主题，建议使用以下标签：

- **后端**：Java, Spring Boot, MyBatis, MySQL, Redis, RESTful API, FastAPI
- **前端**：React, Next.js, TypeScript, Tailwind CSS, HTML/CSS
- **AI**：AI Agent, LLM, RAG, Prompt Engineering, LangChain
- **鸿蒙**：OpenHarmony, Hi3861, IoT, 嵌入式
- **基础**：Git, GitHub, Linux, 操作系统, 计算机网络
- **算法**：LeetCode, 动态规划, 树, 图, 排序

---

## 图片引用方式

### 方法 1：使用 public 目录（推荐）

1. 将图片放入 `public/images/` 目录，例如 `public/images/diagram.png`
2. 在 Markdown 中引用：

```markdown
![图片描述](/images/diagram.png)
```

### 方法 2：使用相对路径（如支持）

如果 Next.js 配置支持，也可将图片放在 `content/blog/images/` 目录，通过相对路径引用。当前项目推荐使用 `public/images/`。

---

## 代码块写法

支持标准 Markdown 代码块，并会自动进行语法高亮：

````markdown
```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```
````

### 支持的常用语言

`java`, `python`, `javascript`, `typescript`, `jsx`, `tsx`, `bash`, `sql`, `yaml`, `json`, `css`, `html`, `markdown`

### 代码块特性

- 行号显示（取决于主题配置）
- 语法高亮
- 复制按钮（如前端组件支持）

---

## 其他 Markdown 扩展

本项目通过 `remark-gfm` 支持 GitHub Flavored Markdown：

### 表格

```markdown
| 技术 | 版本 |
|------|------|
| Next.js | 14 |
| React | 18 |
```

### 任务列表

```markdown
- [x] 已完成的事项
- [ ] 待办事项
```

### 删除线

```markdown
~~这是删除线~~
```

---

## 文章管理建议

- 定期回顾旧文章，更新过时的技术内容
- 保持 frontmatter 格式一致
- 摘要应简洁有力，控制在 100 字以内
- 标签不要过多，3-5 个为宜
- 图片文件建议压缩后再放入项目，控制仓库体积
