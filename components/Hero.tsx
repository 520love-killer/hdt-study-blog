"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Code2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-[120px]" />
      </div>

      <div className="section-container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm mb-6">
              <Code2 size={16} />
              记录学习，整理成长
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              你好，我是{" "}
              <span className="gradient-text">HDT</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 mb-4 leading-relaxed">
              一名正在成长的计算机学生，记录代码、项目、AI 与大学学习之路。
            </p>

            <p className="text-gray-400 mb-8 leading-relaxed max-w-lg">
              这里会存放我的技术博客、课程笔记、项目经验、算法训练、AI Agent
              学习记录和开发踩坑。
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/blog" className="gradient-btn inline-flex items-center gap-2">
                <BookOpen size={18} />
                查看博客
                <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="glass-btn inline-flex items-center gap-2">
                浏览项目
              </Link>
            </div>
          </motion.div>

          {/* Anime student illustration placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Gradient placeholder card */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-500/20 via-purple-500/20 to-pink-500/20 border border-white/10 backdrop-blur-sm overflow-hidden">
                {/* Decorative grid */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />
                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-8xl animate-float">🎒</span>
                  <p className="text-gray-300 text-sm mt-4 text-center px-4">
                    二次元学生插画
                    <br />
                    <span className="text-gray-500 text-xs">
                      替换 public/images/anime-student.png
                    </span>
                  </p>
                </div>
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-[2rem] border border-primary-400/20 animate-glow opacity-30" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
