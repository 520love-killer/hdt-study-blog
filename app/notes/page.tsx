"use client";

import { motion } from "framer-motion";
import { Library } from "lucide-react";
import NoteCard from "@/components/NoteCard";
import { noteCategories } from "@/lib/notes";

export default function NotesPage() {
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
          <Library size={16} />
          学习资料
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-3">
          资料库
        </h1>
        <p className="text-gray-400">
          按分类整理的学习笔记和技术资料
        </p>
      </motion.div>

      {/* Categories Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {noteCategories.map((note, index) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
          >
            <NoteCard note={note} />
          </motion.div>
        ))}
      </div>

      {/* Coming soon note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-16 p-8 glass-card text-center max-w-2xl mx-auto"
      >
        <h3 className="text-lg font-semibold text-white mb-3">
          📝 资料持续更新中
        </h3>
        <p className="text-gray-400 text-sm">
          我会陆续将学习笔记、课程总结和技术资料整理到各个分类中。
          目前博客文章是最主要的更新内容，资料库的详细页面正在建设中。
        </p>
      </motion.div>
    </div>
  );
}
