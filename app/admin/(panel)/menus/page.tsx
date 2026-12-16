import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DeleteMenuButton } from "@/components/admin/DeleteMenuButton";
import { TreeList } from "@/components/admin/TreeList";
import { ApiError } from "@/lib/articles";
import { listMenus } from "@/lib/menus";
import { flattenTree } from "@/lib/tree";

export const metadata: Metadata = { title: "Цэс" };

export default function MenusPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
      <MenuList />
    </Suspense>
  );
}

async function MenuList() {
  try {
    const { data } = await listMenus();
    const rows = flattenTree(data).map(({ item, depth }) => ({
      id: item.id,
      depth,
      title: item.label,
      detail: `${item.href} · эрэмбэ ${item.sortOrder}`,
      editHref: `/admin/menus/${item.id}`,
      childHref: `/admin/menus/new?parent=${item.id}`,
      remove: <DeleteMenuButton id={item.id} name={item.label} />,
    }));
    return (
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl">Цэс</h1>
            <p className="mt-1 text-sm text-muted">{data.length} цэс. Сайтын толгой цэсэнд харагдана.</p>
          </div>
          <Link href="/admin/menus/new" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark">
            Цэс нэмэх
          </Link>
        </div>
        <TreeList empty="Цэс алга." rows={rows} />
      </div>
    );
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "Цэсийг уншиж чадсангүй";
    return (
      <div>
        <h1 className="font-display text-3xl">Цэс</h1>
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
      </div>
    );
  }
}
