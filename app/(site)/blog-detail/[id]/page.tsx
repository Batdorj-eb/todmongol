import type { Metadata } from "next";
import { BlogArticle, getPost } from "@/components/BlogArticle";
import { posts } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const post = getPost(id);
  return { title: post?.title ?? "Мэдээ" };
}

export default async function BlogDetailById({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BlogArticle id={id} />;
}
