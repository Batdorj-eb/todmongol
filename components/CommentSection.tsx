"use client";

import { useActionState, useEffect, useState, type ChangeEvent } from "react";
import { createCommentAction, type CommentFormState } from "@/app/(site)/information/actions";
import { fieldClass } from "@/components/ui";
import type { Comment } from "@/lib/articles";

export function CommentSection({ articleId, comments }: { articleId: number; comments: Comment[] }) {
  const roots = comments.filter((comment) => comment.parentId === null);
  const replies = (id: number) => comments.filter((comment) => comment.parentId === id);
  const [replyTo, setReplyTo] = useState<number | null>(null);

  return (
    <section className="mt-10 border-t border-line pt-8">
      <h3 className="font-display text-2xl">Сэтгэгдэл</h3>
      {roots.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Сэтгэгдэл алга.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {roots.map((comment) => (
            <li key={comment.id} className="rounded-lg bg-cream px-4 py-3 ring-1 ring-line">
              <CommentBody comment={comment} />
              <button
                type="button"
                onClick={() => setReplyTo((current) => (current === comment.id ? null : comment.id))}
                className="mt-2 text-sm font-medium text-primary hover:underline"
              >
                {replyTo === comment.id ? "Болих" : "Хариулах"}
              </button>
              {replies(comment.id).length > 0 ? (
                <ul className="mt-3 space-y-2 border-l border-line pl-4">
                  {replies(comment.id).map((reply) => (
                    <li key={reply.id} className="rounded-lg bg-surface px-3 py-2 ring-1 ring-line">
                      <CommentBody comment={reply} />
                    </li>
                  ))}
                </ul>
              ) : null}
              {replyTo === comment.id ? (
                <ReplyForm articleId={articleId} parentId={comment.id} onDone={() => setReplyTo(null)} />
              ) : null}
            </li>
          ))}
        </ul>
      )}
      <CommentForm articleId={articleId} />
    </section>
  );
}

function CommentBody({ comment }: { comment: Comment }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-semibold">{comment.name}</p>
        <p className="text-xs text-muted">{comment.createdAt}</p>
      </div>
      <p className="mt-2 text-sm leading-6 text-ink">{comment.body}</p>
    </>
  );
}

function CommentForm({ articleId }: { articleId: number }) {
  const [state, formAction, pending] = useActionState(createCommentAction.bind(null, articleId), {} as CommentFormState);
  const [values, setValues] = useState({ name: "", body: "" });

  useEffect(() => {
    if (state.ok) setValues({ name: "", body: "" });
  }, [state.ok]);

  return (
    <form action={formAction} className="mt-6 grid max-w-xl gap-4">
      <CommentFields
        idPrefix="comment"
        bodyLabel="Сэтгэгдэл"
        values={values}
        state={state}
        onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))}
      />
      {state.error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <button type="submit" disabled={pending} className="w-fit rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
        {pending ? "Илгээж байна…" : "Илгээх"}
      </button>
    </form>
  );
}

function ReplyForm({ articleId, parentId, onDone }: { articleId: number; parentId: number; onDone: () => void }) {
  const [state, formAction, pending] = useActionState(createCommentAction.bind(null, articleId), {} as CommentFormState);
  const [values, setValues] = useState({ name: "", body: "" });

  useEffect(() => {
    if (state.ok) onDone();
  }, [state.ok, onDone]);

  return (
    <form action={formAction} className="mt-3 grid max-w-xl gap-3">
      <input type="hidden" name="parentId" value={parentId} />
      <CommentFields
        idPrefix={`reply-${parentId}`}
        bodyLabel="Хариу"
        values={values}
        state={state}
        onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))}
      />
      {state.error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <button type="submit" disabled={pending} className="w-fit rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
        {pending ? "Илгээж байна…" : "Хариу илгээх"}
      </button>
    </form>
  );
}

function CommentFields({
  idPrefix,
  bodyLabel,
  values,
  state,
  onChange,
}: {
  idPrefix: string;
  bodyLabel: string;
  values: { name: string; body: string };
  state: CommentFormState;
  onChange: (name: "name" | "body", value: string) => void;
}) {
  function setValue(name: "name" | "body") {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(name, event.target.value);
  }

  return (
    <>
      <label className="block text-sm font-semibold" htmlFor={`${idPrefix}-name`}>
        Нэр
        <input
          id={`${idPrefix}-name`}
          name="name"
          required
          maxLength={80}
          value={values.name}
          onChange={setValue("name")}
          className={`${fieldClass} mt-1 font-normal`}
        />
        {state.fields?.name ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.name}</p> : null}
      </label>
      <label className="block text-sm font-semibold" htmlFor={`${idPrefix}-body`}>
        {bodyLabel}
        <textarea
          id={`${idPrefix}-body`}
          name="body"
          required
          maxLength={2000}
          rows={3}
          value={values.body}
          onChange={setValue("body")}
          className={`${fieldClass} mt-1 h-auto py-2 font-normal`}
        />
        {state.fields?.body ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.body}</p> : null}
      </label>
    </>
  );
}
