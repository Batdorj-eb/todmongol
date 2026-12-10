import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";

export const metadata: Metadata = { title: "Нууц үг сэргээх" };

export default function ResetPage() {
  return <AuthCard title="Нууц үг сэргээх" mode="reset" />;
}
