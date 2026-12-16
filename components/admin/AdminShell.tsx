"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/session-actions";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { AdminAccount } from "@/lib/admins";

const links = [
  { href: "/admin", label: "Тойм", exact: true },
  { href: "/admin/articles", label: "Мэдээлэл", exact: false },
  { href: "/admin/menus", label: "Цэс", exact: false },
  { href: "/admin/categories", label: "Ангилал", exact: false },
  { href: "/admin/users", label: "Хэрэглэгч", exact: false },
];

export function AdminShell({ admin, children }: { admin: AdminAccount; children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-cream lg:flex">
      <aside className="border-b border-line bg-surface lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between gap-3 px-5 py-5">
          <Link href="/admin">
            <Logo />
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <span className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold tracking-wide text-primary">{admin.name}</span>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-col">
          {links.map((link) => {
            const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "rounded-md bg-primary px-3 py-2 text-sm font-medium whitespace-nowrap text-white" : "rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap text-ink hover:bg-cream"}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap text-muted hover:text-primary lg:hidden">
            Сайт руу
          </Link>
          <form action={logoutAction} className="lg:hidden">
            <button type="submit" className="rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap text-muted hover:text-primary">
              Гарах
            </button>
          </form>
        </nav>
        <div className="hidden space-y-3 px-5 pb-6 lg:block">
          <Link href="/" className="block text-sm text-muted hover:text-primary">
            Сайт руу
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="text-sm text-muted hover:text-primary">
              Гарах
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
    </div>
  );
}
