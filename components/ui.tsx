import Link from "next/link";
import { tagline } from "@/lib/data";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1140px] px-4 ${className}`}>{children}</div>;
}

export function SectionTitle({
  title,
  center = true,
  className = "",
}: {
  title: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-6 max-w-[600px] ${center ? "mx-auto text-center" : ""} ${className}`}>
      <h2 className="font-display text-[32px] font-semibold leading-tight tracking-wide text-ink max-md:text-[28px]">{title}</h2>
      <p className="mt-3 text-[16px] leading-7 tracking-wide text-muted">{tagline}</p>
    </div>
  );
}

export function PageBanner({ title, crumb }: { title: string; crumb: string }) {
  return (
    <section className="relative table w-full bg-navy bg-cover bg-center pt-[150px] pb-[110px]" style={{ backgroundImage: "url(/media/pages.d5c7567a06df2ea15c1f.jpg)" }}>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#161c2d66_0,#161c2d99_25%,#161c2dcc_50%,#161c2d)]" />
      <Container className="relative z-10 text-center">
        <h1 className="font-display text-[30px] font-semibold text-white">{title}</h1>
      </Container>
      <div className="absolute inset-x-0 bottom-8 z-10">
        <Container>
          <nav aria-label="breadcrumb" className="text-center text-sm text-white/70">
            <Link href="/" className="hover:text-white">
              Нүүр
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">{crumb}</span>
          </nav>
        </Container>
      </div>
      <svg viewBox="0 0 2880 48" className="absolute -bottom-px left-0 w-full text-white" preserveAspectRatio="none" aria-hidden>
        <path d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z" fill="currentColor" />
      </svg>
    </section>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-medium uppercase tracking-wider text-white shadow-[0_3px_5px_0_rgba(19,133,123,0.1)] transition hover:bg-primary-dark";

export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-transparent px-6 py-3 text-[13px] font-medium uppercase tracking-wider text-primary transition hover:bg-primary hover:text-white";

export const btnSoft =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#13857b0d] bg-[#13857b0d] px-5 py-2.5 text-[13px] font-medium uppercase tracking-wider text-primary transition hover:border-primary hover:bg-primary hover:text-white";

export const fieldClass =
  "h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-primary";
