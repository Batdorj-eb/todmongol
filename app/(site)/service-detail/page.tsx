import type { Metadata } from "next";
import { ContactForm, FaqList } from "@/components/home/HomeSections";
import { Container, PageBanner } from "@/components/ui";

export const metadata: Metadata = { title: "Үйлчилгээний дэлгэрэнгүй" };

export default function ServiceDetailPage() {
  return (
    <>
      <PageBanner title="Үйлчилгээний дэлгэрэнгүй" crumb="Үйлчилгээ" />
      <section className="py-[80px]">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <article>
            <img src="/media/1.409abeb474a2fdfb9c9b.jpg" alt="" className="w-full rounded-lg shadow" />
            <h2 className="font-display mt-6 text-3xl">Өглөөний йог</h2>
            <p className="mt-4 leading-8 text-muted">
              60 минутын хичээл. Амьсгал, сунгалт, тэнцвэрийн байрлалыг ээлжилнэ. Анхлан болон дунд түвшний хүмүүст тохирно.
            </p>
            <h3 className="font-display mt-8 text-2xl">Хичээлд юу ордог вэ</h3>
            <p className="mt-3 leading-8 text-muted">
              Багш эхлээд өнөөдрийн зорилгыг тайлбарлана. Дараа нь дулаацуулж, үндсэн байрлал руу орно. Төгсгөлд 5 минут хэвтээ амралттай.
            </p>
            <h3 className="font-display mt-8 text-2xl">Давуу тал</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>Долоо хоногийн бүх хуваарьт хамрагдана.</li>
              <li>Багш түвшинд тань тааруулж заана.</li>
              <li>Тайван танхим, дэвсгэр, ус бэлэн.</li>
            </ul>
            <h3 className="font-display mt-8 text-2xl">Асуулт</h3>
            <div className="mt-4">
              <FaqList />
            </div>
          </article>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
