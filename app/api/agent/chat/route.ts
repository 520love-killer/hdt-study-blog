import { NextRequest, NextResponse } from "next/server";
import { buildRAGContext, formatSources } from "@/lib/rag";
import { streamChat, getModeStatus } from "@/lib/llm";
import { getRolePrompt } from "@/lib/agent-roles";
import type { ChatMessage } from "@/lib/llm";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      message,
      role = "teacher",
      history = [],
    } = body as {
      message: string;
      role?: string;
      history?: { role: "user" | "assistant"; content: string }[];
    };

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "请提供有效的问题" },
        { status: 400 }
      );
    }

    // 1. RAG 检索
    const ragContext = buildRAGContext(message);

    // 2. 构建 system prompt（注入知识库内容）
    const sourcesContext = ragContext.sources
      .map(
        (s, i) =>
          `[${i + 1}]《${s.item.title}》(${s.item.url}) — ${s.item.summary}`
      )
      .join("\n");

    const systemPrompt = getRolePrompt(role, sourcesContext);

    // 3. 构建 messages（system + 最近 N 轮历史 + 当前问题）
    const messages: ChatMessage[] = [
      { role: "system", content: systemPrompt },
    ];

    for (const h of history.slice(-12)) {
      messages.push({ role: h.role, content: h.content });
    }
    messages.push({ role: "user", content: message });

    // 4. 格式化 sources 供前端展示 + mock fallback 使用
    const formattedSources = formatSources(ragContext.sources);
    const mockFallbackSources = ragContext.sources.map((s) => ({
      title: s.item.title,
      url: s.item.url,
      content: s.item.summary,
    }));

    // 5. 流式调用
    const stream = await streamChat(messages, mockFallbackSources, formattedSources);

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    console.error("Agent API error:", error);
    return NextResponse.json(
      {
        error: "处理请求时出错了，请稍后重试",
        answer: "抱歉，我在处理你的问题时遇到了一个技术问题。请稍后再试。",
        sources: [],
        mode: "error-fallback",
        provider: "mock",
        role: "teacher",
        errorMessage: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  const modeStatus = getModeStatus();
  return NextResponse.json({
    mode: modeStatus.mode,
    model: modeStatus.model,
    baseUrl: modeStatus.baseUrl,
    provider: modeStatus.provider,
    misconfigured: modeStatus.misconfigured,
    roles: [
      "teacher",
      "senior",
      "code-mentor",
      "interviewer",
      "searcher",
      "agent-coach",
    ],
  });
}
