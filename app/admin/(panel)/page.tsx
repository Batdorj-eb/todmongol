import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleSummary } from "@/components/admin/ArticleSummary";

export const metadata: Metadata = { title: "Админ" };

export default function AdminPage() {
  return (
    <>
      <h1 className="font-display mb-6 text-3xl">Тойм</h1>
      <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
        <ArticleSummary />
      </Suspense>
    </>
  );
}
