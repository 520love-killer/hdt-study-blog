"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, Database, Cpu, BookOpen } from "lucide-react";
import AgentChat from "@/components/AgentChat";
import AgentRoleSelector from "@/components/AgentRoleSelector";
import QuickQuestions from "@/components/QuickQuestions";
import StatusBadge from "@/components/StatusBadge";
import { getAgentRoles } from "@/lib/agent-roles";

const roles = getAgentRoles();

interface AgentStatus {
  mode: string;
  model: string;
  baseUrl: string;
  provider: string;
  misconfigured?: boolean;
}

export default function AgentPage() {
  const [selectedRole, setSelectedRole] = useState("teacher");
  const [status, setStatus] = useState<AgentStatus | null>(null);

  useEffect(() => {
    fetch("/api/agent/chat")
      .then((r) => r.json())
      .then((data) => setStatus(data))
      .catch(() => setStatus(null));
  }, []);

  const currentRole = roles.find((r) => r.id === selectedRole);

  const isModel = status?.mode === "model";
  const isMock = status?.mode === "mock" || !status;
  const isMisconfigured = status?.misconfigured;

  return (
    <div className="section-container !py-8 sm:!py-12 h-screen overflow-hidden flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm mb-4">
          <Bot size={16} />
          AI 学习舱
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-3">
          HDT AI 学习助手
        </h1>
        <p className="text-gray-400 max-w-lg mx-auto">
          连接我的博客知识库，像老师一样帮我检索资料、解释概念、整理学习路线。
        </p>
      </motion.div>

      {/* Main Layout */}
      <div className="grid lg:grid-cols-[300px_1fr] gap-6 max-w-6xl mx-auto w-full flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4 overflow-y-auto"
        >
          {/* Current Role Card */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-xl">
                {currentRole?.icon || "🤖"}
              </div>
              <div>
                <div className="text-sm font-semibold text-white">
                  {currentRole?.name || "AI 助手"}
                </div>
                <div className="text-xs text-gray-400">当前身份</div>
              </div>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              {currentRole?.description || "选择一个身份开始对话"}
            </p>
          </div>

          {/* Agent Role Selector */}
          <div className="glass-card p-5">
            <AgentRoleSelector
              roles={roles}
              selectedRole={selectedRole}
              onSelect={setSelectedRole}
            />
          </div>

          {/* Knowledge Base Status */}
          <div className="glass-card p-5 space-y-3">
            <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-1.5">
              <Database size={14} className="text-primary-400" />
              知识库状态
            </h3>
            <div className="space-y-2">
              <StatusBadge
                label="博客文章已接入"
                variant="success"
              />
              <StatusBadge
                label="资料库已接入"
                variant="success"
              />
              <StatusBadge
                label="项目数据已接入"
                variant="success"
              />
              <StatusBadge
                label="关键词检索模式"
                variant="info"
              />
            </div>
          </div>

          {/* Model Status */}
          <div className="glass-card p-5 space-y-3">
            <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-1.5">
              <Cpu size={14} className="text-primary-400" />
              模型状态
            </h3>
            <div className="space-y-2">
              {isMisconfigured ? (
                <StatusBadge
                  label="配置错误"
                  variant="warning"
                />
              ) : isModel ? (
                <StatusBadge
                  label={`${status?.model || "模型"} 运行中`}
                  variant="success"
                />
              ) : (
                <StatusBadge
                  label="本地 Mock 模式"
                  variant="warning"
                />
              )}
              <StatusBadge
                label="OpenAI-compatible"
                variant="default"
              />
            </div>
            {isMisconfigured ? (
              <p className="text-xs text-yellow-400/90">
                检测到 Kimi Code / Claude Code 地址。请改用 Moonshot 普通开放平台 API。
              </p>
            ) : isModel ? (
              <p className="text-xs text-gray-500 mt-2">
                当前使用真实模型：{status?.model}
              </p>
            ) : (
              <p className="text-xs text-gray-500 mt-2">
                未配置 API Key 或 Key 无效。Agent 使用本地知识库回答。
                详见 .env.example。
              </p>
            )}
          </div>

          {/* Quick Questions */}
          <div className="glass-card p-5">
            <QuickQuestions
              onSelect={(q) => {
                const textarea = document.querySelector(
                  "textarea"
                ) as HTMLTextAreaElement;
                if (textarea) {
                  textarea.value = q;
                  textarea.dispatchEvent(new Event("input", { bubbles: true }));
                  textarea.focus({ preventScroll: true });
                }
              }}
            />
          </div>
        </motion.aside>

        {/* Right Chat Area */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card overflow-hidden flex flex-col min-h-0"
        >
          <AgentChat selectedRole={selectedRole} />
        </motion.div>
      </div>
    </div>
  );
}
