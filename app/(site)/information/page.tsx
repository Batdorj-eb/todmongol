import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container, PageBanner } from "@/components/ui";
import { ApiError, listArticles } from "@/lib/articles";

export const metadata: Metadata = { title: "Мэдээлэл" };

export default function InformationPage() {
  return (
    <>
      <PageBanner title="Мэдээлэл" crumb="Мэдээлэл" />
      <section className="py-[80px]">
        <Container>
          <p className="mx-auto mb-10 max-w-2xl text-center leading-8 text-muted">
            Эрүүл мэнд, хөдөлгөөн, бясалгалын сүүлийн судалгаа, албан ёсны зөвлөмж. Тоо баримт нь эх сурвалжаас авсан бөгөөд эмчийн зөвлөгөөг орлохгүй.
          </p>
          <Suspense fallback={<p className="text-center text-sm text-muted">Ачаалж байна…</p>}>
            <InformationGrid />
          </Suspense>
        </Container>
      </section>
    </>
  );
}

async function InformationGrid() {
  try {
    const { data } = await listArticles();
    if (data.length === 0) {
      return <p className="text-center text-sm text-muted">Мэдээ алга.</p>;
    }

    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.map((article) => (
          <article key={article.id} className="overflow-hidden rounded-lg bg-surface p-4 shadow ring-1 ring-line">
            <div className="relative">
              <Link href={`/information/${article.id}`} className="block overflow-hidden rounded-lg shadow">
                <img src={article.image} alt="" className="h-52 w-full object-cover transition duration-500 hover:scale-105" />
              </Link>
              <span className="absolute bottom-0 left-3 translate-y-1/2 rounded bg-primary px-3 py-1 text-xs text-white">{article.tag}</span>
            </div>
            <div className="pt-6">
              <p className="text-xs text-muted">
                {article.date} · {article.source}
              </p>
              <h2 className="font-display mt-2 text-xl leading-snug">
                <Link href={`/information/${article.id}`} className="hover:text-primary">
                  {article.title}
                </Link>
              </h2>
              <p className="my-3 text-sm leading-6 text-muted">{article.desc}</p>
              <Link href={`/information/${article.id}`} className="text-sm font-medium text-ink hover:text-primary">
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
