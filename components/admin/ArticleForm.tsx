"use client";

import Link from "next/link";
import { useActionState, useEffect, useState, type ChangeEvent } from "react";
import { createArticleAction, updateArticleAction, type ArticleFormState } from "@/app/admin/actions";
import type { Article, Category } from "@/lib/articles";

const inputClass =
  "h-11 w-full min-w-0 rounded-md border border-line bg-surface px-3 text-base text-ink outline-none transition placeholder:text-muted focus:border-primary sm:text-sm";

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
    video: article?.video ?? "",
  });
  const [preview, setPreview] = useState(article?.image ?? "");
  const [fileName, setFileName] = useState("");
  const [videoName, setVideoName] = useState("");
  const [videoPreview, setVideoPreview] = useState(article?.video ?? "");

  useEffect(() => {
    if (state.image) {
      setValues((current) => ({ ...current, image: state.image ?? current.image }));
      setPreview(state.image);
    }
    if (state.video) {
      setValues((current) => ({ ...current, video: state.video ?? current.video }));
      setVideoPreview(state.video);
    }
  }, [state.image, state.video]);

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  useEffect(() => {
    return () => {
      if (videoPreview.startsWith("blob:")) URL.revokeObjectURL(videoPreview);
    };
  }, [videoPreview]);

  function setValue(name: keyof typeof values) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = event.target.value;
      setValues((current) => ({ ...current, [name]: next }));
    };
  }

  function onVideo(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setVideoName(file.name);
    setVideoPreview((current) => {
      if (current.startsWith("blob:")) URL.revokeObjectURL(current);
      return URL.createObjectURL(file);
    });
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
    <form action={formAction} className="max-w-3xl rounded-lg bg-surface p-4 shadow ring-1 ring-line sm:p-6">
      {article ? <input type="hidden" name="id" value={article.id} /> : null}
      <input type="hidden" name="image" value={values.image} />
      <input type="hidden" name="video" value={values.video} />
      <div className="grid gap-4">
        <Field label="Гарчиг" name="title" error={state.fields?.title}>
          <input id="title" name="title" required value={values.title} onChange={setValue("title")} className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Огноо" name="date" error={state.fields?.date}>
            <input id="date" name="date" type="date" required value={values.date} onChange={setValue("date")} className={inputClass} />
          </Field>
          <Field label="Ангилал" name="tag" error={state.fields?.tag}>
            <select id="tag" name="tag" required value={values.tag} onChange={setValue("tag")} className={inputClass}>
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
          <Field label="Эх сурвалж" name="source" error={state.fields?.source} hint="Заавал биш.">
            <input id="source" name="source" value={values.source} onChange={setValue("source")} className={inputClass} />
          </Field>
          <Field label="Эх сурвалжийн холбоос" name="sourceUrl" error={state.fields?.sourceUrl} hint="Заавал биш.">
            <input id="sourceUrl" name="sourceUrl" type="text" value={values.sourceUrl} onChange={setValue("sourceUrl")} className={inputClass} />
          </Field>
        </div>
        <Field label="Товч" name="desc" error={state.fields?.desc} hint="Жагсаалтад харагдах богино тайлбар.">
          <textarea id="desc" name="desc" required rows={3} value={values.desc} onChange={setValue("desc")} className={`${inputClass} h-auto py-2`} />
        </Field>
        <Field label="Мэдээний агуулга" name="body" error={state.fields?.body} hint="Мэдээний үндсэн текст. Догол мөр бүрийг хоосон мөрөөр тусгаарлана.">
          <textarea id="body" name="body" required rows={8} value={values.body} onChange={setValue("body")} className={`${inputClass} h-auto py-2 sm:min-h-64`} />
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
          <span className="flex flex-wrap items-center gap-3">
            <span className="inline-flex min-h-11 items-center rounded-full bg-primary px-4 text-sm font-semibold text-white">Зураг сонгох</span>
            <span className="min-w-0 text-sm font-normal break-all text-muted">{fileName || "Файл сонгоогүй"}</span>
          </span>
          {preview ? <img src={preview} alt="" className="mt-3 h-40 w-full rounded-md object-cover" /> : null}
        </Field>
        <Field label="Видео" name="videoFile" error={state.fields?.video} hint="Заавал биш. MP4, WEBM, MOV. 80 МБ хүртэл. 8 МБ-аас том бол сервер шахаж хадгална.">
          <input id="videoFile" name="videoFile" type="file" accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v" onChange={onVideo} className="sr-only" />
          <span className="flex flex-wrap items-center gap-3">
            <span className="inline-flex min-h-11 items-center rounded-full bg-primary px-4 text-sm font-semibold text-white">Видео сонгох</span>
            <span className="min-w-0 text-sm font-normal break-all text-muted">{videoName || (values.video ? "Видео хадгалсан" : "Файл сонгоогүй")}</span>
            {values.video ? (
              <button
                type="button"
                className="text-sm font-normal text-red-600 hover:underline"
                onClick={() => {
                  setValues((current) => ({ ...current, video: "" }));
                  setVideoName("");
                  setVideoPreview("");
                }}
              >
                Хасах
              </button>
            ) : null}
          </span>
          {videoPreview ? <video src={videoPreview} controls className="mt-3 w-full rounded-md bg-black" /> : null}
        </Field>
      </div>
      {state.error ? <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="submit" disabled={pending} className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
          {pending ? (videoName ? "Видеог шахаж байна…" : "Хадгалж байна…") : article ? "Хадгалах" : "Нийтлэх"}
        </button>
        <Link href="/admin/articles" className="inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium text-muted hover:text-primary">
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
