import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Tag from "./Tag";
import type { NoteCategory } from "@/lib/notes";

interface NoteCardProps {
  note: NoteCategory;
  className?: string;
}

export default function NoteCard({ note, className }: NoteCardProps) {
  return (
    <div className={cn("glass-card card-hover p-6 group", className)}>
      {/* Icon */}
      <div className="text-4xl mb-4">{note.icon}</div>

      {/* Name */}
      <h3 className="text-lg font-semibold text-white group-hover:text-primary-300 transition-colors mb-2">
        {note.name}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed mb-4">
        {note.description}
      </p>

      {/* Topics */}
      <div className="flex flex-wrap gap-2 mb-5">
        {note.topics.slice(0, 3).map((topic) => (
          <Tag key={topic} variant="primary">
            {topic}
          </Tag>
        ))}
        {note.topics.length > 3 && (
          <Tag variant="outline">+{note.topics.length - 3}</Tag>
        )}
      </div>

      {/* Enter button */}
      <Link
        href={`/notes/${note.id}`}
        className="inline-flex items-center gap-1.5 text-sm text-primary-400 hover:text-primary-300 transition-colors font-medium"
      >
        进入分类
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}
