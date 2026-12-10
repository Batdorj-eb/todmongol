import type { Metadata } from "next";
import { BlogArticle } from "@/components/BlogArticle";

export const metadata: Metadata = { title: "Мэдээ" };

export default function BlogDetailPage() {
  return <BlogArticle id="1" />;
}
