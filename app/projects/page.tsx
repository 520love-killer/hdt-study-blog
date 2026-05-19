"use client";

import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <div className="section-container">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm mb-4">
          <FolderGit2 size={16} />
          项目展示
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-3">
          我的项目
        </h1>
        <p className="text-gray-400">
          我在学习和实践过程中参与开发的项目
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      {/* Note about projects */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-16 p-8 glass-card text-center max-w-2xl mx-auto"
      >
        <h3 className="text-lg font-semibold text-white mb-3">
          更多项目正在路上 🚀
        </h3>
        <p className="text-gray-400 text-sm">
          我持续在学习新技术和开发新项目。如果对我的项目感兴趣或想交流合作，
          欢迎通过 GitHub 联系我。
        </p>
      </motion.div>
    </div>
  );
}
