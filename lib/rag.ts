import { searchKnowledge } from "./knowledge";
import type { SearchResult } from "./knowledge";

export interface RAGContext {
  question: string;
  sources: SearchResult[];
  prompt: string;
}

const RAG_TEMPLATE = `你是一个基于本地知识库的 AI 学习助手。以下是用户问题和相关资料。

## 用户问题
{question}

## 检索到的相关资料
{sources}

## 回答要求
1. 优先使用上面检索到的资料回答问题。
2. 如果资料中有相关内容，请引用来源（使用资料标题和链接）。
3. 如果资料没有覆盖问题的全部内容，你可以用自己的知识补充，但要明确说明哪部分来自知识库，哪部分是通用知识。
4. 请在回答末尾列出参考资料的标题和链接。
5. 如果知识库中没有相关资料，请诚实说明："我的知识库中暂时没有找到与这个问题直接相关的资料，以下是我的通用回答："
6. 回答要适合大学生理解。

请开始回答：`;

/**
 * 构建 RAG 上下文
 * 1. 检索知识库
 * 2. 将最相关的内容拼接到 prompt 中
 */
export function buildRAGContext(question: string, topK: number = 5): RAGContext {
  const sources = searchKnowledge(question, topK);

  const sourcesText =
    sources.length > 0
      ? sources
          .map(
            (s, i) =>
              `[${i + 1}] 标题：${s.item.title}\n    来源类型：${s.item.sourceType === "blog" ? "博客文章" : s.item.sourceType === "note" ? "学习资料" : "项目"}\n    摘要：${s.item.summary}\n    链接：${s.item.url}\n    内容摘要：${s.item.content.slice(0, 500)}`
          )
          .join("\n\n")
      : "（知识库中暂时没有找到直接相关的资料）";

  const prompt = RAG_TEMPLATE.replace("{question}", question).replace(
    "{sources}",
    sourcesText
  );

  return { question, sources, prompt };
}

/**
 * 从检索结果中提取来源信息（供前端展示）
 */
export function formatSources(sources: SearchResult[]) {
  return sources.map((s) => ({
    title: s.item.title,
    url: s.item.url,
    summary: s.item.summary,
    sourceType: s.item.sourceType,
    score: s.score,
    tags: s.item.tags,
  }));
}

/**
 * 预留：未来接入向量数据库的接口
 *
 * 后续可替换 searchKnowledge 为向量检索：
 * - Chroma DB: https://www.trychroma.com/
 * - Supabase Vector: https://supabase.com/vector
 * - Pinecone: https://www.pinecone.io/
 * - PostgreSQL pgvector: https://github.com/pgvector/pgvector
 *
 * 示例：
 * async function vectorSearch(query: string, topK: number): Promise<SearchResult[]> {
 *   const embedding = await generateEmbedding(query);
 *   const results = await vectorStore.similaritySearch(embedding, topK);
 *   return results;
 * }
 *
 * async function generateEmbedding(text: string): Promise<number[]> {
 *   // 调用模型 Embedding API
 *   const response = await fetch(embeddingApiUrl, { ... });
 *   return response.data[0].embedding;
 * }
 */
