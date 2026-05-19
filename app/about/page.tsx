"use client";

import { motion } from "framer-motion";
import { Users, Target, BookOpen, Map, FolderGit2 } from "lucide-react";

const learningItems = [
  "Java Web 开发与 Spring Boot 框架",
  "数据库设计 MySQL / Redis",
  "前端开发 React / Next.js / Tailwind CSS",
  "AI Agent 开发与 LLM 应用",
  "OpenHarmony 系统学习与硬件开发",
  "数据结构与算法训练",
  "Git / GitHub 版本控制与协作",
];

const reasons = [
  {
    icon: BookOpen,
    title: "整理学习资料",
    desc: "把分散的笔记、代码片段、学习心得集中整理，方便自己查阅和复习，也希望能帮助到其他同学。",
  },
  {
    icon: Target,
    title: "记录踩坑经验",
    desc: "每次遇到的 bug、配置问题、环境搭建坑，都值得记录下来。下次遇到同样的问题就不用再花时间搜索了。",
  },
  {
    icon: FolderGit2,
    title: "展示项目成果",
    desc: "把课程设计、个人项目的开发过程、技术方案记录下来，形成自己的技术作品集。",
  },
  {
    icon: Map,
    title: "形成成长档案",
    desc: "记录从大一到毕业的技术成长轨迹，看到自己一步步变成更专业的开发者。",
  },
];

const roadmapSteps = [
  { step: "01", label: "基础语法", desc: "Java / Python / C 语言基础" },
  { step: "02", label: "数据结构与算法", desc: "LeetCode 刷题与算法笔记" },
  { step: "03", label: "数据库", desc: "MySQL / Redis 设计与优化" },
  { step: "04", label: "后端开发", desc: "Spring Boot / FastAPI 服务端" },
  { step: "05", label: "前端开发", desc: "React / Next.js / TypeScript" },
  { step: "06", label: "AI Agent", desc: "LLM 应用 / 提示词工程 / 工具调用" },
  { step: "07", label: "项目实战", desc: "完整项目开发与部署全流程" },
  { step: "08", label: "部署上线", desc: "Vercel / Docker / 云服务器" },
];


export default function AboutPage() {
  return (
    <div className="section-container">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm mb-4">
          <Users size={16} />
          关于我
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-3">
          关于 HDT
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          一名普通但热爱技术的计算机学生
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-20">
        {/* Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            你好！我是一名计算机相关专业的在校大学生。和很多计算机学生一样，
            我每天在代码、课程、项目和考试之间循环。但我发现，如果不把学到的东西记录下来，
            很容易遗忘，也很难看到自己的成长轨迹。
          </p>
          <p className="text-gray-400 leading-relaxed">
            所以我建立了这个博客。它不追求酷炫的技术展示，而是我作为一个学生，
            在学习过程中最真实的记录。每一篇文章背后，可能是一次课程设计的总结，
            一个配置环境的踩坑经历，或者是对某个新技术方向的最初探索。
          </p>
        </motion.section>

        {/* Currently Learning */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            📖 我正在学习
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {learningItems.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 p-4 glass-card"
              >
                <div className="w-2 h-2 rounded-full bg-primary-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Why this blog */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            💡 为什么建立这个博客
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((reason) => (
              <div key={reason.title} className="glass-card p-6">
                <reason.icon size={24} className="text-primary-400 mb-3" />
                <h3 className="font-semibold text-white mb-2">{reason.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Roadmap */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            🗺️ 技术成长路线
          </h2>
          <div className="glass-card p-8">
            <div className="space-y-5">
              {roadmapSteps.map((step, i) => (
                <div key={step.step} className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {step.step}
                  </div>
                  <div className="flex-1 pb-5 border-l-2 border-white/5 pl-5">
                    <h3 className="font-semibold text-white">{step.label}</h3>
                    <p className="text-gray-400 text-sm mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Closing */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-8"
        >
          <p className="text-gray-300 text-lg leading-relaxed italic">
            &ldquo;我不追求一开始就很强，但希望每一次记录，
            都能让我离真正的开发者更近一点。&rdquo;
          </p>
          <p className="text-gray-500 text-sm mt-4">— HDT</p>
        </motion.section>
      </div>
    </div>
  );
}
