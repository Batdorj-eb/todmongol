import Link from "next/link";
import { notFound } from "next/navigation";
import { comments, posts, recentPosts, tags } from "@/lib/data";
import { Container, PageBanner, fieldClass } from "@/components/ui";

export function getPost(id: string) {
  return posts.find((post) => post.id === Number(id));
}

export function BlogArticle({ id }: { id: string }) {
  const post = getPost(id);
  if (!post) notFound();

  return (
    <>
      <PageBanner title="Мэдээ" crumb={post.title} />
      <section className="py-[80px]">
        <Container className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <article>
            <img src={post.image} alt="" className="w-full rounded-lg shadow" />
            <p className="mt-6 text-sm text-muted">{post.date} · 5 минут · Тодмонгол</p>
            <h2 className="font-display mt-2 text-3xl">{post.title}</h2>
            <div className="mt-5 space-y-4 text-muted leading-8">
              <p>{post.desc}</p>
              <p>{post.body}</p>
            </div>
            <h3 className="font-display mt-10 text-2xl">Сэтгэгдэл</h3>
            <ul className="mt-4 space-y-5">
              {comments.map((comment) => (
                <li key={comment.date} className="flex gap-4">
                  <img src={comment.image} alt="" className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold">{comment.name}</h4>
                    <p className="text-xs text-muted">{comment.date}</p>
                    <p className="mt-2 rounded-lg bg-cream p-3 text-sm text-muted italic">{comment.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <h3 className="font-display mt-10 text-2xl">Сэтгэгдэл үлдээх</h3>
            <form className="mt-4 grid gap-4 md:grid-cols-2" action="/blog-detail">
              <input required placeholder="Нэр" className={fieldClass} />
              <input required type="email" placeholder="Имэйл" className={fieldClass} />
              <textarea required placeholder="Сэтгэгдэл" rows={5} className={`${fieldClass} h-auto py-3 md:col-span-2`} />
              <button type="submit" className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white md:col-span-2 md:w-fit">
                Илгээх
              </button>
            </form>
          </article>
          <BlogSidebar />
        </Container>
      </section>
    </>
  );
}

export function BlogSidebar() {
  return (
    <aside className="space-y-8">
      <form>
        <h3 className="font-display text-xl">Хайлт</h3>
        <input placeholder="Хайх" className={`${fieldClass} mt-3`} />
      </form>
      <div>
        <h3 className="font-display text-xl">Сүүлийн мэдээ</h3>
        <ul className="mt-4 space-y-4">
          {recentPosts.map((post) => (
            <li key={post.title} className="flex gap-3">
              <img src={post.image} alt="" className="h-16 w-16 rounded object-cover" />
              <div>
                <Link href="/blog-detail" className="text-sm font-medium hover:text-primary">{post.title}</Link>
                <p className="text-xs text-muted">{post.date}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-display text-xl">Шошго</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full bg-cream px-3 py-1 text-xs text-ink/80 ring-1 ring-line">{tag}</span>
          ))}
        </div>
      </div>
    </aside>
  );
}
