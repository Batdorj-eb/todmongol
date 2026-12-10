"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { companyLinks, socials, tagline, usefulLinks } from "@/lib/data";
import { Logo } from "@/components/Logo";
import { fieldClass } from "@/components/ui";

export default function Footer() {
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setDone(true);
  }

  return (
    <footer className="bg-footer text-slate-300">
      <div className="mx-auto grid w-full max-w-[1140px] gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo tone="white" />
          <p className="mt-4 text-sm leading-7 text-slate-400">{tagline}</p>
          <ul className="mt-5 flex gap-2">
            {socials.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-xs hover:bg-primary hover:text-white">
                  {item.label.slice(0, 1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-white">Байгууллага</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {companyLinks.map((item) => (
              <li key={item.title}>
                <Link href={item.href} className="hover:text-primary">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-white">Холбоос</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {usefulLinks.map((item) => (
              <li key={item.title}>
                <Link href={item.href} className="hover:text-primary">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-white">Мэдээлэл</h3>
          <p className="mt-4 text-sm text-slate-400">Имэйлээ үлдээгээд шинэ мэдээ, зөвлөгөөг авна уу.</p>
          <form onSubmit={onSubmit} className="mt-4">
            <label className="text-sm" htmlFor="newsletter">
              Имэйл <span className="text-red-400">*</span>
            </label>
            <div className="mt-2 flex gap-2">
              <input id="newsletter" required type="email" placeholder="Имэйл" className={fieldClass} />
              <button type="submit" className="rounded-md bg-primary px-4 text-white" aria-label="Бүртгүүлэх">
                →
              </button>
            </div>
            {done ? <p className="mt-2 text-sm text-primary">Баярлалаа. Та жагсаалтад орлоо.</p> : null}
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1140px] flex-col gap-3 px-4 py-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Амьсгал. Design &amp; Develop with <span className="text-red-400">♥</span> by{" "}
            <a href="https://shreethemes.in" className="text-white hover:text-primary" target="_blank" rel="noreferrer">
              Shreethemes
            </a>
            .
          </p>
          <ul className="flex gap-4">
            <li><Link href="/privacy" className="hover:text-primary">Нууцлал</Link></li>
            <li><Link href="/terms" className="hover:text-primary">Нөхцөл</Link></li>
            <li><Link href="/faqs" className="hover:text-primary">Асуулт</Link></li>
            <li><Link href="/contactus" className="hover:text-primary">Холбоо</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
