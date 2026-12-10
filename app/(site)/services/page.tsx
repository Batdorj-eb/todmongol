import type { Metadata } from "next";
import { Coaches, Testimonials } from "@/components/home/HomeSections";
import { Container, PageBanner, SectionTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Үйлчилгээ" };

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Үйлчилгээ" crumb="Үйлчилгээ" />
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
