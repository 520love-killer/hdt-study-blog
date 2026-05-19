import Link from "next/link";
import { Calendar, Clock, Tag as TagIcon, Folder } from "lucide-react";
import Tag from "./Tag";
import type { BlogPost } from "@/lib/posts";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const { frontmatter, slug, readingTime } = post;

  return (
    <Link href={`/blog/${slug}`}>
      <article className="glass-card card-hover p-6 group cursor-pointer h-full flex flex-col">
        {/* Category & Date */}
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Folder size={12} />
            {frontmatter.category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {frontmatter.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {readingTime} min
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white group-hover:text-primary-300 transition-colors mb-3 line-clamp-2">
          {frontmatter.title}
        </h3>

        {/* Summary */}
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
          {frontmatter.summary}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {frontmatter.tags.slice(0, 3).map((tag) => (
            <Tag key={tag} variant="primary">
              {tag}
            </Tag>
          ))}
          {frontmatter.tags.length > 3 && (
            <Tag variant="outline">+{frontmatter.tags.length - 3}</Tag>
          )}
        </div>
      </article>
    </Link>
  );
}
