import { getAllPosts } from "./posts";
import { projects } from "./projects";
import { noteCategories } from "./notes";

export type SourceType = "blog" | "note" | "project";

export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  summary: string;
  category: string;
  tags: string[];
  url: string;
  sourceType: SourceType;
}

export interface SearchResult {
  item: KnowledgeItem;
  score: number;
  matchedTerms: string[];
}

/**
 * 收集所有知识库条目：
 * - content/blog 下的博客文章
 * - lib/notes.ts 中的资料分类
 * - lib/projects.ts 中的项目数据
 */
export function getKnowledgeBase(): KnowledgeItem[] {
  const items: KnowledgeItem[] = [];

  // 1. 博客文章
  try {
    const posts = getAllPosts();
    for (const post of posts) {
      items.push({
        id: `blog-${post.slug}`,
        title: post.frontmatter.title,
        content: post.content,
        summary: post.frontmatter.summary,
        category: post.frontmatter.category,
        tags: post.frontmatter.tags,
        url: `/blog/${post.slug}`,
        sourceType: "blog",
      });
    }
  } catch {
    // 博客目录可能不存在，静默处理
  }

  // 2. 资料分类
  for (const note of noteCategories) {
    items.push({
      id: `note-${note.id}`,
      title: note.name,
      content: `${note.description}\n\n推荐学习内容：${note.topics.join("、")}`,
      summary: note.description,
      category: note.id,
      tags: note.topics,
      url: `/notes/${note.id}`,
      sourceType: "note",
    });
  }

  // 3. 项目数据
  for (const project of projects) {
    items.push({
      id: `project-${project.id}`,
      title: project.name,
      content: `${project.description}\n\n技术栈：${project.techStack.join("、")}`,
      summary: project.description,
      category: "项目",
      tags: project.techStack,
      url: `/projects`,
      sourceType: "project",
    });
  }

  return items;
}

/**
 * 对查询词进行分词
 */
export function tokenize(query: string): string[] {
  const tokens: string[] = [];

  // 提取关键词：英文单词、中文单字序列（简单的 bigram）
  const cleaned = query.toLowerCase().trim();

  // 英文/数字单词
  const words = cleaned.match(/[a-z0-9]+/g) || [];
  tokens.push(...words);

  // 中文字符处理
  const chineseOnly = cleaned.replace(/[a-z0-9\s]+/g, "");
  if (chineseOnly.length >= 2) {
    // 使用简单 sliding window 提取中文 bigram
    for (let i = 0; i < chineseOnly.length - 1; i++) {
      tokens.push(chineseOnly.slice(i, i + 2));
    }
  }
  // 同时保留单字
  if (chineseOnly.length > 0) {
    tokens.push(chineseOnly);
  }

  return Array.from(new Set(tokens));
}

/**
 * 基于关键词匹配的知识库检索
 * 对标题、摘要、标签和正文进行匹配打分
 */
export function searchKnowledge(
  query: string,
  topK: number = 5
): SearchResult[] {
  const knowledgeBase = getKnowledgeBase();
  const tokens = tokenize(query);

  if (tokens.length === 0 || knowledgeBase.length === 0) {
    return [];
  }

  const results: SearchResult[] = [];

  for (const item of knowledgeBase) {
    let score = 0;
    const matchedTerms: string[] = [];

    const titleLower = item.title.toLowerCase();
    const summaryLower = item.summary.toLowerCase();
    const contentLower = item.content.toLowerCase();
    const tagsLower = item.tags.map((t) => t.toLowerCase());
    const categoryLower = item.category.toLowerCase();

    for (const token of tokens) {
      // 标题匹配权重最高
      if (titleLower.includes(token)) {
        score += 10;
        matchedTerms.push(token);
      }
      // 标签匹配权重次之
      if (tagsLower.some((tag) => tag.includes(token))) {
        score += 8;
        if (!matchedTerms.includes(token)) matchedTerms.push(token);
      }
      // 摘要匹配
      if (summaryLower.includes(token)) {
        score += 5;
        if (!matchedTerms.includes(token)) matchedTerms.push(token);
      }
      // 分类匹配
      if (categoryLower.includes(token)) {
        score += 3;
        if (!matchedTerms.includes(token)) matchedTerms.push(token);
      }
      // 正文匹配
      if (contentLower.includes(token)) {
        score += 2;
        if (!matchedTerms.includes(token)) matchedTerms.push(token);
      }
    }

    if (score > 0) {
      results.push({ item, score, matchedTerms });
    }
  }

  // 按分数降序排序
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, topK);
}

/**
 * 根据关键词跨类别检索
 */
export function searchByCategory(category: string): KnowledgeItem[] {
  const knowledgeBase = getKnowledgeBase();
  return knowledgeBase.filter((item) =>
    item.category.toLowerCase().includes(category.toLowerCase())
  );
}

/**
 * 知识库统计信息
 */
export function getKnowledgeStats() {
  const knowledgeBase = getKnowledgeBase();
  const blogs = knowledgeBase.filter((i) => i.sourceType === "blog").length;
  const notes = knowledgeBase.filter((i) => i.sourceType === "note").length;
  const proj = knowledgeBase.filter((i) => i.sourceType === "project").length;

  return {
    total: knowledgeBase.length,
    blogs,
    notes,
    projects: proj,
    categories: Array.from(new Set(knowledgeBase.map((i) => i.category))),
  };
}
