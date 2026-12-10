import type { Metadata } from "next";
import Link from "next/link";
import { infoArticles } from "@/lib/data";
import { Container, PageBanner } from "@/components/ui";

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
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {infoArticles.map((article) => (
              <article key={article.id} className="overflow-hidden rounded-lg bg-white p-4 shadow">
                <div className="relative">
                  <Link href={`/information/${article.id}`} className="block overflow-hidden rounded-lg shadow">
                    <img src={article.image} alt="" className="h-52 w-full object-cover transition duration-500 hover:scale-105" />
                  </Link>
                  <span className="absolute bottom-0 left-3 translate-y-1/2 rounded bg-primary px-3 py-1 text-xs text-white">{article.tag}</span>
                </div>
                <div className="pt-6">
                  <p className="text-xs text-muted">{article.date} · {article.source}</p>
                  <h2 className="font-display mt-2 text-xl leading-snug">
                    <Link href={`/information/${article.id}`} className="hover:text-primary">{article.title}</Link>
                  </h2>
                  <p className="my-3 text-sm leading-6 text-muted">{article.desc}</p>
                  <Link href={`/information/${article.id}`} className="text-sm font-medium text-ink hover:text-primary">
                    Цааш унших ›
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
