import type { Metadata } from "next";
import { IconMail, IconPhone, IconPin } from "@/components/Icons";
import { ContactForm } from "@/components/home/HomeSections";
import { Container, PageBanner } from "@/components/ui";

export const metadata: Metadata = { title: "Холбоо барих" };

const cards = [
  {
    title: "Утас",
    text: "Хичээлийн цаг, бүртгэлийн талаар асуугаарай.",
    value: "+976 9911 2233",
    href: "tel:+97699112233",
    icon: IconPhone,
  },
  {
    title: "Имэйл",
    text: "Захидалд ажлын өдөрт хариулна.",
    value: "hello@amisgal.mn",
    href: "mailto:hello@amisgal.mn",
    icon: IconMail,
  },
  {
    title: "Хаяг",
    text: "Сүхбаатар дүүрэг, 1-р хороо, йогын студи.",
    value: "Газрын зураг харах",
    href: "https://maps.google.com",
    icon: IconPin,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Холбоо барих" crumb="Холбоо" />
      <section className="py-[80px]">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <img src="/media/contact.f2ecbb24a7dd6ac319a8.png" alt="" className="w-full" />
            <ContactForm />
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {cards.map((card) => (
              <article key={card.title} className="text-center">
                <div className="relative mx-auto mb-4 inline-flex">
                  <span className="absolute -top-3 left-1/2 h-12 w-12 -translate-x-1/2 rounded-full bg-[#13857b14]" />
                  <card.icon className="relative h-8 w-8 text-primary" />
                </div>
                <h2 className="font-display text-xl">{card.title}</h2>
                <p className="mt-2 text-sm text-muted">{card.text}</p>
                <a href={card.href} className="mt-3 inline-block text-primary">{card.value}</a>
              </article>
            ))}
          </div>
          <iframe
            title="Амьсгал"
            className="mt-16 h-[380px] w-full rounded-lg border-0"
            src="https://maps.google.com/maps?q=Gerald%20D.%20Hines%20Waterwall%20Park&t=&z=13&ie=UTF8&iwloc=&output=embed"
          />
        </Container>
      </section>
    </>
  );
}
