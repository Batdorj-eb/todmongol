"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/articles";
import { createAdmin, removeAdmin, updateAdmin } from "@/lib/admins";
import { readAdminToken } from "@/lib/session";

export type UserFormState = {
  error?: string;
  fields?: Record<string, string>;
};

async function tokenOrLogin() {
  const token = await readAdminToken();
  if (!token) redirect("/admin/login");
  return token;
}

function failure(error: unknown): UserFormState {
  if (error instanceof ApiError) {
    const fields: Record<string, string> = {};
    for (const detail of error.details) {
      if (!fields[detail.path]) fields[detail.path] = detail.message;
    }
    return { error: error.message, fields };
  }
  return { error: "Хадгалж чадсангүй" };
}

function readUser(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  return {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    ...(password ? { password } : {}),
  };
}

export async function createUserAction(_state: UserFormState, formData: FormData): Promise<UserFormState> {
  const token = await tokenOrLogin();
  try {
    const input = readUser(formData);
    if (!input.password) return { fields: { password: "Нууц үг хоосон байж болохгүй" }, error: "Оруулсан мэдээлэл буруу байна" };
    await createAdmin({ name: input.name, email: input.email, password: input.password }, token);
  } catch (error) {
    return failure(error);
  }
  redirect("/admin/users");
}

export async function updateUserAction(id: number, _state: UserFormState, formData: FormData): Promise<UserFormState> {
  const token = await tokenOrLogin();
  try {
    await updateAdmin(id, readUser(formData), token);
  } catch (error) {
    return failure(error);
  }
  redirect("/admin/users");
}

export async function deleteUserAction(formData: FormData) {
  const token = await tokenOrLogin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  await removeAdmin(id, token);
  redirect("/admin/users");
}
