import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { ApiError, listCategories } from "@/lib/articles";

export const metadata: Metadata = { title: "Мэдээ оруулах" };

export default function NewArticlePage() {
  return (
    <>
      <h1 className="font-display mb-6 text-3xl">Мэдээ оруулах</h1>
      <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
        <NewArticleForm />
      </Suspense>
    </>
  );
}

async function NewArticleForm() {
  try {
    const { data } = await listCategories();
    return <ArticleForm categories={data} />;
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "Ангилал уншиж чадсангүй";
    return <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>;
  }
}
