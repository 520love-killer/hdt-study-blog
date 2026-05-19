import { Github, BookOpen } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-surface-dark/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2.5 text-white font-bold text-lg">
              <BookOpen size={20} className="text-primary-400" />
              HDT Study Blog
            </div>
            <p className="text-gray-500 text-sm text-center md:text-left">
              记录代码、项目、AI 与大学学习之路
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a
              href="https://github.com/HDT-Tech"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>
            Built with Next.js & Tailwind CSS &middot; &copy; {year} HDT Study
            Blog
          </p>
        </div>
      </div>
    </footer>
  );
}
