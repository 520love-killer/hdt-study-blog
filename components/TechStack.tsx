"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Bot,
  Cpu,
  Database,
  GitBranch,
  Monitor,
  Smartphone,
  Binary,
} from "lucide-react";

const stacks = [
  { name: "Java Web", icon: Code2, color: "text-orange-400" },
  { name: "AI Agent", icon: Bot, color: "text-green-400" },
  { name: "OpenHarmony", icon: Cpu, color: "text-blue-400" },
  { name: "算法学习", icon: Binary, color: "text-yellow-400" },
  { name: "数据库", icon: Database, color: "text-cyan-400" },
  { name: "Git / GitHub", icon: GitBranch, color: "text-pink-400" },
  { name: "前端开发", icon: Monitor, color: "text-purple-400" },
  { name: "操作系统", icon: Smartphone, color: "text-indigo-400" },
];

export default function TechStack() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stacks.map((stack, index) => (
        <motion.div
          key={stack.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.06 }}
          className="glass-card card-hover p-5 flex flex-col items-center gap-3 text-center"
        >
          <stack.icon size={28} className={stack.color} />
          <span className="text-sm font-medium text-gray-300">{stack.name}</span>
        </motion.div>
      ))}
    </div>
  );
}
