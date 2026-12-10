"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { IconClose, IconSearch, IconSettings } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { btnPrimary, fieldClass } from "@/components/ui";
import { infoArticles, mainNav, posts, type NavItem } from "@/lib/data";

function isActive(pathname: string, item: NavItem): boolean {
  if (item.href === "/" && pathname === "/") return true;
  if (item.href !== "/" && pathname === item.href) return true;
  return item.children?.some((child) => isActive(pathname, child)) ?? false;
}

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isActive(pathname, item);
  if (!item.children) {
    return (
      <Link href={item.href} className={`text-[13px] font-medium uppercase tracking-[1px] ${active ? "text-primary" : "text-ink hover:text-primary"}`}>
        {item.label}
      </Link>
    );
  }

  return (
    <div className="group relative">
      <Link href={item.href} className={`inline-flex items-center gap-1 text-[13px] font-medium uppercase tracking-[1px] ${active ? "text-primary" : "text-ink hover:text-primary"}`}>
        {item.label}
        <span className="text-[10px]">▾</span>
      </Link>
      <div className="invisible absolute top-full left-0 z-40 min-w-[230px] pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
        <ul className="rounded-md bg-surface py-2 shadow-xl ring-1 ring-line">
          {item.children.map((child) => (
            <li key={child.label} className="group/sub relative">
              <Link href={child.href} className="flex items-center justify-between px-4 py-2 text-sm text-ink/80 hover:bg-cream hover:text-primary">
                {child.label}
                {child.children ? <span>›</span> : null}
              </Link>
              {child.children ? (
                <ul className="invisible absolute top-0 left-full z-40 min-w-[210px] rounded-md bg-surface py-2 opacity-0 shadow-xl ring-1 ring-line group-hover/sub:visible group-hover/sub:opacity-100">
                  {child.children.map((nested) => (
                    <li key={nested.label}>
                      <Link href={nested.href} className="block px-4 py-2 text-sm text-ink/80 hover:bg-cream hover:text-primary">
                        {nested.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = mainNav.flatMap((item) => [item, ...(item.children ?? []).flatMap((child) => [child, ...(child.children ?? [])])]);
    const pageHits = pages
      .filter((item) => !q || item.label.toLowerCase().includes(q))
      .slice(0, 6)
      .map((item) => ({ label: item.label, href: item.href }));
    const postHits = posts
      .filter((post) => !q || post.title.toLowerCase().includes(q))
      .slice(0, 4)
      .map((post) => ({ label: post.title, href: `/blog-detail/${post.id}` }));
    const infoHits = infoArticles
      .filter((article) => !q || article.title.toLowerCase().includes(q))
      .slice(0, 4)
      .map((article) => ({ label: article.title, href: `/information/${article.id}` }));
    return [...pageHits, ...infoHits, ...postHits].slice(0, 8);
  }, [query]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface">
      <div className="mx-auto flex h-16 w-full max-w-[1140px] items-center gap-2 px-3 sm:h-[74px] sm:gap-6 sm:px-4">
        <Link href="/" className="min-w-0 shrink">
          <Logo />
        </Link>

        <nav className="ml-auto hidden items-center gap-7 xl:flex">
          {mainNav.map((item) => (
            <DesktopItem key={item.label} item={item} pathname={pathname} />
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 xl:ml-2">
          <ThemeToggle />
          <button type="button" aria-label="Хайх" onClick={() => setSearchOpen(true)} className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-cream">
            <IconSearch className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Нэвтрэх" onClick={() => setDrawer(true)} className="grid h-10 w-10 place-items-center rounded-full bg-primary text-white">
            <IconSettings className="h-5 w-5" />
          </button>
          {/* <Link href="/contactus" className={`${btnPrimary} !hidden px-4 py-2 md:!inline-flex`}>
            Захиалах
          </Link> */}
          <button type="button" className="grid h-10 w-10 shrink-0 place-items-center xl:hidden" aria-label="Цэс" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            <span className="flex w-5 flex-col gap-1.5">
              <span className="h-0.5 bg-ink" />
              <span className="h-0.5 bg-ink" />
              <span className="h-0.5 bg-ink" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-surface xl:hidden sm:max-h-[calc(100dvh-74px)]">
          <div className="mx-auto max-w-[1140px] px-4 py-3">
            {mainNav.map((item) => (
              <div key={item.label} className="border-b border-line py-2">
                <div className="flex items-center justify-between">
                  <Link href={item.href} onClick={() => setOpen(false)} className="text-sm font-medium uppercase tracking-wide">
                    {item.label}
                  </Link>
                  {item.children ? (
                    <button type="button" aria-label={`Toggle ${item.label}`} className="px-2 text-muted" onClick={() => setExpanded((value) => (value === item.label ? null : item.label))}>
                      {expanded === item.label ? "−" : "+"}
                    </button>
                  ) : null}
                </div>
                {item.children && expanded === item.label ? (
                  <div className="mt-2 space-y-2 pl-3">
                    {item.children.map((child) => (
                      <div key={child.label}>
                        <Link href={child.href} onClick={() => setOpen(false)} className="block py-1 text-sm text-ink/80">
                          {child.label}
                        </Link>
                        {child.children?.map((nested) => (
                          <Link key={nested.label} href={nested.href} onClick={() => setOpen(false)} className="block py-1 pl-3 text-sm text-muted">
                            {nested.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="fixed inset-0 z-[70] bg-navy/70 p-4" onClick={() => setSearchOpen(false)}>
          <div className="mx-auto mt-24 max-w-xl rounded-xl bg-surface p-6 shadow-2xl ring-1 ring-line" onClick={(event) => event.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl">Хайлт</h2>
              <button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <IconClose className="h-5 w-5" />
              </button>
            </div>
            <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Хуудас, мэдээ хайх" className={fieldClass} />
            <ul className="mt-4 divide-y divide-line">
              {results.map((result) => (
                <li key={result.href + result.label}>
                  <Link href={result.href} onClick={() => setSearchOpen(false)} className="block py-3 text-sm hover:text-primary">
                    {result.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {drawer ? (
        <div className="fixed inset-0 z-[70] bg-navy/40" onClick={() => setDrawer(false)}>
          <aside className="ml-auto flex h-full w-full max-w-sm flex-col bg-surface shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-line p-4">
              <Logo />
              <button type="button" aria-label="Close" onClick={() => setDrawer(false)}>
                <IconClose className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <img src="/media/contact.f2ecbb24a7dd6ac319a8.png" alt="" className="mb-4 w-full rounded-lg" />
              <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wide">Нэвтрэх</h3>
              <form className="space-y-3" onSubmit={(event) => event.preventDefault()}>
                <label className="block text-sm font-semibold">
                  Имэйл
                  <input type="email" placeholder="name@example.com" className={`${fieldClass} mt-1`} />
                </label>
                <label className="block text-sm font-semibold">
                  Нууц үг
                  <input type="password" placeholder="Нууц үг" className={`${fieldClass} mt-1`} />
                </label>
                <div className="flex items-center justify-between text-sm text-muted">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" /> Намайг сана
                  </label>
                  <Link href="/reset-password" onClick={() => setDrawer(false)} className="hover:text-primary">
                    Нууц үг мартсан?
                  </Link>
                </div>
                <button type="submit" className={`${btnPrimary} w-full`}>
                  Нэвтрэх
                </button>
                <p className="text-center text-sm text-muted">
                  Бүртгэлгүй юу?{" "}
                  <Link href="/signup" onClick={() => setDrawer(false)} className="font-semibold text-ink">
                    Бүртгүүлэх
                  </Link>
                </p>
              </form>
            </div>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
