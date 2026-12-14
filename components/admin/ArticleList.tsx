import Link from "next/link";
import { redirect } from "next/navigation";
import { DeleteArticleButton } from "@/components/admin/DeleteArticleButton";
import { ApiError, listArticles } from "@/lib/articles";

const pageSize = 10;

function requestedPage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number(raw);
  if (!raw || !Number.isInteger(page) || page < 1) return 1;
  return page;
}

function pageHref(page: number) {
  return page <= 1 ? "/admin/articles" : `/admin/articles?page=${page}`;
}

function pageItems(current: number, count: number) {
  const from = Math.max(1, current - 2);
  const to = Math.min(count, current + 2);
  const items: Array<number | "…"> = [];
  if (from > 1) items.push(1);
  if (from > 2) items.push("…");
  for (let page = from; page <= to; page += 1) items.push(page);
  if (to < count - 1) items.push("…");
  if (to < count) items.push(count);
  return items;
}

export async function ArticleList({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  const requested = requestedPage((await searchParams).page);
  let data;
  let total;

  try {
    const result = await listArticles({ limit: pageSize, offset: (requested - 1) * pageSize });
    data = result.data;
    total = result.total;
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "Мэдээллийг уншиж чадсангүй";
    return (
      <div>
        <h1 className="font-display text-3xl">Мэдээлэл</h1>
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
      </div>
    );
  }

  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requested, pageCount);
  if (page !== requested) redirect(pageHref(page));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = (page - 1) * pageSize + data.length;

  return (
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl">Мэдээлэл</h1>
            <p className="mt-1 text-sm text-muted">
              {total} мэдээ{total > pageSize ? ` · ${start === end ? String(start) : `${start}–${end}`}` : ""}
            </p>
          </div>
          <Link href="/admin/articles/new" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark">
            Мэдээ оруулах
          </Link>
        </div>
        {data.length === 0 ? (
          <p className="rounded-lg bg-surface p-6 text-sm text-muted shadow ring-1 ring-line">Мэдээ алга. Шинэ мэдээ оруулна уу.</p>
        ) : (
          <ul className="space-y-3">
            {data.map((article) => (
              <li key={article.id} className="rounded-lg bg-surface p-4 shadow ring-1 ring-line">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-muted">
                      {article.date} · {article.tag}
                      {article.source ? ` · ${article.source}` : ""}
                    </p>
                    <h2 className="font-display mt-1 text-lg leading-snug">{article.title}</h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <Link href={`/information/${article.id}`} className="text-sm text-muted hover:text-primary">
                      Сайт
                    </Link>
                    <Link href={`/admin/articles/${article.id}`} className="text-sm font-medium text-primary hover:underline">
                      Засах
                    </Link>
                    <DeleteArticleButton id={article.id} title={article.title} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        {pageCount > 1 ? (
          <nav aria-label="Хуудас" className="mt-6 flex flex-wrap items-center gap-2">
            {page > 1 ? (
              <Link href={pageHref(page - 1)} className="rounded-full px-3 py-1.5 text-sm text-ink ring-1 ring-line hover:text-primary">
                Өмнөх
              </Link>
            ) : (
              <span className="rounded-full px-3 py-1.5 text-sm text-muted ring-1 ring-line">Өмнөх</span>
            )}
            {pageItems(page, pageCount).map((item, index) =>
              item === "…" ? (
                <span key={`gap-${index}`} className="px-1 text-sm text-muted">
                  …
                </span>
              ) : (
                <Link
                  key={item}
                  href={pageHref(item)}
                  aria-current={item === page ? "page" : undefined}
                  className={`grid h-8 min-w-8 place-items-center rounded-full px-2 text-sm ${item === page ? "bg-primary text-white" : "text-ink ring-1 ring-line hover:text-primary"}`}
                >
                  {item}
                </Link>
              ),
            )}
            {page < pageCount ? (
              <Link href={pageHref(page + 1)} className="rounded-full px-3 py-1.5 text-sm text-ink ring-1 ring-line hover:text-primary">
                Дараах
              </Link>
            ) : (
              <span className="rounded-full px-3 py-1.5 text-sm text-muted ring-1 ring-line">Дараах</span>
            )}
          </nav>
        ) : null}
      </div>
    );
}
