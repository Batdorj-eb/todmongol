"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Logo } from "@/components/Logo";
import { fieldClass } from "@/components/ui";

export function AuthCard({
  title,
  mode,
}: {
  title: string;
  mode: "login" | "signup" | "reset" | "lock";
}) {
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setDone(true);
  }

  return (
    <section className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden min-h-screen lg:block">
        <img src="/media/auth.b97cc64c6ad66a1fe927.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/55" />
        <div className="relative z-10 flex h-full flex-col justify-end p-12 text-white">
          <Link href="/" className="mb-6 inline-flex">
            <Logo tone="white" />
          </Link>
          <h1 className="font-display text-4xl">{title}</h1>
            <p className="mt-3 max-w-md text-white/80">Йог бол нэгэнт ассан гэрэл.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-16">
        <form onSubmit={onSubmit} className="w-full max-w-md">
          <Link href="/" className="mb-8 inline-block lg:hidden">
            <Logo />
          </Link>
          <h2 className="font-display text-3xl">{title}</h2>
          <div className="mt-6 space-y-4">
            {mode === "signup" ? <input required placeholder="Нэр" className={fieldClass} /> : null}
            {mode !== "lock" ? <input required type="email" placeholder="Имэйл" className={fieldClass} /> : null}
            {mode !== "reset" ? <input required type="password" placeholder="Нууц үг" className={fieldClass} /> : null}
            {mode === "login" ? (
              <div className="flex items-center justify-between text-sm text-muted">
                <label className="flex items-center gap-2"><input type="checkbox" /> Намайг сана</label>
                <Link href="/reset-password" className="hover:text-primary">Нууц үг мартсан?</Link>
              </div>
            ) : null}
            {mode === "signup" ? (
              <label className="flex items-start gap-2 text-sm text-muted">
                <input required type="checkbox" className="mt-1" /> Үйлчилгээний нөхцөлийг зөвшөөрч байна
              </label>
            ) : null}
          </div>
          <button type="submit" className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-semibold uppercase tracking-wide text-white">
            {mode === "login" ? "Нэвтрэх" : mode === "signup" ? "Бүртгүүлэх" : mode === "reset" ? "Илгээх" : "Нээх"}
          </button>
          {done ? <p className="mt-3 text-sm text-primary">Энэ төхөөрөмж дээр хадгаллаа. Сервер холбогдоогүй.</p> : null}
          <p className="mt-6 text-sm text-muted">
            {mode === "login" ? (
              <>Бүртгэлгүй юу? <Link href="/signup" className="font-semibold text-ink">Бүртгүүлэх</Link></>
            ) : mode === "signup" ? (
              <>Бүртгэлтэй юу? <Link href="/login" className="font-semibold text-ink">Нэвтрэх</Link></>
            ) : (
              <>Нууц үгээ санаж байна уу? <Link href="/login" className="font-semibold text-ink">Нэвтрэх</Link></>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
