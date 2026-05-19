/**
 * LLM Provider 抽象层
 *
 * 支持：
 * 1. Mock 模式（无 API Key 或调用失败时自动降级）
 * 2. OpenAI-compatible API（优先 Kimi / Moonshot，兼容 GML / GLM）
 *
 * API Key 配置（在 .env.local 中设置）：
 *   MOONSHOT_API_KEY / MOONSHOT_BASE_URL / MOONSHOT_MODEL — Kimi / Moonshot AI
 *   GML_API_KEY 或 GLM_API_KEY — 兼容旧配置
 */

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface LLMResponse {
  answer: string;
  mode: "model" | "mock" | "error-fallback";
  provider: "moonshot" | "mock";
  errorMessage?: string;
}

/** 安全地打印 Key 的前缀，用于日志诊断，绝不暴露完整 Key */
function maskKey(key: string): string {
  if (!key || key.length < 12) return "(空或太短)";
  return `${key.slice(0, 6)}...${key.slice(-4)}`;
}

/** 检测是否误用了 Claude Code / Kimi Code 的节点 */
function isKimiCodeUrl(url: string): boolean {
  return url.includes("api.kimi.com/coding");
}

/**
 * 获取模型配置
 */
function getModelConfig() {
  const defaultBaseUrl = "https://api.moonshot.cn/v1";
  const defaultModel = "kimi-k2.6";

  const readEnv = (key: string) => process.env[key]?.trim() || "";

  const moonshotApiKey = readEnv("MOONSHOT_API_KEY");

  if (moonshotApiKey) {
    return {
      apiKey: moonshotApiKey,
      baseUrl: readEnv("MOONSHOT_BASE_URL") || defaultBaseUrl,
      model: readEnv("MOONSHOT_MODEL") || defaultModel,
      isConfigured: true,
      isMoonshot: true,
    };
  }

  const apiKey = readEnv("GML_API_KEY") || readEnv("GLM_API_KEY");
  const baseUrl =
    readEnv("GML_BASE_URL") || readEnv("GLM_BASE_URL") || defaultBaseUrl;
  const model = readEnv("GML_MODEL") || readEnv("GLM_MODEL") || defaultModel;

  return {
    apiKey,
    baseUrl,
    model,
    isConfigured: !!apiKey,
    isMoonshot: false,
  };
}

/**
 * 调用 OpenAI-compatible API
 * 适配 Kimi / Moonshot、GML / GLM 等 OpenAI-compatible 模型的通用格式
 */
async function callModelAPI(
  messages: ChatMessage[],
  temperature: number = 0.7
): Promise<{ content: string; errorMessage?: string }> {
  const config = getModelConfig();

  if (!config.apiKey) {
    throw new Error("未配置 API Key");
  }

  if (isKimiCodeUrl(config.baseUrl)) {
    return {
      content: "",
      errorMessage:
        "当前配置使用的是 Kimi Code / Claude Code 节点（https://api.kimi.com/coding/），它不能用于网页 Agent 的 OpenAI-compatible 调用。请使用 Kimi / Moonshot 普通开放平台 API Key，并把 MOONSHOT_BASE_URL 设置为 https://api.moonshot.cn/v1。",
    };
  }

  const url = `${config.baseUrl.replace(/\/$/, "")}/chat/completions`;
  const isKimiK2 = /^kimi-k2(\.|$|-)/i.test(config.model);
  const body: Record<string, unknown> = {
    model: config.model,
    messages,
  };

  if (!isKimiK2) {
    body.temperature = temperature;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const status = res.status;
      let errorText = "";
      try {
        errorText = await res.text();
      } catch {
        errorText = "无法读取错误响应体";
      }

      if (status === 401) {
        return {
          content: "",
          errorMessage:
            "模型 API 鉴权失败。请确认 MOONSHOT_API_KEY 来自 Kimi / Moonshot 普通开放平台（https://platform.moonshot.cn/），而不是 Kimi Code 控制台。常见原因：Key 与平台不匹配、Base URL 错误、Key 包含多余空格或引号、Key 已失效。",
        };
      }

      if (status === 429) {
        return {
          content: "",
          errorMessage:
            "模型 API 额度不足或被限流，已切换到本地知识库 Mock 模式。",
        };
      }

      return {
        content: "",
        errorMessage: `模型 API 调用失败 (HTTP ${status})。${errorText.slice(0, 200)}`,
      };
    }

    const data = await res.json();

    const content =
      data.choices?.[0]?.message?.content ||
      data.choices?.[0]?.text ||
      JSON.stringify(data);

    return { content };
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    return {
      content: "",
      errorMessage: `模型 API 请求异常：${errMsg}`,
    };
  }
}

/**
 * 根据检索结果和身份生成 mock 回答
 * 在无 API Key 或调用失败时使用，模拟 RAG 回答
 */
function generateMockAnswer(
  question: string,
  sourcesText: string,
  sourcesCount: number
): string {
  if (sourcesCount > 0) {
    return `## 基于知识库的回答（Mock 模式）

你好！我目前处于**本地知识库 Mock 模式**，没有连接真实 AI 模型。

根据你的问题「${question}」，我在你的博客知识库中找到了 **${sourcesCount} 条**相关资料。

### 检索到的资料

${sourcesText}

### 如果想获得更智能的回答

请在 \`.env.local\` 中配置你的 Kimi / Moonshot API Key：

\`\`\`
MOONSHOT_API_KEY=你的Kimi API Key
MOONSHOT_BASE_URL=https://api.moonshot.cn/v1
MOONSHOT_MODEL=kimi-k2.6
\`\`\`

配置后重启开发服务器，我将切换到真实模型模式，能够基于这些资料给你更深入的讲解。

---

> 提示：当前为 Mock 模式。即便没有 API Key，知识库检索功能完全可用。`;
  }

  return `## 没有找到相关资料的回复（Mock 模式）

你好！我目前处于**本地知识库 Mock 模式**，没有连接真实 AI 模型。

对于你的问题「${question}」，我在博客知识库中暂时没有找到直接相关的资料。

### 建议

- 你可以尝试用不同的关键词提问
- 在博客中补充相关的内容（新建 .mdx 文件）
- 配置 AI 模型 API Key 后，我可以提供通用知识回答

---

> 提示：当前为 Mock 模式。知识库检索功能正常工作。`;
}

/**
 * 主要 LLM 调用函数
 * 如果配置了 API Key 则调用真实模型，否则返回 mock 回答
 */
export async function generateAnswer(
  messages: ChatMessage[],
  sources?: { title: string; url: string; content: string }[]
): Promise<LLMResponse> {
  const config = getModelConfig();

  const buildSourcesText = () =>
    sources && sources.length > 0
      ? sources
          .map(
            (s, i) =>
              `**[${i + 1}] ${s.title}**\n> ${s.content.slice(0, 200)}...\n🔗 [打开链接](${s.url})`
          )
          .join("\n\n")
      : "";

  const buildMockAnswer = () => {
    const userMessage =
      messages.filter((m) => m.role === "user").pop()?.content || "";
    return generateMockAnswer(userMessage, buildSourcesText(), sources?.length || 0);
  };

  // Mock 模式：无 API Key
  if (!config.isConfigured) {
    return {
      answer: buildMockAnswer(),
      mode: "mock",
      provider: "mock",
    };
  }

  // 真实模型模式
  const result = await callModelAPI(messages);

  if (result.errorMessage) {
    console.error("[LLM] 模型调用失败:", result.errorMessage);
    console.error(
      "[LLM] 当前配置:",
      `model=${config.model}, baseUrl=${config.baseUrl}, key=${maskKey(config.apiKey)}`
    );
    const fallback = buildMockAnswer();
    return {
      answer: `模型接口调用失败，已切换到本地知识库 Mock 模式。\n\n${fallback}`,
      mode: "error-fallback",
      provider: "mock",
      errorMessage: result.errorMessage,
    };
  }

  return {
    answer: result.content,
    mode: "model",
    provider: config.isMoonshot ? "moonshot" : "moonshot",
  };
}

/**
 * 获取当前模式状态
 */
export function getModeStatus() {
  const config = getModelConfig();
  const hasKimiCodeUrl = isKimiCodeUrl(config.baseUrl);

  return {
    mode: config.isConfigured && !hasKimiCodeUrl ? ("model" as const) : ("mock" as const),
    model: config.model,
    baseUrl: config.baseUrl,
    provider: config.isConfigured && !hasKimiCodeUrl ? ("moonshot" as const) : ("mock" as const),
    misconfigured: hasKimiCodeUrl,
  };
}
