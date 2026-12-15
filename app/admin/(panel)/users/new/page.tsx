import type { Metadata } from "next";
import { UserForm } from "@/components/admin/UserForm";

export const metadata: Metadata = { title: "Хэрэглэгч нэмэх" };

export default function NewUserPage() {
  return (
    <>
      <h1 className="font-display mb-6 text-3xl">Хэрэглэгч нэмэх</h1>
      <UserForm />
    </>
  );
}
