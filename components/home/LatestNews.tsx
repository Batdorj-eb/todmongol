import Link from "next/link";
import { ApiError, listArticles } from "@/lib/articles";

export async function LatestNews() {
  try {
    const { data } = await listArticles({ limit: 3 });
    if (data.length === 0) {
      return <p className="text-center text-sm text-muted">Мэдээ алга.</p>;
    }

    return (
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
              <h3 className="font-display mt-2 line-clamp-2 min-h-14 text-xl leading-7">
                <Link href={`/information/${article.id}`} className="hover:text-primary">
                  {article.title}
                </Link>
              </h3>
              <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-muted">{article.desc}</p>
              <Link href={`/information/${article.id}`} className="mt-auto pt-4 text-sm font-medium text-ink hover:text-primary">
                Цааш унших ›
              </Link>
            </div>
          </article>
        ))}
      </div>
    );
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "Мэдээллийг уншиж чадсангүй";
    return <p className="text-center text-sm text-red-700">{message}</p>;
  }
}
