"use client";

import { Zap } from "lucide-react";

interface QuickQuestionsProps {
  onSelect: (question: string) => void;
}

const quickQuestions = [
  "如何把项目上传到 GitHub？",
  "Java Web 应该怎么学？",
  "什么是 RAG？",
  "帮我找一下和 AI Agent 相关的资料",
  "根据我的博客，推荐一条学习路线",
  "我最近适合做什么项目？",
  "如何整理我的学习资料？",
  "Spring Boot 怎么入门？",
];

export default function QuickQuestions({ onSelect }: QuickQuestionsProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-1.5">
        <Zap size={14} className="text-yellow-400" />
        快捷提问
      </h3>
      <div className="flex flex-wrap gap-2">
        {quickQuestions.map((q) => (
          <button
            key={q}
            onClick={() => onSelect(q)}
            className="text-xs px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-gray-400
                       hover:bg-primary-500/10 hover:border-primary-500/25 hover:text-primary-300
                       transition-all duration-200"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
