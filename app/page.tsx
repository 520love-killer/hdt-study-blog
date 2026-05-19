import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import BlogCard from "@/components/BlogCard";
import ProjectCard from "@/components/ProjectCard";
import TechStack from "@/components/TechStack";
import { getAllPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";

const timelineSteps = [
  { label: "基础语法", desc: "Java / Python / C" },
  { label: "数据结构与算法", desc: "LeetCode / 算法笔记" },
  { label: "数据库", desc: "MySQL / Redis" },
  { label: "后端开发", desc: "Spring Boot / FastAPI" },
  { label: "前端开发", desc: "React / Next.js" },
  { label: "AI Agent", desc: "LLM / 工具调用" },
  { label: "项目实战", desc: "完整项目经验" },
  { label: "部署上线", desc: "Vercel / 云服务器" },
];

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);
  const featuredProjects = projects.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Tech Stack */}
      <section className="py-16 sm:py-20">
        <div className="section-container !py-0">
          <SectionTitle
            title="技术方向"
            subtitle="我正在学习和探索的领域"
          />
          <TechStack />
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-16 sm:py-20">
        <div className="section-container !py-0">
          <div className="flex items-center justify-between mb-12">
            <SectionTitle title="最新文章" subtitle="记录学习与成长" />
          </div>

          {recentPosts.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {recentPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
              <div className="text-center">
                <Link
                  href="/blog"
                  className="glass-btn inline-flex items-center gap-2"
                >
                  查看全部文章
                  <ArrowRight size={16} />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-400 py-12">
              <p className="text-lg mb-2">还没有文章</p>
              <p className="text-sm">
                在 content/blog 目录中添加 .mdx 文件来创建你的第一篇文章
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 sm:py-20">
        <div className="section-container !py-0">
          <SectionTitle
            title="精选项目"
            subtitle="我参与和开发的项目"
          />

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/projects"
              className="glass-btn inline-flex items-center gap-2"
            >
              查看全部项目
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Learning Roadmap */}
      <section className="py-16 sm:py-20">
        <div className="section-container !py-0">
          <SectionTitle
            title="我的技术成长路线"
            subtitle="从基础到实战的学习路径"
          />

          <div className="glass-card p-8 sm:p-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {timelineSteps.map((step, index) => (
                <div
                  key={step.label}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step number */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm mb-3 shadow-lg shadow-primary-500/25">
                    {index + 1}
                  </div>
                  {/* Label */}
                  <span className="text-sm font-medium text-gray-200">
                    {step.label}
                  </span>
                  <span className="text-xs text-gray-500 mt-1">
                    {step.desc}
                  </span>

                  {/* Connector line */}
                  {index < timelineSteps.length - 1 && (
                    <div className="hidden sm:block absolute top-5 left-[calc(50%+20px)] w-[calc(100%-40px)] h-px bg-gradient-to-r from-primary-500/40 to-purple-500/40" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
