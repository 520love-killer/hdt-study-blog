"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Trash2, Loader2, User, Bot, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SourceCard from "./SourceCard";
import type { SourceType } from "@/lib/knowledge";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  mode?: string;
  errorMessage?: string;
}

interface ChatSource {
  title: string;
  url: string;
  summary: string;
  sourceType: SourceType;
  score: number;
  tags?: string[];
}

interface AgentChatProps {
  selectedRole: string;
}

function getModeLabel(mode?: string) {
  switch (mode) {
    case "model":
      return { text: "真实模型模式", variant: "success" as const };
    case "mock":
      return { text: "本地知识库 Mock 模式", variant: "warning" as const };
    case "error-fallback":
      return { text: "模型接口异常，已切换本地知识库模式", variant: "warning" as const };
    default:
      return null;
  }
}

function isConversationMessage(m: Message) {
  return !m.id.startsWith("welcome");
}

export default function AgentChat({ selectedRole }: AgentChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "你好！我是 **HDT AI 学习助手** 🎒\n\n我连接了你的博客知识库，可以帮你：\n\n- 📖 检索学习资料和博客文章\n- 💡 解释技术概念\n- 🗺️ 推荐学习路线\n- 💻 分析代码问题\n- 🎯 面试准备\n\n在左侧选择一个身份，然后开始提问吧！",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    const el = messagesContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  };

  // 消息更新时自动滚动（仅滚动消息容器，不影响页面）
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    // 构建历史（当前对话中已完成的消息，不包括欢迎消息）
    const history = messages
      .filter(isConversationMessage)
      .map((m) => ({ role: m.role as "user" | "assistant", content: m.content }));

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const assistantId = `assistant-${Date.now() + 1}`;
    const assistantPlaceholder: Message = {
      id: assistantId,
      role: "assistant",
      content: "",
    };

    setMessages((prev) => [...prev, userMsg, assistantPlaceholder]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/agent/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          role: selectedRole,
          history,
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error(`HTTP ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // SSE events are separated by \n\n
        const parts = buffer.split("\n\n");
        buffer = parts.pop() || "";

        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith("data: ")) continue;

          try {
            const event = JSON.parse(line.slice(6));

            if (event.type === "chunk") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + (event.content || "") }
                    : m
                )
              );
            } else if (event.type === "done") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        sources: event.sources || [],
                        mode: event.mode,
                      }
                    : m
                )
              );
            } else if (event.type === "error") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, errorMessage: event.message }
                    : m
                )
              );
            }
          } catch {
            // skip unparseable SSE lines
          }
        }
      }
    } catch (error) {
      const errMsg =
        error instanceof Error ? error.message : "未知错误";
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  m.content ||
                  "抱歉，连接 AI 助手时遇到网络错误。请检查网络连接后重试。",
                mode: "error-fallback",
                errorMessage: `网络错误：${errMsg}`,
              }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearMessages = () => {
    setMessages([
      {
        id: "welcome-clear",
        role: "assistant",
        content: "对话已清空。有什么我可以帮你的吗？",
      },
    ]);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        <AnimatePresence>
          {messages.map((msg) => {
            const modeInfo = getModeLabel(msg.mode);
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                {/* Message bubble */}
                <div className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={16} className="text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] ${
                      msg.role === "user"
                        ? "bg-primary-500/15 border border-primary-500/20 rounded-2xl rounded-br-md"
                        : "glass-card rounded-2xl rounded-bl-md"
                    } px-4 py-3`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-invert prose-sm max-w-none">
                        {msg.content ? (
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {msg.content}
                          </ReactMarkdown>
                        ) : (
                          <span className="text-gray-500 italic">
                            思考中...
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-200 whitespace-pre-wrap">
                        {msg.content}
                      </p>
                    )}

                    {/* Mode / Error indicator */}
                    {(modeInfo || msg.errorMessage) && (
                      <div className="mt-2 pt-2 border-t border-white/5 space-y-1">
                        {modeInfo && (
                          <span className={`text-xs inline-flex items-center gap-1 ${
                            modeInfo.variant === "success" ? "text-green-400" : "text-yellow-400"
                          }`}>
                            {modeInfo.variant === "success" ? "●" : "●"}
                            {modeInfo.text}
                          </span>
                        )}
                        {msg.errorMessage && (
                          <div className="flex items-start gap-1.5 text-xs text-yellow-400/90 bg-yellow-500/10 rounded-md px-2 py-1.5">
                            <AlertCircle size={12} className="mt-0.5 flex-shrink-0" />
                            <span>{msg.errorMessage}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <User size={16} className="text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Sources */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="ml-11 space-y-2">
                    <p className="text-xs text-gray-500 font-medium">
                      📚 参考资料（{msg.sources.length} 条）
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {msg.sources.map((source, i) => (
                        <SourceCard
                          key={`${source.title}-${i}`}
                          title={source.title}
                          url={source.url}
                          summary={source.summary}
                          sourceType={source.sourceType}
                          score={source.score}
                          tags={source.tags}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Loading indicator */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 text-gray-400 text-sm"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
              <Loader2 size={16} className="text-white animate-spin" />
            </div>
            AI 正在检索你的知识库...
          </motion.div>
        )}

      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-white/10">
        <div className="flex gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入你的问题... (Enter 发送, Shift+Enter 换行)"
            rows={1}
            className="flex-1 bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-200
                       placeholder:text-gray-500 resize-none focus:outline-none focus:border-primary-500/40
                       transition-all min-h-[44px] max-h-32"
            style={{ height: "auto" }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = "auto";
              target.style.height = target.scrollHeight + "px";
            }}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-r from-primary-600 to-purple-600
                       hover:from-primary-500 hover:to-purple-500 disabled:opacity-30 disabled:cursor-not-allowed
                       flex items-center justify-center transition-all active:scale-95"
          >
            <Send size={18} className="text-white" />
          </button>
        </div>

        {/* Clear button */}
        {messages.length > 1 && (
          <button
            onClick={clearMessages}
            className="mt-3 text-xs text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-1"
          >
            <Trash2 size={12} />
            清空对话
          </button>
        )}
      </div>
    </div>
  );
}
