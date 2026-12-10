import type { Metadata } from "next";
import { Maintenance } from "@/components/SpecialScreen";

export const metadata: Metadata = { title: "Засвар" };

export default function MaintenancePage() {
  return <Maintenance />;
}
