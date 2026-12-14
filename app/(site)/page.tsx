import { Suspense } from "react";
import { LatestNews } from "@/components/home/LatestNews";
import { HomePage } from "@/components/home/HomeSections";

export default function Page() {
  return (
    <HomePage
      news={
        <Suspense fallback={<p className="text-center text-sm text-muted">Ачаалж байна…</p>}>
          <LatestNews />
        </Suspense>
      }
    />
  );
}
