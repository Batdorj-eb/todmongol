import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { currentAdmin } from "@/lib/admins";

export const metadata: Metadata = { title: "Нэвтрэх" };

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="px-6 py-8 text-sm text-muted">Ачаалж байна…</p>}>
      <LoginScreen />
    </Suspense>
  );
}

async function LoginScreen() {
  const admin = await currentAdmin();
  if (admin) redirect("/admin");
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-16">
      <LoginForm />
    </div>
  );
}
