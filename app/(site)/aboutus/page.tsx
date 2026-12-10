import type { Metadata } from "next";
import { Coaches, ShapeBody, Testimonials } from "@/components/home/HomeSections";
import { Container, PageBanner, SectionTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Бидний тухай" };

export default function AboutPage() {
  return (
    <>
      <PageBanner title="Бидний тухай" crumb="Бидний тухай" />
      <section className="py-[100px]">
        <Container>
          <ShapeBody />
        </Container>
      </section>
      <Testimonials />
      <section className="py-[100px]">
        <Container>
          <SectionTitle title="Багш нар" />
          <Coaches limit={4} />
        </Container>
      </section>
    </>
  );
}
