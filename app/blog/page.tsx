import { getAllPosts, getAllCategories, getAllTags } from "@/lib/posts";
import BlogList from "./BlogList";

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const tags = getAllTags();

  return <BlogList posts={posts} categories={categories} tags={tags} />;
}
