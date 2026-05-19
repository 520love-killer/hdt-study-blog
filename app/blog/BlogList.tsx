"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import BlogCard from "@/components/BlogCard";
import SearchBar from "@/components/SearchBar";
import Tag from "@/components/Tag";
import type { BlogPost } from "@/lib/posts";

interface BlogListProps {
  posts: BlogPost[];
  categories: string[];
  tags: string[];
}

export default function BlogList({ posts, categories, tags }: BlogListProps) {
  const allPosts = posts;
  const allCategories = categories;
  const allTags = tags;

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("全部");
  const [selectedTag, setSelectedTag] = useState<string>("");

  const filteredPosts = useMemo(() => {
    let result: BlogPost[] = allPosts;

    if (selectedCategory !== "全部") {
      result = result.filter(
        (post) => post.frontmatter.category === selectedCategory
      );
    }

    if (selectedTag) {
      result = result.filter((post) =>
        post.frontmatter.tags.includes(selectedTag)
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (post) =>
          post.frontmatter.title.toLowerCase().includes(query) ||
          post.frontmatter.summary.toLowerCase().includes(query) ||
          post.frontmatter.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result;
  }, [allPosts, selectedCategory, selectedTag, search]);

  const categoryList = ["全部", ...allCategories];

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
          <BookOpen size={16} />
          博客文章
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-3">
          所有文章
        </h1>
        <p className="text-gray-400">记录学习过程中的思考和总结</p>
      </motion.div>

      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <SearchBar value={search} onChange={setSearch} />

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {categoryList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-full border transition-all ${
                selectedCategory === cat
                  ? "bg-primary-500/20 text-primary-300 border-primary-500/30"
                  : "bg-white/5 text-gray-400 border-white/10 hover:text-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="text-sm text-gray-500 mr-1">标签:</span>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
            >
              <Tag
                variant={selectedTag === tag ? "primary" : "default"}
                className="cursor-pointer hover:scale-105 transition-transform"
              >
                {tag}
              </Tag>
            </button>
          ))}
          {selectedTag && (
            <button
              onClick={() => setSelectedTag("")}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors ml-2"
            >
              清除筛选
            </button>
          )}
        </div>
      )}

      {/* Posts Grid */}
      {filteredPosts.length > 0 ? (
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center text-gray-400 py-20">
          <div className="text-6xl mb-4">📝</div>
          {allPosts.length === 0 ? (
            <>
              <p className="text-lg mb-2">还没有文章</p>
              <p className="text-sm">
                在 content/blog 目录中添加 .mdx 文件来创建你的第一篇文章
              </p>
            </>
          ) : (
            <>
              <p className="text-lg mb-2">没有找到匹配的文章</p>
              <p className="text-sm">试试调整搜索词或筛选条件</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
