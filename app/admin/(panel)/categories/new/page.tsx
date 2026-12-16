import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryForm } from "@/components/admin/CategoryForm";
import { ApiError, listCategories } from "@/lib/articles";

export const metadata: Metadata = { title: "Ангилал нэмэх" };

export default function NewCategoryPage({ searchParams }: { searchParams: Promise<{ parent?: string | string[] }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
      <NewCategory searchParams={searchParams} />
    </Suspense>
  );
}

function parentFrom(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

async function NewCategory({ searchParams }: { searchParams: Promise<{ parent?: string | string[] }> }) {
  const requested = parentFrom((await searchParams).parent);
  try {
    const { data } = await listCategories();
    const parentId = requested && data.some((item) => item.id === requested) ? requested : null;
    const siblings = data.filter((item) => item.parentId === parentId);
    const sortOrder = siblings.reduce((max, item) => Math.max(max, item.sortOrder), -1) + 1;
    return (
      <>
        <h1 className="font-display mb-6 text-3xl">Ангилал нэмэх</h1>
        <CategoryForm categories={data} parentId={parentId} sortOrder={sortOrder} />
      </>
    );
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "Ангиллыг уншиж чадсангүй";
    return (
      <>
        <h1 className="font-display mb-6 text-3xl">Ангилал нэмэх</h1>
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
      </>
    );
  }
}
