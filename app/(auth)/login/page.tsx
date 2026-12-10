import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";

export const metadata: Metadata = { title: "Нэвтрэх" };

export default function LoginPage() {
  return <AuthCard title="Нэвтрэх" mode="login" />;
}
