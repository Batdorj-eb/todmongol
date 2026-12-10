"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { FormEvent, useEffect, useState } from "react";

const COMING_SOON = Date.parse("September 13, 2027");

export function ComingSoon() {
  const [left, setLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [done, setDone] = useState(false);

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, COMING_SOON - Date.now());
      setLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor(diff / 3600000) % 24,
        mins: Math.floor(diff / 60000) % 60,
        secs: Math.floor(diff / 1000) % 60,
      });
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setDone(true);
  }

  return (
    <section className="relative grid min-h-screen place-items-center bg-cover bg-center px-4" style={{ backgroundImage: "url(/media/special.759709a55de0a72e20ab.jpg)" }}>
      <div className="absolute inset-0 bg-navy/70" />
      <div className="relative z-10 max-w-2xl text-center text-white">
        <Logo tone="white" />
        <h1 className="font-display mt-8 text-5xl">Тун удахгүй</h1>
        <p className="mt-3 text-white/80">Дараагийн улирлын хичээлээ бэлдэж байна.</p>
        <div className="mt-8 grid grid-cols-4 gap-3">
          {[
            ["Өдөр", left.days],
            ["Цаг", left.hours],
            ["Мин", left.mins],
            ["Сек", left.secs],
          ].map(([label, value]) => (
            <div key={String(label)} className="rounded-lg bg-white/10 px-2 py-4">
              <p className="font-display text-3xl">{String(value).padStart(2, "0")}</p>
              <p className="text-xs uppercase tracking-wide text-white/70">{label}</p>
            </div>
          ))}
        </div>
        <form onSubmit={onSubmit} className="mx-auto mt-8 flex max-w-md gap-2">
          <input required type="email" placeholder="Имэйл" className="h-12 flex-1 rounded-full bg-surface px-4 text-ink" />
          <button type="submit" className="rounded-full bg-primary px-5 text-sm font-semibold">Бүртгүүлэх</button>
        </form>
        {done ? <p className="mt-3 text-sm">Нээхэд танд мэдэгдэнэ.</p> : null}
        <Link href="/" className="mt-6 inline-block text-sm underline">Нүүр лүү буцах</Link>
      </div>
    </section>
  );
}

export function Maintenance() {
  return (
    <section className="grid min-h-screen place-items-center bg-cream px-4 text-center">
      <div>
        <Logo />
        <h1 className="font-display mt-8 text-5xl text-ink">Засвар</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">Хуваариа шинэчилж байгаа тул сайт хэсэгхэн хугацаанд хаагдсан. Хэдэн минутын дараа эргэж ирнэ үү.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-primary px-5 py-3 text-sm text-white">Нүүр лүү буцах</Link>
      </div>
    </section>
  );
}

export function NotFoundScreen() {
  return (
    <section className="grid min-h-screen place-items-center px-4 py-16 text-center">
      <div>
        <img src="/media/error.f1e0793891b2eeb51bb0.png" alt="" className="mx-auto max-w-md" />
        <h1 className="font-display mt-6 text-4xl">Хуудас олдсонгүй</h1>
        <p className="mt-2 text-muted">Таны хайсан хуудас энд байхгүй байна.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-primary px-5 py-3 text-sm text-white">Нүүр лүү буцах</Link>
      </div>
    </section>
  );
}
