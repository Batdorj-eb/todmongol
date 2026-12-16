"use client";

import { deleteMenuAction } from "@/app/admin/catalog-actions";

export function DeleteMenuButton({ id, name }: { id: number; name: string }) {
  return (
    <form action={deleteMenuAction}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-sm font-medium text-red-600 hover:underline"
        onClick={(event) => {
          if (!window.confirm(`«${name}» цэсийг устгах уу?`)) event.preventDefault();
        }}
      >
        Устгах
      </button>
    </form>
  );
}
