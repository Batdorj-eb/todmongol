import Link from "next/link";
import { ApiError, listArticles } from "@/lib/articles";

export async function ArticleSummary() {
  let total: number | null = null;
  let message: string | null = null;

  try {
    const result = await listArticles();
    total = result.total;
  } catch (error) {
    message = error instanceof ApiError ? error.message : "Мэдээллийг уншиж чадсангүй";
  }

  return (
    <article className="max-w-xl rounded-lg bg-surface p-6 shadow ring-1 ring-line">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">Үйлчилгээ</p>
      <h2 className="font-display mt-2 text-2xl">Мэдээлэл</h2>
      <p className="mt-2 text-sm leading-6 text-muted">Мэдээ нэмэх, засах, устгах. Энэ жагсаалт backend-ийн articles үйлчилгээтэй холбогдоно.</p>
      {total !== null ? <p className="mt-3 text-sm font-medium">{total} мэдээ бүртгэлтэй</p> : null}
      {message ? <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p> : null}
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/admin/articles" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark">
          Жагсаалт
        </Link>
        <Link href="/admin/articles/new" className="rounded-full border border-primary px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white">
          Мэдээ оруулах
        </Link>
      </div>
    </article>
  );
}
