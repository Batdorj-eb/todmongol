"use client";

import { deleteArticleAction } from "@/app/admin/actions";

export function DeleteArticleButton({ id, title }: { id: number; title: string }) {
  return (
    <form action={deleteArticleAction}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-sm font-medium text-red-600 hover:underline"
        onClick={(event) => {
          if (!window.confirm(`«${title}» мэдээг устгах уу?`)) event.preventDefault();
        }}
      >
        Устгах
      </button>
    </form>
  );
}
