"use server";

import { redirect } from "next/navigation";
import { ApiError, createCategory, removeCategory, updateCategory, type CategoryInput } from "@/lib/articles";
import { createMenu, removeMenu, updateMenu, type MenuInput } from "@/lib/menus";
import { readAdminToken } from "@/lib/session";

export type CatalogFormState = {
  error?: string;
  fields?: Record<string, string>;
};

async function tokenOrLogin() {
  const token = await readAdminToken();
  if (!token) redirect("/admin/login");
  return token;
}

function failure(error: unknown): CatalogFormState {
  if (error instanceof ApiError) {
    const fields: Record<string, string> = {};
    for (const detail of error.details) {
      if (!fields[detail.path]) fields[detail.path] = detail.message;
    }
    return { error: error.message, fields };
  }
  return { error: "Хадгалж чадсангүй" };
}

function readTree(formData: FormData): { parentId: number | null; sortOrder?: number } | CatalogFormState {
  const parentRaw = String(formData.get("parentId") ?? "").trim();
  const sortRaw = String(formData.get("sortOrder") ?? "").trim();
  const fields: Record<string, string> = {};
  let parentId: number | null = null;
  if (parentRaw) {
    const parsed = Number(parentRaw);
    if (!Number.isInteger(parsed) || parsed <= 0) fields.parentId = "Эцэг буруу байна";
    else parentId = parsed;
  }
  let sortOrder: number | undefined;
  if (sortRaw) {
    const parsed = Number(sortRaw);
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 10000) fields.sortOrder = "Эрэмбэ 0-ээс 10000 хүртэл бүхэл тоо байна";
    else sortOrder = parsed;
  }
  if (Object.keys(fields).length) return { error: "Оруулсан мэдээлэл буруу байна", fields };
  return { parentId, sortOrder };
}

function isState(value: { parentId: number | null; sortOrder?: number } | CatalogFormState): value is CatalogFormState {
  return "error" in value;
}

export async function createCategoryAction(_state: CatalogFormState, formData: FormData): Promise<CatalogFormState> {
  const token = await tokenOrLogin();
  const tree = readTree(formData);
  if (isState(tree)) return tree;
  const input: CategoryInput = { name: String(formData.get("name") ?? ""), parentId: tree.parentId, sortOrder: tree.sortOrder };
  try {
    await createCategory(input, token);
  } catch (error) {
    return failure(error);
  }
  redirect("/admin/categories");
}

export async function updateCategoryAction(id: number, _state: CatalogFormState, formData: FormData): Promise<CatalogFormState> {
  const token = await tokenOrLogin();
  const tree = readTree(formData);
  if (isState(tree)) return tree;
  const input: CategoryInput = { name: String(formData.get("name") ?? ""), parentId: tree.parentId, sortOrder: tree.sortOrder };
  try {
    await updateCategory(id, input, token);
  } catch (error) {
    return failure(error);
  }
  redirect("/admin/categories");
}

export async function deleteCategoryAction(formData: FormData) {
  const token = await tokenOrLogin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  await removeCategory(id, token);
  redirect("/admin/categories");
}

export async function createMenuAction(_state: CatalogFormState, formData: FormData): Promise<CatalogFormState> {
  const token = await tokenOrLogin();
  const tree = readTree(formData);
  if (isState(tree)) return tree;
  const input: MenuInput = {
    label: String(formData.get("label") ?? ""),
    href: String(formData.get("href") ?? ""),
    parentId: tree.parentId,
    sortOrder: tree.sortOrder,
  };
  try {
    await createMenu(input, token);
  } catch (error) {
    return failure(error);
  }
  redirect("/admin/menus");
}

export async function updateMenuAction(id: number, _state: CatalogFormState, formData: FormData): Promise<CatalogFormState> {
  const token = await tokenOrLogin();
  const tree = readTree(formData);
  if (isState(tree)) return tree;
  const input: MenuInput = {
    label: String(formData.get("label") ?? ""),
    href: String(formData.get("href") ?? ""),
    parentId: tree.parentId,
    sortOrder: tree.sortOrder,
  };
  try {
    await updateMenu(id, input, token);
  } catch (error) {
    return failure(error);
  }
  redirect("/admin/menus");
}

export async function deleteMenuAction(formData: FormData) {
  const token = await tokenOrLogin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  await removeMenu(id, token);
  redirect("/admin/menus");
}
