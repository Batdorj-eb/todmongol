"use client";

import Link from "next/link";
import { useActionState, useEffect, useState, type ChangeEvent } from "react";
import { createArticleAction, updateArticleAction, type ArticleFormState } from "@/app/admin/actions";
import { fieldClass } from "@/components/ui";
import type { Article, Category } from "@/lib/articles";

function dateValue(value?: string) {
  if (!value) return "";
  const iso = value.replace(/\./g, "-");
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : "";
}

export function ArticleForm({ article, categories }: { article?: Article; categories: Category[] }) {
  const action = article ? updateArticleAction : createArticleAction;
  const [state, formAction, pending] = useActionState(action, {} as ArticleFormState);
  const [values, setValues] = useState({
    title: article?.title ?? "",
    date: dateValue(article?.date),
    tag: article?.tag ?? "",
    source: article?.source ?? "",
    sourceUrl: article?.sourceUrl ?? "",
    desc: article?.desc ?? "",
    body: article?.body.join("\n\n") ?? "",
    image: article?.image ?? "",
  });
  const [preview, setPreview] = useState(article?.image ?? "");
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    if (!state.image) return;
    setValues((current) => ({ ...current, image: state.image ?? current.image }));
    setPreview(state.image);
  }, [state.image]);

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function setValue(name: keyof typeof values) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = event.target.value;
      setValues((current) => ({ ...current, [name]: next }));
    };
  }

  function onImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setPreview((current) => {
      if (current.startsWith("blob:")) URL.revokeObjectURL(current);
      return URL.createObjectURL(file);
    });
  }

  return (
    <form action={formAction} className="max-w-3xl rounded-lg bg-surface p-5 shadow ring-1 ring-line sm:p-6">
      {article ? <input type="hidden" name="id" value={article.id} /> : null}
      <input type="hidden" name="image" value={values.image} />
      <div className="grid gap-4">
        <Field label="Гарчиг" name="title" error={state.fields?.title}>
          <input id="title" name="title" required value={values.title} onChange={setValue("title")} className={fieldClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Огноо" name="date" error={state.fields?.date}>
            <input id="date" name="date" type="date" required value={values.date} onChange={setValue("date")} className={fieldClass} />
          </Field>
          <Field label="Ангилал" name="tag" error={state.fields?.tag}>
            <select id="tag" name="tag" required value={values.tag} onChange={setValue("tag")} className={fieldClass}>
              <option value="">Ангилал сонгох</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Эх сурвалж" name="source" error={state.fields?.source}>
            <input id="source" name="source" required value={values.source} onChange={setValue("source")} className={fieldClass} />
          </Field>
          <Field label="Эх сурвалжийн холбоос" name="sourceUrl" error={state.fields?.sourceUrl}>
            <input id="sourceUrl" name="sourceUrl" type="url" required value={values.sourceUrl} onChange={setValue("sourceUrl")} placeholder="https://" className={fieldClass} />
          </Field>
        </div>
        <Field label="Товч" name="desc" error={state.fields?.desc} hint="Жагсаалтад харагдах богино тайлбар.">
          <textarea id="desc" name="desc" required rows={3} value={values.desc} onChange={setValue("desc")} className={`${fieldClass} h-auto py-2`} />
        </Field>
        <Field label="Мэдээний агуулга" name="body" error={state.fields?.body} hint="Мэдээний үндсэн текст. Догол мөр бүрийг хоосон мөрөөр тусгаарлана.">
          <textarea id="body" name="body" required rows={12} value={values.body} onChange={setValue("body")} className={`${fieldClass} h-auto py-2`} />
        </Field>
        <Field label="Зураг" name="imageFile" error={state.fields?.image} hint="JPG, PNG, WEBP эсвэл GIF. 5 МБ хүртэл.">
          <input
            id="imageFile"
            name="imageFile"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            required={!values.image}
            onChange={onImage}
            className="sr-only"
          />
          <span className="inline-flex items-center gap-3">
            <span className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">Зураг сонгох</span>
            <span className="text-sm font-normal text-muted">{fileName || "Файл сонгоогүй"}</span>
          </span>
          {preview ? <img src={preview} alt="" className="mt-3 h-40 w-full rounded-md object-cover" /> : null}
        </Field>
      </div>
      {state.error ? <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="submit" disabled={pending} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
          {pending ? "Хадгалж байна…" : article ? "Хадгалах" : "Нийтлэх"}
        </button>
        <Link href="/admin/articles" className="rounded-full px-5 py-2.5 text-sm font-medium text-muted hover:text-primary">
          Буцах
        </Link>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-semibold" htmlFor={name}>
      {label}
      <div className="mt-1 font-normal">{children}</div>
      {hint ? <p className="mt-1 text-xs font-normal text-muted">{hint}</p> : null}
      {error ? <p className="mt-1 text-xs font-normal text-red-600">{error}</p> : null}
    </label>
  );
}
