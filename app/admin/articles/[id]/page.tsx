import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { ApiError, getArticle, listCategories } from "@/lib/articles";

export const metadata: Metadata = { title: "Мэдээ засах" };

export default function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
      <Editor params={params} />
    </Suspense>
  );
}

async function Editor({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  try {
    const [{ data }, categories] = await Promise.all([getArticle(numericId), listCategories()]);
    return (
      <>
        <h1 className="font-display mb-6 text-3xl">Мэдээ засах</h1>
        <ArticleForm article={data} categories={categories.data} />
      </>
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    const message = error instanceof ApiError ? error.message : "Мэдээллийг уншиж чадсангүй";
    return (
      <>
        <h1 className="font-display mb-6 text-3xl">Мэдээ засах</h1>
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
      </>
    );
  }
}
