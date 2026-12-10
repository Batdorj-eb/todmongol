import type { Metadata } from "next";
import Link from "next/link";
import { BlogSidebar } from "@/components/BlogArticle";
import { Container, PageBanner } from "@/components/ui";
import { posts } from "@/lib/data";

export const metadata: Metadata = { title: "Мэдээ" };

export default function BlogSidebarPage() {
  return (
    <>
      <PageBanner title="Мэдээ" crumb="Мэдээ" />
      <section className="py-[80px]">
        <Container className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.id} className="grid gap-5 rounded-lg bg-surface p-4 shadow ring-1 ring-line md:grid-cols-[220px_1fr]">
                <img src={post.image} alt="" className="h-44 w-full rounded-lg object-cover" />
                <div>
                  <p className="text-xs text-muted">{post.date}</p>
                  <h2 className="font-display mt-1 text-2xl">
                    <Link href={`/blog-detail/${post.id}`} className="hover:text-primary">{post.title}</Link>
                  </h2>
                  <p className="mt-2 text-sm text-muted">{post.desc}</p>
                  <Link href={`/blog-detail/${post.id}`} className="mt-3 inline-block text-sm font-medium text-primary">Цааш унших ›</Link>
                </div>
              </article>
            ))}
          </div>
          <BlogSidebar />
        </Container>
      </section>
    </>
  );
}
