import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DeleteCategoryButton } from "@/components/admin/DeleteCategoryButton";
import { TreeList } from "@/components/admin/TreeList";
import { ApiError, listCategories } from "@/lib/articles";
import { flattenTree } from "@/lib/tree";

export const metadata: Metadata = { title: "Ангилал" };

export default function CategoriesPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
      <CategoryList />
    </Suspense>
  );
}

async function CategoryList() {
  try {
    const { data } = await listCategories();
    const rows = flattenTree(data).map(({ item, depth }) => ({
      id: item.id,
      depth,
      title: item.name,
      detail: `Эрэмбэ ${item.sortOrder}`,
      editHref: `/admin/categories/${item.id}`,
      childHref: `/admin/categories/new?parent=${item.id}`,
      remove: <DeleteCategoryButton id={item.id} name={item.name} />,
    }));
    return (
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl">Ангилал</h1>
            <p className="mt-1 text-sm text-muted">{data.length} ангилал. Мэдээнд сонгогдоно.</p>
          </div>
          <Link href="/admin/categories/new" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark">
            Ангилал нэмэх
          </Link>
        </div>
        <TreeList empty="Ангилал алга." rows={rows} />
      </div>
    );
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "Ангиллыг уншиж чадсангүй";
    return (
      <div>
        <h1 className="font-display text-3xl">Ангилал</h1>
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
      </div>
    );
  }
}
