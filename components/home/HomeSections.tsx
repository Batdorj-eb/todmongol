"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { IconArrow, IconCheck, IconCoffee, IconPlay, IconStar, IconUserCheck } from "@/components/Icons";
import { Container, SectionTitle, btnOutline, btnSoft, fieldClass } from "@/components/ui";
import {
  asanas,
  coaches,
  counters,
  faqs,
  heroSlides,
  heroWords,
  posts,
  schedule,
  tagline,
  testimonials,
} from "@/lib/data";

function useCount(target: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1600);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);
  return value;
}

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [count, setCount] = useState(heroWords[0].length);
  const [deleting, setDeleting] = useState(false);
  const word = heroWords[wordIndex];

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % heroSlides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const done = !deleting && count === word.length;
    const empty = deleting && count === 0;
    const delay = done ? 1000 : empty ? 250 : deleting ? 50 : 90;
    const timer = window.setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % heroWords.length);
      } else setCount((value) => value + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [count, deleting, word]);

  return (
    <section id="home" className="bg-cream py-16 md:py-[120px]">
      <Container className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-md bg-primary/10 px-3 py-1 text-sm text-primary">Тодмонголд тавтай морил</span>
          <h1 className="font-display my-4 text-[48px] leading-[72px] font-semibold tracking-wide text-ink max-lg:text-[40px] max-lg:leading-[52px]">
            Йог, бясалгал,
            <br /> эрүүл мэндэд зориулсан
            <br /> <span className="text-primary">{word.slice(0, count) || "\u00a0"}</span>
            <span className="text-primary"> амьдрал</span>
          </h1>
          <p className="max-w-md text-[16px] leading-7 tracking-wide text-muted">{tagline}</p>
          <Link href="/information" className={`${btnOutline} mt-8`}>
            Эхлэх <IconArrow className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative min-h-[420px]">
          <img src="/media/hero.595a7a35e71f541d0158.png" alt="" className="pointer-events-none absolute top-0 left-0 w-full opacity-90" />
          <img src={heroSlides[slide]} alt="Yoga practice" className="relative z-10 mx-auto w-full max-w-[520px]" />
        </div>
      </Container>
    </section>
  );
}

export function ShapeBody() {
  const [play, setPlay] = useState(false);
  const [seen, setSeen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const values = [useCount(counters[0].value, seen), useCount(counters[1].value, seen), useCount(counters[2].value, seen)];
  const icons = [IconCheck, IconCoffee, IconUserCheck];

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setSeen(true);
    }, { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid items-center gap-10 md:grid-cols-2" ref={rootRef}>
      <div className="relative mr-6 md:mr-10">
        <img src="/media/3.7c26fb21502c30faef68.jpg" alt="Meditation indoors" className="w-[86%] rounded-lg border-4 border-white shadow-xl dark:border-line" />
        <img src="/media/2.0c658b01c0dbccab29a3.jpg" alt="Yoga at sunrise" className="absolute top-1/2 right-0 w-[58%] -translate-y-1/2 rounded-lg border-4 border-white shadow-xl dark:border-line" />
        <button type="button" aria-label="Видео тоглуулах" onClick={() => setPlay(true)} className="absolute top-[46%] left-[58%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-primary shadow-lg">
          <IconPlay className="ml-1 h-7 w-7" />
        </button>
      </div>
      <div className="md:pl-6">
        <h2 className="font-display text-[32px] leading-tight font-semibold text-ink">
          Биеэ төгөлдөр
          <br /> болгох дасгал
        </h2>
        <p className="mt-4 text-muted leading-7">{tagline} Тогтмол хичээл, зөв амьсгал, тайван орчин гурвыг хамтад нь санал болгодог.</p>
        <Link href="/#schedule" className={`${btnSoft} mt-6`}>
          Хуваарь үзэх <IconArrow className="h-4 w-4" />
        </Link>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {counters.map((item, index) => {
            const Icon = icons[index];
            return (
              <div key={item.label}>
                <div className="relative mb-3 inline-flex">
                  <span className="absolute -top-2 -left-2 h-10 w-10 rounded-full bg-[#13857b14]" />
                  <Icon className="relative h-8 w-8 text-primary" />
                </div>
                <p className="font-display text-3xl font-semibold text-ink">
                  {values[index].toLocaleString()}
                  <span className="text-primary">+</span>
                </p>
                <p className="text-sm text-muted">{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
      {play ? (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-4" onClick={() => setPlay(false)}>
          <video controls autoPlay className="max-h-[80vh] w-full max-w-4xl rounded-lg" onClick={(event) => event.stopPropagation()}>
            <source src="/media/video.mp4" type="video/mp4" />
          </video>
        </div>
      ) : null}
    </div>
  );
}

export function Asanas() {
  const [start, setStart] = useState(0);
  const visible = 4;
  const items = Array.from({ length: visible }, (_, offset) => asanas[(start + offset) % asanas.length]);

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article key={item.title} className="text-center">
            <div className="rounded-2xl bg-cream px-4 py-6 ring-1 ring-line">
              <img src={item.image} alt={item.title} className="mx-auto h-44 w-auto object-contain" />
            </div>
            <h3 className="mt-4 font-display text-xl">
              <Link href={item.href} className="hover:text-primary">{item.title}</Link>
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">{item.desc}</p>
            <Link href={item.href} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Дэлгэрэнгүй <IconArrow className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {asanas.map((item, index) => (
          <button key={item.title} type="button" aria-label={item.title} onClick={() => setStart(index)} className={`h-2.5 w-2.5 rounded-full ${index === start ? "bg-primary" : "bg-line"}`} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % testimonials.length), 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden py-20">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline>
        <source src="/media/video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-navy/35" />
      <Container className="relative z-10">
        <article className="max-w-md rounded-lg bg-surface p-6 shadow-xl ring-1 ring-line">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg">{item.tag}</h3>
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, star) => (
                <IconStar key={star} className="h-4 w-4" />
              ))}
            </div>
          </div>
          <p className="mt-3 text-sm leading-7 text-muted italic">&quot; {item.desc} &quot;</p>
          <div className="mt-4 flex items-center gap-3">
            <img src={item.image} alt="" className="h-12 w-12 rounded-full object-cover shadow" />
            <div>
              <h4 className="text-sm font-semibold">{item.name}</h4>
              <p className="text-xs text-muted">{item.role}</p>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}

export function Schedule() {
  const [day, setDay] = useState(0);
  const current = schedule[day];

  return (
    <div>
      <SectionTitle title="Хичээлийн хуваарь" />
      <div className="mt-8 grid gap-6 md:grid-cols-[280px_1fr]">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
          {schedule.map((item, index) => (
            <button
              key={item.day}
              type="button"
              onClick={() => setDay(index)}
              className={`rounded-lg px-4 py-4 text-center font-display text-lg shadow ring-1 ring-line ${index === day ? "bg-primary text-white ring-primary" : "bg-surface text-ink"}`}
            >
              {item.day}
            </button>
          ))}
        </div>
        <div className="overflow-hidden rounded-lg bg-surface shadow ring-1 ring-line">
          <table className="w-full text-left">
            <tbody>
              {current.classes.map((item) => (
                <tr key={item.time + item.title} className="border-b border-line last:border-0">
                  <td className="w-28 p-4 font-medium">{item.time}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt="" className="h-12 w-12 rounded-full border border-line object-cover shadow" />
                      <div>
                        <h3 className="font-display text-lg">{item.title}</h3>
                        {item.coach ? <p className="text-sm text-muted">- {item.coach}</p> : null}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Coaches({ limit }: { limit?: number }) {
  const list = typeof limit === "number" ? coaches.slice(0, limit) : coaches;
  return (
    <div className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((coach) => (
        <article key={coach.name} className="group text-center">
          <div className="relative overflow-hidden rounded-lg">
            <img src={coach.image} alt={coach.name} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-gradient-to-t from-navy/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
              {["f", "in", "x"].map((mark) => (
                <span key={mark} className="grid h-8 w-8 place-items-center rounded-full bg-white text-xs text-primary">
                  {mark}
                </span>
              ))}
            </div>
          </div>
          <div className="relative z-10 mx-4 -mt-8 rounded-lg bg-surface p-4 shadow ring-1 ring-line">
            <h3 className="font-display text-lg">{coach.name}</h3>
            <p className="text-sm text-muted">{coach.role}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function FaqList({ openFirst = true }: { openFirst?: boolean }) {
  const [open, setOpen] = useState(openFirst ? 1 : 0);
  return (
    <div className="space-y-3">
      {faqs.map((item) => {
        const expanded = open === item.id;
        return (
          <div key={item.id} className="overflow-hidden rounded-lg bg-surface shadow ring-1 ring-line">
            <button type="button" className="flex w-full items-center justify-between px-5 py-4 text-left font-display text-lg" onClick={() => setOpen(expanded ? 0 : item.id)} aria-expanded={expanded}>
              {item.title}
              <span className="text-primary">{expanded ? "−" : "+"}</span>
            </button>
            {expanded ? <p className="px-5 pb-5 text-sm leading-7 text-muted">{item.desc}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

export function FaqBlock() {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div className="relative">
        <span className="absolute -top-6 -left-6 h-40 w-40 rounded-full bg-[#13857b14]" />
        <img src="/media/faqs.a842de8b715cdf659fc5.png" alt="Yoga questions" className="relative w-full" />
      </div>
      <div>
        <h2 className="font-display text-[32px] font-semibold text-ink">Түгээмэл асуулт</h2>
        <p className="mt-3 mb-6 text-muted leading-7">{tagline}</p>
        <FaqList />
      </div>
    </div>
  );
}

export function BlogCards({ items = posts.slice(0, 3) }: { items?: typeof posts }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((post) => (
        <article key={post.id} className="overflow-hidden rounded-lg bg-surface p-4 shadow ring-1 ring-line">
          <div className="relative">
            <Link href={`/blog-detail/${post.id}`} className="block overflow-hidden rounded-lg shadow">
              <img src={post.image} alt="" className="h-52 w-full object-cover transition duration-500 hover:scale-105" />
            </Link>
            <span className="absolute bottom-0 left-3 translate-y-1/2 rounded bg-primary px-3 py-1 text-xs text-white">{post.tag}</span>
          </div>
          <div className="pt-6">
            <h3 className="font-display text-xl leading-snug">
              <Link href={`/blog-detail/${post.id}`} className="hover:text-primary">{post.title}</Link>
            </h3>
            <p className="my-3 text-sm text-muted">{post.desc}</p>
            <Link href={`/blog-detail/${post.id}`} className="text-sm font-medium text-ink hover:text-primary">
              Цааш унших ›
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ContactForm({ title = "Холбоо барих" }: { title?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg bg-surface p-6 shadow ring-1 ring-line">
      <h3 className="font-display text-2xl">{title}</h3>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="text-sm font-semibold">
          Нэр <span className="text-red-500">*</span>
          <input required name="name" placeholder="Нэр" className={`${fieldClass} mt-1 font-normal`} />
        </label>
        <label className="text-sm font-semibold">
          Имэйл <span className="text-red-500">*</span>
          <input required type="email" name="email" placeholder="Имэйл" className={`${fieldClass} mt-1 font-normal`} />
        </label>
        <label className="text-sm font-semibold md:col-span-2">
          Гарчиг
          <input name="subject" placeholder="Гарчиг" className={`${fieldClass} mt-1 font-normal`} />
        </label>
        <label className="text-sm font-semibold md:col-span-2">
          Зурвас <span className="text-red-500">*</span>
          <textarea required name="comments" rows={4} placeholder="Зурвас" className={`${fieldClass} mt-1 h-auto py-2 font-normal`} />
        </label>
      </div>
      <button type="submit" className="mt-4 w-full rounded-md bg-primary py-3 text-sm font-semibold text-white hover:bg-primary-dark">
        Илгээх
      </button>
      {sent ? <p className="mt-3 text-sm text-primary">Зурвас хүлээн авлаа. Бид тантай холбогдоно.</p> : null}
    </form>
  );
}

export function HomePage({ withContact = false, news }: { withContact?: boolean; news?: ReactNode }) {
  return (
    <>
      <Hero />
      <section className="py-[100px]">
        <Container>
          <ShapeBody />
          <div className="mt-[100px]">
            <SectionTitle title="Йогын байрлал" />
            <Asanas />
          </div>
        </Container>
      </section>
      <Testimonials />
      {/* <section id="schedule" className="py-[100px]">
        <Container>
          <Schedule />
          <div className="mt-[100px]">
            <SectionTitle title="Багш нар" />
            <Coaches limit={4} />
          </div>
        </Container>
      </section> */}
      <section className="pb-[100px]">
        <Container>
          <FaqBlock />
          <div className="mt-[100px]">
            <SectionTitle title="Мэдээ" />
            {news ?? <BlogCards />}
          </div>
        </Container>
      </section>
      {withContact ? (
        <section className="bg-cream py-[100px]">
          <Container className="grid items-center gap-10 lg:grid-cols-2">
            <img src="/media/contact.f2ecbb24a7dd6ac319a8.png" alt="Тодмонгол студи" className="w-full" />
            <ContactForm />
          </Container>
        </section>
      ) : null}
    </>
  );
}
