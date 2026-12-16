"use client";

import { useActionState, useState } from "react";
import { createCategoryAction, updateCategoryAction, type CatalogFormState } from "@/app/admin/catalog-actions";
import { fieldClass } from "@/components/ui";
import type { Category } from "@/lib/articles";
import { descendantIds, flattenTree } from "@/lib/tree";

export function CategoryForm({
  category,
  categories,
  parentId = null,
  sortOrder = 0,
}: {
  category?: Category;
  categories: Category[];
  parentId?: number | null;
  sortOrder?: number;
}) {
  const action = category ? updateCategoryAction.bind(null, category.id) : createCategoryAction;
  const [state, formAction, pending] = useActionState(action, {} as CatalogFormState);
  const [values, setValues] = useState({
    name: category?.name ?? "",
    parentId: String(category?.parentId ?? parentId ?? ""),
    sortOrder: String(category?.sortOrder ?? sortOrder),
  });
  const blocked = category ? descendantIds(categories, category.id) : new Set<number>();
  const options = flattenTree(categories).filter((row) => !blocked.has(row.item.id));

  return (
    <form action={formAction} className="max-w-xl rounded-lg bg-surface p-5 shadow ring-1 ring-line sm:p-6">
      <label className="block text-sm font-semibold" htmlFor="name">
        Нэр
        <input
          id="name"
          name="name"
          required
          maxLength={80}
          value={values.name}
          onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        />
        {state.fields?.name ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.name}</p> : null}
      </label>
      <label className="mt-4 block text-sm font-semibold" htmlFor="parentId">
        Эцэг ангилал
        <select
          id="parentId"
          name="parentId"
          value={values.parentId}
          onChange={(event) => setValues((current) => ({ ...current, parentId: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        >
          <option value="">Үндэс</option>
          {options.map(({ item, depth }) => (
            <option key={item.id} value={item.id}>
              {`${"\u00A0\u00A0".repeat(depth)}${item.name}`}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs font-normal text-muted">Дэд ангилал эцгийнхээ доор харагдана.</p>
        {state.fields?.parentId ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.parentId}</p> : null}
      </label>
      <label className="mt-4 block text-sm font-semibold" htmlFor="sortOrder">
        Эрэмбэ
        <input
          id="sortOrder"
          name="sortOrder"
          type="number"
          min={0}
          max={10000}
          value={values.sortOrder}
          onChange={(event) => setValues((current) => ({ ...current, sortOrder: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        />
        <p className="mt-1 text-xs font-normal text-muted">Бага тоо дээрээ гарна. Хоосон үлдээвэл хамгийн доор орно.</p>
        {state.fields?.sortOrder ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.sortOrder}</p> : null}
      </label>
      {state.error ? <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <button type="submit" disabled={pending} className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
        {pending ? "Хадгалж байна…" : "Хадгалах"}
      </button>
    </form>
  );
}
