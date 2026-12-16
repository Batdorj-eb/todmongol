"use client";

import { deleteCategoryAction } from "@/app/admin/catalog-actions";

export function DeleteCategoryButton({ id, name }: { id: number; name: string }) {
  return (
    <form action={deleteCategoryAction}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-sm font-medium text-red-600 hover:underline"
        onClick={(event) => {
          if (!window.confirm(`«${name}» ангиллыг устгах уу?`)) event.preventDefault();
        }}
      >
        Устгах
      </button>
    </form>
  );
}
