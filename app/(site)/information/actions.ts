"use server";

import { revalidatePath } from "next/cache";
import { ApiError, createComment } from "@/lib/articles";

export type CommentFormState = {
  error?: string;
  fields?: Record<string, string>;
  ok?: boolean;
};

export async function createCommentAction(
  articleId: number,
  _state: CommentFormState,
  formData: FormData,
): Promise<CommentFormState> {
  try {
    const parentRaw = String(formData.get("parentId") ?? "");
    const parentId = Number(parentRaw);
    await createComment(articleId, {
      name: String(formData.get("name") ?? ""),
      body: String(formData.get("body") ?? ""),
      ...(Number.isInteger(parentId) && parentId > 0 ? { parentId } : {}),
    });
  } catch (error) {
    if (error instanceof ApiError) {
      const fields: Record<string, string> = {};
      for (const detail of error.details) {
        if (!fields[detail.path]) fields[detail.path] = detail.message;
      }
      return { error: error.message, fields };
    }
    return { error: "Сэтгэгдэл илгээж чадсангүй" };
  }

  revalidatePath(`/information/${articleId}`);
  return { ok: true };
}
