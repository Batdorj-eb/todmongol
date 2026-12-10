import type { Metadata } from "next";
import { AuthCard } from "@/components/AuthCard";

export const metadata: Metadata = { title: "Дэлгэц түгжих" };

export default function LockPage() {
  return <AuthCard title="Дахин нэвтрэх" mode="lock" />;
}
