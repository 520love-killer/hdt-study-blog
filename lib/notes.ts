export interface NoteCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  topics: string[];
}

export const noteCategories: NoteCategory[] = [
  {
    id: "algorithms",
    name: "算法与数据结构",
    description: "整理常见算法、数据结构的学习笔记和 LeetCode 刷题记录",
    icon: "🧮",
    topics: ["数组与链表", "树与图", "动态规划", "排序算法", "LeetCode 题解"],
  },
  {
    id: "java-web",
    name: "Java Web",
    description: "Java Web 开发、Spring Boot、MyBatis、Redis 等后端技术学习笔记",
    icon: "☕",
    topics: ["Java 基础", "Spring Boot", "MyBatis", "Redis", "RESTful API"],
  },
  {
    id: "database",
    name: "数据库 MySQL / Redis",
    description: "数据库设计、SQL 优化、Redis 缓存策略等学习记录",
    icon: "🗄️",
    topics: ["MySQL 基础", "SQL 优化", "索引设计", "Redis 命令", "缓存策略"],
  },
  {
    id: "ai-agent",
    name: "AI Agent",
    description: "AI Agent 开发、LLM 应用、提示词工程、工具调用等前沿技术探索",
    icon: "🤖",
    topics: ["LLM API", "Agent 架构", "工具调用", "提示词工程", "RAG"],
  },
  {
    id: "openharmony",
    name: "OpenHarmony",
    description: "OpenHarmony 系统学习、应用开发、硬件适配等记录",
    icon: "🔧",
    topics: ["系统架构", "应用开发", "硬件适配", "Hi3861", "分布式"],
  },
  {
    id: "git-github",
    name: "Git 与 GitHub",
    description: "Git 版本控制、GitHub 协作、CI/CD 等实用技能",
    icon: "📦",
    topics: ["Git 基础", "分支管理", "PR 流程", "GitHub Actions", "开源协作"],
  },
  {
    id: "os",
    name: "操作系统",
    description: "操作系统原理、Linux 使用、进程线程等基础知识",
    icon: "💻",
    topics: ["进程管理", "内存管理", "文件系统", "Linux 命令", "Shell 脚本"],
  },
  {
    id: "frontend",
    name: "前端开发",
    description: "HTML/CSS/JS、React、Next.js、Tailwind CSS 等前端技术",
    icon: "🎨",
    topics: ["HTML/CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
];
