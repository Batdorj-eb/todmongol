import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleList } from "@/components/admin/ArticleList";

export const metadata: Metadata = { title: "Мэдээлэл" };

export default function AdminArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
      <ArticleList searchParams={searchParams} />
    </Suspense>
  );
}
