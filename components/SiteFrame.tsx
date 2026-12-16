import { Suspense } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollTop from "@/components/ScrollTop";
import { loadSiteNav } from "@/lib/menus";

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Suspense fallback={<div className="h-16 border-b border-line bg-surface sm:h-[74px]" />}>
        <SiteHeader />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollTop />
    </div>
  );
}

async function SiteHeader() {
  const nav = await loadSiteNav();
  return <Header nav={nav} />;
}
