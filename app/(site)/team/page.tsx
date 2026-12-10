import type { Metadata } from "next";
import { Coaches } from "@/components/home/HomeSections";
import { Container, PageBanner, SectionTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Баг" };

export default function TeamPage() {
  return (
    <>
      <PageBanner title="Баг" crumb="Баг" />
      <section className="py-[100px]">
        <Container>
          <SectionTitle title="Багш нар" />
          <Coaches />
        </Container>
      </section>
    </>
  );
}
