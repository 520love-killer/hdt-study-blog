/**
 * LLM Provider 抽象层
 *
 * 支持多 Provider：DeepSeek、Moonshot/Kimi（OpenAI-compatible 协议）
 * 无 API Key 或调用失败时自动降级到 Mock 模式
 *
 * 优先级：DEEPSEEK_API_KEY > MOONSHOT_API_KEY > GML/GLM legacy > Mock
 */

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface LLMResponse {
  answer: string;
  mode: "model" | "mock" | "error-fallback";
  provider: "deepseek" | "moonshot" | "mock";
  errorMessage?: string;
}

type Provider = "deepseek" | "moonshot" | "mock";

interface ModelConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
  provider: Provider;
  isConfigured: boolean;
}

function maskKey(key: string): string {
  if (!key || key.length < 12) return "(空或太短)";
  return `${key.slice(0, 6)}...${key.slice(-4)}`;
}

function readEnv(key: string): string {
  return process.env[key]?.trim() || "";
}

function getModelConfig(): ModelConfig {
  const deepseekKey = readEnv("DEEPSEEK_API_KEY");
  if (deepseekKey) {
    return {
      apiKey: deepseekKey,
      baseUrl: readEnv("DEEPSEEK_BASE_URL") || "https://api.deepseek.com/v1",
      model: readEnv("DEEPSEEK_MODEL") || "deepseek-chat",
      provider: "deepseek",
      isConfigured: true,
    };
  }

  const moonshotKey = readEnv("MOONSHOT_API_KEY");
  if (moonshotKey) {
    return {
      apiKey: moonshotKey,
      baseUrl: readEnv("MOONSHOT_BASE_URL") || "https://api.moonshot.cn/v1",
      model: readEnv("MOONSHOT_MODEL") || "kimi-k2.6",
      provider: "moonshot",
      isConfigured: true,
    };
  }

  const legacyKey = readEnv("GML_API_KEY") || readEnv("GLM_API_KEY");
  const legacyUrl = readEnv("GML_BASE_URL") || readEnv("GLM_BASE_URL");
  const legacyModel = readEnv("GML_MODEL") || readEnv("GLM_MODEL");

  if (legacyKey) {
    return {
      apiKey: legacyKey,
      baseUrl: legacyUrl || "https://api.moonshot.cn/v1",
      model: legacyModel || "kimi-k2.6",
      provider: "moonshot",
      isConfigured: true,
    };
  }

  return {
    apiKey: "",
    baseUrl: "",
    model: "",
    provider: "mock",
    isConfigured: false,
  };
}

// ---- helpers ----

function buildSourcesText(
  sources?: { title: string; url: string; content: string }[]
): string {
  if (!sources || sources.length === 0) return "";
  return sources
    .map(
      (s, i) =>
        `**[${i + 1}] ${s.title}**\n> ${s.content.slice(0, 200)}...\n🔗 [打开链接](${s.url})`
    )
    .join("\n\n");
}

function buildMockAnswer(
  messages: ChatMessage[],
  sources?: { title: string; url: string; content: string }[]
): string {
  const userMessage =
    messages.filter((m) => m.role === "user").pop()?.content || "";
  return generateMockAnswer(
    userMessage,
    buildSourcesText(sources),
    sources?.length || 0
  );
}

function errorMessageForStatus(
  status: number,
  config: ModelConfig,
  errorText: string
): string {
  if (status === 401) {
    const hint =
      config.provider === "deepseek"
        ? "DeepSeek 开放平台（https://platform.deepseek.com/）"
        : "Moonshot 开放平台（https://platform.moonshot.cn/）";
    return `API 鉴权失败 (401)。请确认 API Key 来自 ${hint}。`;
  }
  if (status === 429) {
    return "API 额度不足或被限流 (429)。";
  }
  return `API 调用失败 (HTTP ${status})。${errorText.slice(0, 200)}`;
}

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

请在 \`.env.local\` 中配置 API Key（任选一个）：

\`\`\`
# 方式一：DeepSeek（推荐，国内可用，价格低）
DEEPSEEK_API_KEY=你的DeepSeek API Key
DEEPSEEK_BASE_URL=https://api.deepseek.com/v1
DEEPSEEK_MODEL=deepseek-chat

# 方式二：Moonshot / Kimi
MOONSHOT_API_KEY=你的Moonshot API Key
MOONSHOT_BASE_URL=https://api.moonshot.cn/v1
MOONSHOT_MODEL=kimi-k2.6
\`\`\`

配置后重启开发服务器，我将切换到真实模型模式。

---

> 提示：当前为 Mock 模式。即便没有 API Key，知识库检索功能完全可用。`;
  }

  return `## 没有找到相关资料（Mock 模式）

你好！我目前处于**本地知识库 Mock 模式**，没有连接真实 AI 模型。

对于你的问题「${question}」，我在博客知识库中暂时没有找到直接相关的资料。

### 建议

- 尝试用不同的关键词提问
- 在博客中补充相关内容（新建 .mdx 文件）
- 配置 AI 模型 API Key 后，我可以提供通用知识回答

---

> 提示：当前为 Mock 模式。知识库检索功能正常工作。`;
}

// ---- SSE helper ----

const encoder = new TextEncoder();

function sseEvent(data: Record<string, unknown>): string {
  return `data: ${JSON.stringify(data)}\n\n`;
}

// ---- streaming ----

/**
 * 流式调用模型，返回 ReadableStream（SSE 格式）
 *
 * 事件类型：
 * - { type: "chunk", content: "..." }  文本片段
 * - { type: "done", sources, mode, provider }  完成
 * - { type: "error", message: "..." }  错误（后跟 mock fallback）
 */
export async function streamChat(
  messages: ChatMessage[],
  sources?: { title: string; url: string; content: string }[],
  doneSources?: Record<string, unknown>[]
): Promise<ReadableStream<Uint8Array>> {
  const config = getModelConfig();

  // Mock 模式
  if (!config.isConfigured) {
    const answer = buildMockAnswer(messages, sources);
    return new ReadableStream({
      start(ctrl) {
        ctrl.enqueue(encoder.encode(sseEvent({ type: "chunk", content: answer })));
        ctrl.enqueue(
          encoder.encode(
            sseEvent({ type: "done", sources: doneSources || [], mode: "mock", provider: "mock" })
          )
        );
        ctrl.close();
      },
    });
  }

  // 真实模型 streaming
  const url = `${config.baseUrl.replace(/\/$/, "")}/chat/completions`;

  return new ReadableStream({
    async start(ctrl) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${config.apiKey}`,
          },
          body: JSON.stringify({
            model: config.model,
            messages,
            stream: true,
            temperature: 0.7,
          }),
        });

        if (!res.ok || !res.body) {
          const errorText = await res.text().catch(() => "");
          const errMsg = errorMessageForStatus(res.status, config, errorText);
          console.error("[LLM] stream error:", errMsg);
          ctrl.enqueue(encoder.encode(sseEvent({ type: "error", message: errMsg })));
          const mock = buildMockAnswer(messages, sources);
          ctrl.enqueue(encoder.encode(sseEvent({ type: "chunk", content: mock })));
          ctrl.enqueue(
            encoder.encode(
              sseEvent({ type: "done", sources: doneSources || [], mode: "error-fallback", provider: "mock" })
            )
          );
          ctrl.close();
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data: ")) continue;

            const payload = trimmed.slice(6);
            if (payload === "[DONE]") continue;

            try {
              const parsed = JSON.parse(payload);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                ctrl.enqueue(
                  encoder.encode(sseEvent({ type: "chunk", content }))
                );
              }
            } catch {
              // skip unparseable SSE lines
            }
          }
        }

        ctrl.enqueue(
          encoder.encode(
            sseEvent({
              type: "done",
              sources: doneSources || [],
              mode: "model",
              provider: config.provider,
            })
          )
        );
        ctrl.close();
      } catch (error) {
        const errMsg = error instanceof Error ? error.message : String(error);
        console.error("[LLM] stream exception:", errMsg);
        ctrl.enqueue(
          encoder.encode(sseEvent({ type: "error", message: `请求异常：${errMsg}` }))
        );
        const mock = buildMockAnswer(messages, sources);
        ctrl.enqueue(encoder.encode(sseEvent({ type: "chunk", content: mock })));
        ctrl.enqueue(
          encoder.encode(
            sseEvent({ type: "done", sources: doneSources || [], mode: "error-fallback", provider: "mock" })
          )
        );
        ctrl.close();
      }
    },
  });
}

// ---- non-streaming (保留兼容) ----

async function callModelAPI(
  messages: ChatMessage[],
  temperature: number = 0.7
): Promise<{ content: string; errorMessage?: string }> {
  const config = getModelConfig();

  if (!config.apiKey) {
    throw new Error("未配置 API Key");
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
      const errorText = await res.text().catch(() => "无法读取错误响应体");
      return {
        content: "",
        errorMessage: errorMessageForStatus(res.status, config, errorText),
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
    return { content: "", errorMessage: `API 请求异常：${errMsg}` };
  }
}

export async function generateAnswer(
  messages: ChatMessage[],
  sources?: { title: string; url: string; content: string }[]
): Promise<LLMResponse> {
  const config = getModelConfig();

  if (!config.isConfigured) {
    return {
      answer: buildMockAnswer(messages, sources),
      mode: "mock",
      provider: "mock",
    };
  }

  const result = await callModelAPI(messages);

  if (result.errorMessage) {
    console.error("[LLM] 调用失败:", result.errorMessage);
    console.error(
      "[LLM] 当前配置:",
      `provider=${config.provider}, model=${config.model}, baseUrl=${config.baseUrl}, key=${maskKey(config.apiKey)}`
    );
    const fallback = buildMockAnswer(messages, sources);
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
    provider: config.provider,
  };
}

export function getModeStatus() {
  const config = getModelConfig();
  return {
    mode: config.isConfigured ? ("model" as const) : ("mock" as const),
    model: config.model,
    baseUrl: config.baseUrl,
    provider: config.provider,
    misconfigured: false,
  };
}
