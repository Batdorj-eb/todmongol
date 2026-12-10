import type { Metadata } from "next";
import { BlogCards } from "@/components/home/HomeSections";
import { Container, PageBanner } from "@/components/ui";
import { posts } from "@/lib/data";

export const metadata: Metadata = { title: "Мэдээ" };

export default function BlogsPage() {
  return (
    <>
      <PageBanner title="Мэдээ" crumb="Мэдээ" />
      <section className="py-[80px]">
        <Container>
          <BlogCards items={posts} />
        </Container>
      </section>
    </>
  );
}
