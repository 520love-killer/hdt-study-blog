import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Tag from "@/components/Tag";
import { noteCategories } from "@/lib/notes";

interface PageProps {
  params: { id: string };
}

export default function NoteDetailPage({ params }: PageProps) {
  const note = noteCategories.find((n) => n.id === params.id);

  if (!note) {
    notFound();
  }

  return (
    <div className="section-container">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          返回资料库
        </Link>

        <div className="glass-card p-8 sm:p-12 text-center mb-10">
          <div className="text-6xl mb-6">{note.icon}</div>
          <h1 className="text-3xl font-bold text-white mb-4">{note.name}</h1>
          <p className="text-gray-400 max-w-lg mx-auto">{note.description}</p>
        </div>

        {/* Topics */}
        <div className="glass-card p-8">
          <h2 className="text-xl font-semibold text-white mb-6">
            推荐记录内容
          </h2>
          <div className="flex flex-wrap gap-3">
            {note.topics.map((topic) => (
              <Tag key={topic} variant="primary">
                {topic}
              </Tag>
            ))}
          </div>
        </div>

        <div className="mt-10 p-8 glass-card text-center">
          <p className="text-gray-400 text-sm">
            这个分类的文章和笔记会持续更新。请通过博客页面查看已发布的文章。
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 mt-4 text-primary-400 hover:text-primary-300 transition-colors text-sm font-medium"
          >
            查看博客文章
          </Link>
        </div>
      </div>
    </div>
  );
}
