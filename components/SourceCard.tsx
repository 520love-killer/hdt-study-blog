import Link from "next/link";
import { FileText, BookOpen, FolderGit2, ExternalLink } from "lucide-react";
import Tag from "./Tag";
import type { SourceType } from "@/lib/knowledge";

interface SourceCardProps {
  title: string;
  url: string;
  summary: string;
  sourceType: SourceType;
  score: number;
  tags?: string[];
}

const sourceTypeConfig: Record<
  SourceType,
  { icon: typeof FileText; label: string }
> = {
  blog: { icon: FileText, label: "博客" },
  note: { icon: BookOpen, label: "资料库" },
  project: { icon: FolderGit2, label: "项目" },
};

export default function SourceCard({
  title,
  url,
  summary,
  sourceType,
  score,
  tags,
}: SourceCardProps) {
  const config = sourceTypeConfig[sourceType];

  return (
    <Link
      href={url}
      target={url.startsWith("http") ? "_blank" : undefined}
      rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
      className="block glass-card p-4 card-hover group"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <config.icon size={15} className="text-primary-400 flex-shrink-0" />
          <span className="text-xs text-primary-300 bg-primary-500/10 px-2 py-0.5 rounded-full flex-shrink-0">
            {config.label}
          </span>
          <span className="text-xs text-gray-500 flex-shrink-0">
            相关度 {Math.min(score, 99)}
          </span>
        </div>
        <ExternalLink
          size={14}
          className="text-gray-600 group-hover:text-primary-400 transition-colors flex-shrink-0"
        />
      </div>

      <h4 className="text-sm font-medium text-white group-hover:text-primary-300 transition-colors mb-1 line-clamp-1">
        {title}
      </h4>

      <p className="text-xs text-gray-400 line-clamp-2 mb-2">{summary}</p>

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tags.slice(0, 3).map((tag) => (
            <Tag key={tag} variant="primary">
              {tag}
            </Tag>
          ))}
        </div>
      )}
    </Link>
  );
}
