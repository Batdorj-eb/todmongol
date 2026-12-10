import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { infoArticles } from "@/lib/data";
import { Container, PageBanner } from "@/components/ui";

export function generateStaticParams() {
  return infoArticles.map((article) => ({ id: String(article.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const article = infoArticles.find((item) => item.id === Number(id));
  return { title: article?.title ?? "Мэдээлэл" };
}

export default async function InformationArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = infoArticles.find((item) => item.id === Number(id));
  if (!article) notFound();

  const others = infoArticles.filter((item) => item.id !== article.id).slice(0, 3);

  return (
    <>
      <PageBanner title="Мэдээлэл" crumb={article.title} />
      <section className="py-[80px]">
        <Container className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <article>
            <img src={article.image} alt="" className="w-full rounded-lg shadow" />
            <p className="mt-6 text-sm text-muted">
              {article.date} · {article.tag} · {article.source}
            </p>
            <h2 className="font-display mt-2 text-3xl">{article.title}</h2>
            <div className="mt-5 space-y-4 leading-8 text-muted">
              {article.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 text-sm">
              <a href={article.sourceUrl} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">
                Эх сурвалж: {article.source}
              </a>
            </p>
            <Link href="/information" className="mt-6 inline-block text-sm font-medium hover:text-primary">
              ← Бүх мэдээлэл
            </Link>
          </article>
          <aside>
            <h3 className="font-display text-xl">Бусад мэдээлэл</h3>
            <ul className="mt-4 space-y-4">
              {others.map((item) => (
                <li key={item.id}>
                  <Link href={`/information/${item.id}`} className="text-sm font-medium hover:text-primary">
                    {item.title}
                  </Link>
                  <p className="text-xs text-muted">{item.date}</p>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>
    </>
  );
}
