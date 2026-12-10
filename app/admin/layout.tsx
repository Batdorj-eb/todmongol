import { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="px-6 py-8 text-sm text-muted">Ачаалж байна…</p>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
