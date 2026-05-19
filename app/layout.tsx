import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "HDT Study Blog - 技术学习博客",
    template: "%s | HDT Study Blog",
  },
  description:
    "一个计算机学生的技术成长空间，记录代码、项目、AI 与大学学习之路",
  keywords: [
    "技术博客",
    "Java Web",
    "AI Agent",
    "OpenHarmony",
    "算法",
    "数据库",
    "GitHub",
    "大学生",
    "编程学习",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
