import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Container, PageBanner } from "@/components/ui";
import { ApiError, listArticles } from "@/lib/articles";

export const metadata: Metadata = { title: "Мэдээлэл" };

const pageSize = 9;

function requestedPage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number(raw);
  if (!raw || !Number.isInteger(page) || page < 1) return 1;
  return page;
}

function pageHref(page: number) {
  return page <= 1 ? "/information" : `/information?page=${page}`;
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

export default function InformationPage({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  return (
    <>
      <PageBanner title="Мэдээлэл" crumb="Мэдээлэл" />
      <section className="py-[80px]">
        <Container>
          <p className="mx-auto mb-10 max-w-2xl text-center leading-8 text-muted">
            Эрүүл мэнд, хөдөлгөөн, бясалгалын сүүлийн судалгаа, албан ёсны зөвлөмж. Тоо баримт нь эх сурвалжаас авсан бөгөөд эмчийн зөвлөгөөг орлохгүй.
          </p>
          <Suspense fallback={<p className="text-center text-sm text-muted">Ачаалж байна…</p>}>
            <InformationGrid searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}

async function InformationGrid({ searchParams }: { searchParams: Promise<{ page?: string | string[] }> }) {
  const requested = requestedPage((await searchParams).page);
  let data;
  let total;

  try {
    const result = await listArticles({ limit: pageSize, offset: (requested - 1) * pageSize });
    data = result.data;
    total = result.total;
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "Мэдээллийг уншиж чадсангүй";
    return <p className="text-center text-sm text-red-700">{message}</p>;
  }

  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requested, pageCount);
  if (page !== requested) redirect(pageHref(page));

  if (data.length === 0) {
    return <p className="text-center text-sm text-muted">Мэдээ алга.</p>;
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.map((article) => (
          <article key={article.id} className="flex h-full flex-col overflow-hidden rounded-lg bg-surface p-4 shadow ring-1 ring-line">
            <div className="relative">
              <Link href={`/information/${article.id}`} className="block overflow-hidden rounded-lg shadow">
                <img src={article.image} alt="" className="h-52 w-full object-cover transition duration-500 hover:scale-105" />
              </Link>
              <span className="absolute bottom-0 left-3 translate-y-1/2 rounded bg-primary px-3 py-1 text-xs text-white">{article.tag}</span>
            </div>
            <div className="flex flex-1 flex-col pt-6">
              <p className="truncate text-xs text-muted">
                {article.date}
                {article.source ? ` · ${article.source}` : ""}
              </p>
              <h2 className="font-display mt-2 line-clamp-2 min-h-14 text-xl leading-7">
                <Link href={`/information/${article.id}`} className="hover:text-primary">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-muted">{article.desc}</p>
              <Link href={`/information/${article.id}`} className="mt-auto pt-4 text-sm font-medium text-ink hover:text-primary">
                Цааш унших ›
              </Link>
            </div>
          </article>
        ))}
      </div>
      {pageCount > 1 ? <ArticlePages page={page} pageCount={pageCount} /> : null}
    </>
  );
}

function ArticlePages({ page, pageCount }: { page: number; pageCount: number }) {
  return (
    <nav aria-label="Хуудас" className="mt-10 flex flex-wrap items-center justify-center gap-2">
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
  );
}
