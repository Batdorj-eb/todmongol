"use server";

import { redirect } from "next/navigation";
import { ApiError, createArticle, removeArticle, updateArticle, uploadArticleImage, type ArticleInput } from "@/lib/articles";

export type ArticleFormState = {
  error?: string;
  fields?: Record<string, string>;
  image?: string;
};

function readArticle(formData: FormData): ArticleInput {
  const body = String(formData.get("body") ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return {
    title: String(formData.get("title") ?? ""),
    date: String(formData.get("date") ?? "").trim().replace(/-/g, "."),
    tag: String(formData.get("tag") ?? ""),
    source: String(formData.get("source") ?? ""),
    sourceUrl: String(formData.get("sourceUrl") ?? ""),
    desc: String(formData.get("desc") ?? ""),
    body,
    image: String(formData.get("image") ?? ""),
  };
}

async function readImage(formData: FormData) {
  const file = formData.get("imageFile");
  if (file instanceof File && file.size > 0) return uploadArticleImage(file);
  const existing = String(formData.get("image") ?? "").trim();
  if (!existing) throw new ApiError("Зураг оруулна уу", 400, [{ path: "image", message: "Зураг оруулна уу" }]);
  return existing;
}

function failure(error: unknown): ArticleFormState {
  if (error instanceof ApiError) {
    const fields: Record<string, string> = {};
    for (const detail of error.details) {
      const key = detail.path.startsWith("body") ? "body" : detail.path;
      if (!fields[key]) fields[key] = detail.message;
    }
    return { error: error.message, fields };
  }
  return { error: "Хадгалж чадсангүй" };
}

async function save(formData: FormData, write: (input: ArticleInput) => Promise<unknown>): Promise<ArticleFormState> {
  let image = "";
  try {
    image = await readImage(formData);
    const input = readArticle(formData);
    input.image = image;
    await write(input);
  } catch (error) {
    const result = failure(error);
    if (image.startsWith("/uploads/")) result.image = image;
    return result;
  }
  redirect("/admin/articles");
}

export async function createArticleAction(_state: ArticleFormState, formData: FormData): Promise<ArticleFormState> {
  return save(formData, createArticle);
}

export async function updateArticleAction(_state: ArticleFormState, formData: FormData): Promise<ArticleFormState> {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { error: "Дугаар буруу байна" };
  return save(formData, (input) => updateArticle(id, input));
}

export async function deleteArticleAction(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  await removeArticle(id);
  redirect("/admin/articles");
}
