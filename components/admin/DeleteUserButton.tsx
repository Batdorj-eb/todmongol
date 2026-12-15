"use client";

import { deleteUserAction } from "@/app/admin/users-actions";

export function DeleteUserButton({ id, name }: { id: number; name: string }) {
  return (
    <form action={deleteUserAction}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-sm font-medium text-red-600 hover:underline"
        onClick={(event) => {
          if (!window.confirm(`«${name}» хэрэглэгчийг устгах уу?`)) event.preventDefault();
        }}
      >
        Устгах
      </button>
    </form>
  );
}
