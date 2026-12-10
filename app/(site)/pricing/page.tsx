import type { Metadata } from "next";
import Link from "next/link";
import { plans } from "@/lib/data";
import { Container, PageBanner } from "@/components/ui";

export const metadata: Metadata = { title: "Үнэ" };

export default function PricingPage() {
  return (
    <>
      <PageBanner title="Үнийн багц" crumb="Үнэ" />
      <section className="py-[100px]">
        <Container className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <article key={plan.name} className={`overflow-hidden rounded-lg shadow ring-1 ${plan.featured ? "bg-primary text-white ring-primary" : "bg-surface ring-line"}`}>
              <div className="px-6 pt-8 text-center">
                <div className={`mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full text-2xl ${plan.featured ? "bg-white/15" : "bg-primary/10 text-primary"}`}>✦</div>
                <h2 className="font-display text-2xl">{plan.name}</h2>
              </div>
              <p className="flex items-end gap-1 px-6 py-6">
                <span className="text-lg">$</span>
                <span className="font-display text-4xl leading-none">{plan.price}</span>
                <span className="text-lg">/mo</span>
              </p>
              <ul className={`space-y-3 px-6 text-sm ${plan.featured ? "text-white/70" : "text-muted"}`}>
                {plan.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>
              <div className="p-6">
                <Link href="/signup" className={`block rounded-full py-3 text-center text-sm font-medium uppercase tracking-wide ${plan.featured ? "bg-white text-primary" : "bg-primary/10 text-primary hover:bg-primary hover:text-white"}`}>
                  {plan.cta}
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
