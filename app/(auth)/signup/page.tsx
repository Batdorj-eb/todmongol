import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";

export const metadata: Metadata = { title: "Бүртгүүлэх" };

export default function SignupPage() {
  return <AuthCard title="Бүртгэл үүсгэх" mode="signup" />;
}
