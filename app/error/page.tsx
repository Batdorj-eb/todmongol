import type { Metadata } from "next";
import { NotFoundScreen } from "@/components/SpecialScreen";

export const metadata: Metadata = { title: "Хуудас олдсонгүй" };

export default function ErrorPage() {
  return <NotFoundScreen />;
}
