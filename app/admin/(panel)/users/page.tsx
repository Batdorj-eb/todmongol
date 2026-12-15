import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DeleteUserButton } from "@/components/admin/DeleteUserButton";
import { ApiError } from "@/lib/articles";
import { currentAdmin, listAdmins } from "@/lib/admins";
import { readAdminToken } from "@/lib/session";

export const metadata: Metadata = { title: "Хэрэглэгч" };

export default function UsersPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Ачаалж байна…</p>}>
      <UserList />
    </Suspense>
  );
}

async function UserList() {
  const token = await readAdminToken();
  const me = await currentAdmin();
  try {
    const { data } = await listAdmins(token);
    return (
      <div>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl">Хэрэглэгч</h1>
            <p className="mt-1 text-sm text-muted">{data.length} админ</p>
          </div>
          <Link href="/admin/users/new" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark">
            Хэрэглэгч нэмэх
          </Link>
        </div>
        <ul className="space-y-3">
          {data.map((user) => (
            <li key={user.id} className="rounded-lg bg-surface p-4 shadow ring-1 ring-line">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="font-display text-lg">{user.name}</h2>
                  <p className="mt-1 text-sm text-muted">{user.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Link href={`/admin/users/${user.id}`} className="text-sm font-medium text-primary hover:underline">
                    Засах
                  </Link>
                  {me && me.id !== user.id ? <DeleteUserButton id={user.id} name={user.name} /> : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  } catch (error) {
    const message = error instanceof ApiError ? error.message : "Хэрэглэгчийг уншиж чадсангүй";
    return (
      <div>
        <h1 className="font-display text-3xl">Хэрэглэгч</h1>
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
      </div>
    );
  }
}
