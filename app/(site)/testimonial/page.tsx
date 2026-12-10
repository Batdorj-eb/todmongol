import type { Metadata } from "next";
import { IconStar } from "@/components/Icons";
import { Container, PageBanner } from "@/components/ui";
import { testimonials } from "@/lib/data";

export const metadata: Metadata = { title: "Сэтгэгдэл" };

export default function TestimonialPage() {
  return (
    <>
      <PageBanner title="Сэтгэгдэл" crumb="Сэтгэгдэл" />
      <section className="py-[80px]">
        <Container className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name + item.tag} className="rounded-lg bg-surface p-6 shadow ring-1 ring-line">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg">{item.tag}</h2>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <IconStar key={index} className="h-4 w-4" />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-sm leading-7 text-muted italic">&quot; {item.desc} &quot;</p>
              <div className="mt-4 flex items-center gap-3">
                <img src={item.image} alt="" className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <h3 className="text-sm font-semibold">{item.name}</h3>
                  <p className="text-xs text-muted">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
