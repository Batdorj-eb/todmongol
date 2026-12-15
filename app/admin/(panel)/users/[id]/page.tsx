import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { UserForm } from "@/components/admin/UserForm";
import { ApiError } from "@/lib/articles";
import { getAdmin } from "@/lib/admins";
import { readAdminToken } from "@/lib/session";

export const metadata: Metadata = { title: "Хэрэглэгч засах" };

export default function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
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
    const { data } = await getAdmin(numericId, await readAdminToken());
    return (
      <>
        <h1 className="font-display mb-6 text-3xl">Хэрэглэгч засах</h1>
        <UserForm user={data} />
      </>
    );
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    const message = error instanceof ApiError ? error.message : "Хэрэглэгчийг уншиж чадсангүй";
    return (
      <>
        <h1 className="font-display mb-6 text-3xl">Хэрэглэгч засах</h1>
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
      </>
    );
  }
}
