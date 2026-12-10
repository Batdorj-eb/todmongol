import type { Metadata } from "next";
import { FaqList } from "@/components/home/HomeSections";
import { Container, PageBanner } from "@/components/ui";
import { faqGroups, tagline } from "@/lib/data";

export const metadata: Metadata = { title: "Асуулт" };

export default function FaqsPage() {
  return (
    <>
      <PageBanner title="Түгээмэл асуулт" crumb="Асуулт" />
      <section className="py-[80px]">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <img src="/media/faqs.a842de8b715cdf659fc5.png" alt="" className="w-full" />
            <p className="mt-6 text-muted leading-7">{tagline}</p>
          </div>
          <div className="space-y-10">
            {faqGroups.map((group) => (
              <section key={group}>
                <h2 className="font-display mb-4 text-2xl">{group}</h2>
                <FaqList />
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
