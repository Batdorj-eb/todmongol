import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomeSections";

export const metadata: Metadata = { title: "Нэг хуудас" };

export default function Onepage() {
  return <HomePage withContact />;
}
