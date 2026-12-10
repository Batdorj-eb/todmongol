import { Container, PageBanner } from "@/components/ui";

export function LegalPage({
  title,
  crumb,
  sections,
}: {
  title: string;
  crumb: string;
  sections: [string, string][];
}) {
  return (
    <>
      <PageBanner title={title} crumb={crumb} />
      <section className="py-[80px]">
        <Container className="max-w-3xl space-y-8">
          {sections.map(([heading, body]) => (
            <article key={heading}>
              <h2 className="font-display text-2xl">{heading}</h2>
              <p className="mt-3 leading-8 text-muted">{body}</p>
            </article>
          ))}
          <div className="flex gap-3">
            <button type="button" className="rounded-full bg-primary px-5 py-2 text-sm text-white">Зөвшөөрөх</button>
            <button type="button" className="rounded-full border border-slate-200 px-5 py-2 text-sm">Татгалзах</button>
          </div>
        </Container>
      </section>
    </>
  );
}
