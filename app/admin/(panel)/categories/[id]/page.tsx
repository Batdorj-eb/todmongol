import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryForm } from "@/components/admin/CategoryForm";
import { ApiError, getCategory, listCategories } from "@/lib/articles";

export const metadata: Metadata = { title: "Ангилал засах" };

export default function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
      <Editor params={params} />
    </Suspense>
  );
}

async function Editor({ params }: { params: Promise<{ id: string }> }) {
  const numericId = Number((await params).id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();
  try {
    const [{ data }, categories] = await Promise.all([getCategory(numericId), listCategories()]);
    return (
      <>
        <h1 className="font-display mb-6 text-3xl">Ангилал засах</h1>
        <CategoryForm category={data} categories={categories.data} />
      </>
    );
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    const message = error instanceof ApiError ? error.message : "Ангиллыг уншиж чадсангүй";
    return (
      <>
        <h1 className="font-display mb-6 text-3xl">Ангилал засах</h1>
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
      </>
    );
  }
}
