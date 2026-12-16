"use client";

import { useActionState, useState } from "react";
import { createMenuAction, updateMenuAction, type CatalogFormState } from "@/app/admin/catalog-actions";
import { fieldClass } from "@/components/ui";
import type { MenuItem } from "@/lib/menus";
import { descendantIds, flattenTree } from "@/lib/tree";

export function MenuForm({
  item,
  items,
  parentId = null,
  sortOrder = 0,
}: {
  item?: MenuItem;
  items: MenuItem[];
  parentId?: number | null;
  sortOrder?: number;
}) {
  const action = item ? updateMenuAction.bind(null, item.id) : createMenuAction;
  const [state, formAction, pending] = useActionState(action, {} as CatalogFormState);
  const [values, setValues] = useState({
    label: item?.label ?? "",
    href: item?.href ?? "",
    parentId: String(item?.parentId ?? parentId ?? ""),
    sortOrder: String(item?.sortOrder ?? sortOrder),
  });
  const blocked = item ? descendantIds(items, item.id) : new Set<number>();
  const options = flattenTree(items).filter((row) => !blocked.has(row.item.id));

  return (
    <form action={formAction} className="max-w-xl rounded-lg bg-surface p-5 shadow ring-1 ring-line sm:p-6">
      <label className="block text-sm font-semibold" htmlFor="label">
        Нэр
        <input
          id="label"
          name="label"
          required
          maxLength={80}
          value={values.label}
          onChange={(event) => setValues((current) => ({ ...current, label: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        />
        {state.fields?.label ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.label}</p> : null}
      </label>
      <label className="mt-4 block text-sm font-semibold" htmlFor="href">
        Холбоос
        <input
          id="href"
          name="href"
          required
          maxLength={500}
          placeholder="/aboutus"
          value={values.href}
          onChange={(event) => setValues((current) => ({ ...current, href: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        />
        <p className="mt-1 text-xs font-normal text-muted">Дотоод хуудас / замтай, гадаад холбоос http хаягаар эхэлнэ.</p>
        {state.fields?.href ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.href}</p> : null}
      </label>
      <label className="mt-4 block text-sm font-semibold" htmlFor="parentId">
        Эцэг цэс
        <select
          id="parentId"
          name="parentId"
          value={values.parentId}
          onChange={(event) => setValues((current) => ({ ...current, parentId: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        >
          <option value="">Үндэс</option>
          {options.map(({ item: option, depth }) => (
            <option key={option.id} value={option.id}>
              {`${"\u00A0\u00A0".repeat(depth)}${option.label}`}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs font-normal text-muted">Дэд цэс толгой цэсэнд доош нээгдэнэ.</p>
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
