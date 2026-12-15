import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CommentSection } from "@/components/CommentSection";
import { Container, PageBanner } from "@/components/ui";
import { ApiError, getArticle, listArticles, listComments, type Article, type Comment } from "@/lib/articles";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const article = await loadArticle(params);
  return { title: article?.title ?? "Мэдээлэл" };
}

export default function InformationArticlePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ArticleShell />}>
      <InformationArticle params={params} />
    </Suspense>
  );
}

function ArticleShell({
  article,
  others = [],
  comments = [],
}: {
  article?: Article;
  others?: Article[];
  comments?: Comment[];
}) {
  return (
    <>
      <PageBanner title="Мэдээлэл" crumb={article?.title ?? "Мэдээлэл"} />
      <section className="py-[80px]">
        <Container className="grid gap-10 lg:grid-cols-[1fr_320px]">
          {article ? (
            <article>
              <img src={article.image} alt="" className="aspect-[16/9] w-full rounded-lg object-cover shadow" />
              {article.video ? <video src={article.video} controls playsInline className="mt-4 w-full rounded-lg bg-black" /> : null}
              <p className="mt-6 text-sm text-muted">
                {article.date} · {article.tag}
                {article.source ? ` · ${article.source}` : ""}
              </p>
              <h2 className="font-display mt-2 text-3xl">{article.title}</h2>
              <div className="mt-5 space-y-4 leading-8 text-muted">
                {article.body.map((paragraph, index) => (
                  <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
                ))}
              </div>
              {article.sourceUrl.startsWith("http://") || article.sourceUrl.startsWith("https://") ? (
                <p className="mt-8 text-sm">
                  <a href={article.sourceUrl} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline break-all">
                    {article.source ? `Эх сурвалж: ${article.source}` : "Эх сурвалж"}
                  </a>
                </p>
              ) : null}
              <CommentSection articleId={article.id} comments={comments} />
              <Link href="/information" className="mt-6 inline-block text-sm font-medium hover:text-primary">
                ← Бүх мэдээлэл
              </Link>
            </article>
          ) : (
            <p className="text-sm text-muted">Ачаалж байна…</p>
          )}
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

async function InformationArticle({ params }: { params: Promise<{ id: string }> }) {
  const article = await loadArticle(params);
  if (!article) notFound();

  let others: Article[] = [];
  let comments: Comment[] = [];
  try {
    const { data } = await listArticles();
    others = data.filter((item) => item.id !== article.id).slice(0, 3);
  } catch {
    others = [];
  }
  try {
    comments = (await listComments(article.id)).data;
  } catch {
    comments = [];
  }

  return <ArticleShell article={article} others={others} comments={comments} />;
}

async function loadArticle(params: Promise<{ id: string }>) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;

  try {
    const { data } = await getArticle(numericId);
    return data;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
    throw error;
  }
}
