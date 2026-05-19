import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Calendar, Clock, Folder, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Tag from "@/components/Tag";
import TableOfContents from "@/components/TableOfContents";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return { title: "文章不存在" };
  }
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.summary,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="section-container">
      <div className="max-w-4xl mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          返回博客列表
        </Link>

        {/* Article header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
            {post.frontmatter.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400 mb-4">
            <span className="flex items-center gap-1.5">
              <Calendar size={15} />
              {post.frontmatter.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Folder size={15} />
              {post.frontmatter.category}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={15} />
              {post.readingTime} 分钟阅读
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.frontmatter.tags.map((tag) => (
              <Tag key={tag} variant="primary">
                {tag}
              </Tag>
            ))}
          </div>
        </header>

        {/* Content + TOC */}
        <div className="lg:grid lg:grid-cols-[1fr_200px] lg:gap-10">
          <article className="min-w-0">
            <MDXRemote
              source={post.content}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeSlug, rehypeHighlight],
                },
              }}
            />
          </article>

          {/* Table of Contents sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
