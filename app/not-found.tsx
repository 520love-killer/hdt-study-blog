import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <div className="text-8xl mb-6">🔍</div>
        <h1 className="text-3xl font-bold text-white mb-3">页面未找到</h1>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          你查找的页面不存在或已被移动。请检查链接是否正确，或返回首页浏览其他内容。
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/" className="gradient-btn inline-flex items-center gap-2">
            <Home size={18} />
            返回首页
          </Link>
          <Link href="/blog" className="glass-btn inline-flex items-center gap-2">
            <ArrowLeft size={18} />
            浏览博客
          </Link>
        </div>
      </div>
    </div>
  );
}
