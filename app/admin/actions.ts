"use server";

import { redirect } from "next/navigation";
import { ApiError, createArticle, removeArticle, updateArticle, uploadArticleImage, uploadArticleVideo, type ArticleInput } from "@/lib/articles";
import { readAdminToken } from "@/lib/session";

export type ArticleFormState = {
  error?: string;
  fields?: Record<string, string>;
  image?: string;
  video?: string;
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
    video: String(formData.get("video") ?? ""),
  };
}

async function readVideo(formData: FormData, token: string) {
  const file = formData.get("videoFile");
  if (file instanceof File && file.size > 0) return uploadArticleVideo(file, token);
  return String(formData.get("video") ?? "").trim();
}

async function readImage(formData: FormData, token: string) {
  const file = formData.get("imageFile");
  if (file instanceof File && file.size > 0) return uploadArticleImage(file, token);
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

async function save(formData: FormData, write: (input: ArticleInput, token: string) => Promise<unknown>): Promise<ArticleFormState> {
  const token = await readAdminToken();
  if (!token) redirect("/admin/login");
  let image = "";
  let video = "";
  try {
    image = await readImage(formData, token);
    video = await readVideo(formData, token);
    const input = readArticle(formData);
    input.image = image;
    input.video = video;
    await write(input, token);
  } catch (error) {
    const result = failure(error);
    if (image.startsWith("/uploads/")) result.image = image;
    if (video.startsWith("/uploads/")) result.video = video;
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
  return save(formData, (input, token) => updateArticle(id, input, token));
}

export async function deleteArticleAction(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;
  const token = await readAdminToken();
  if (!token) redirect("/admin/login");
  await removeArticle(id, token);
  redirect("/admin/articles");
}
