export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  status: "learning" | "developing" | "completed" | "planned";
  image?: string;
}

export const statusLabels: Record<Project["status"], string> = {
  learning: "学习中",
  developing: "开发中",
  completed: "已完成",
  planned: "计划中",
};

export const statusColors: Record<Project["status"], string> = {
  learning: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  developing: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  completed: "bg-green-500/20 text-green-300 border-green-500/30",
  planned: "bg-gray-500/20 text-gray-300 border-gray-500/30",
};

export const projects: Project[] = [
  {
    id: "openharmony-env-monitor",
    name: "OpenHarmony 环境监测系统",
    description:
      "基于 OpenHarmony / Hi3861 环境的硬件数据监测项目，后续计划接入真实传感器数据和 Agent 分析能力，实现智能环境感知与预警。",
    techStack: ["OpenHarmony", "Hi3861", "IoT", "前端可视化", "Agent"],
    githubUrl: "https://github.com/HDT-Tech/env-monitor",
    demoUrl: "",
    status: "developing",
  },
  {
    id: "java-web-glasses-shop",
    name: "Java Web 眼镜店销售经营系统",
    description:
      "面向课程设计的 Java Web 管理系统，包含商品管理、库存管理、销售记录、用户系统、数据库操作、Redis 缓存和云端部署等完整模块。",
    techStack: ["Java Web", "MySQL", "Redis", "Spring Boot", "云部署"],
    githubUrl: "https://github.com/HDT-Tech/glasses-shop",
    demoUrl: "",
    status: "completed",
  },
  {
    id: "ai-agent-learning",
    name: "AI Agent 学习项目",
    description:
      "围绕 AI Agent 开发的学习型项目，练习工具调用、提示词工程、API 接入和自动化任务编排，探索智能体在实际场景中的应用。",
    techStack: ["Python", "FastAPI", "LLM API", "Agent", "Prompt Engineering"],
    githubUrl: "https://github.com/HDT-Tech/ai-agent-lab",
    demoUrl: "",
    status: "learning",
  },
  {
    id: "tech-blog",
    name: "个人技术博客系统",
    description:
      "用于记录大学期间技术学习、项目经验、课程笔记和开发踩坑的个人博客网站，支持 Markdown/MDX 写作和 Vercel 一键部署。",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MDX", "Vercel"],
    githubUrl: "https://github.com/HDT-Tech/tech-blog",
    demoUrl: "",
    status: "developing",
  },
];
