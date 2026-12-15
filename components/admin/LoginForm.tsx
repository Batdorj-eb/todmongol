"use client";

import { useActionState, useState } from "react";
import { loginAction, type LoginState } from "@/app/admin/session-actions";
import { fieldClass } from "@/components/ui";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, {} as LoginState);
  const [values, setValues] = useState({ email: "", password: "" });

  return (
    <form action={formAction} className="w-full max-w-md rounded-lg bg-surface p-6 shadow ring-1 ring-line">
      <h1 className="font-display text-3xl">Нэвтрэх</h1>
      <p className="mt-2 text-sm text-muted">Админ хэсэгт зөвхөн бүртгэлтэй хэрэглэгч орно.</p>
      <label className="mt-6 block text-sm font-semibold" htmlFor="email">
        Имэйл
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          value={values.email}
          onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        />
        {state.fields?.email ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.email}</p> : null}
      </label>
      <label className="mt-4 block text-sm font-semibold" htmlFor="password">
        Нууц үг
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          value={values.password}
          onChange={(event) => setValues((current) => ({ ...current, password: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        />
        {state.fields?.password ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.password}</p> : null}
      </label>
      {state.error ? <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <button type="submit" disabled={pending} className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
        {pending ? "Нэвтэрч байна…" : "Нэвтрэх"}
      </button>
    </form>
  );
}
