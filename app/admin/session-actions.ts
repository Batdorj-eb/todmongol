"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/articles";
import { loginAdmin, logoutAdmin } from "@/lib/admins";
import { clearAdminToken, readAdminToken, writeAdminToken } from "@/lib/session";

export type LoginState = {
  error?: string;
  fields?: Record<string, string>;
};

export async function loginAction(_state: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  try {
    const result = await loginAdmin(email, password);
    await writeAdminToken(result.token);
  } catch (error) {
    if (error instanceof ApiError) {
      const fields: Record<string, string> = {};
      for (const detail of error.details) {
        if (!fields[detail.path]) fields[detail.path] = detail.message;
      }
      return { error: error.message, fields };
    }
    return { error: "Нэвтэрч чадсангүй" };
  }
  redirect("/admin");
}

export async function logoutAction() {
  const token = await readAdminToken();
  if (token) await logoutAdmin(token).catch(() => undefined);
  await clearAdminToken();
  redirect("/admin/login");
}
