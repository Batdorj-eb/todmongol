"use client";

import { useActionState, useState } from "react";
import { createUserAction, updateUserAction, type UserFormState } from "@/app/admin/users-actions";
import { fieldClass } from "@/components/ui";
import type { AdminAccount } from "@/lib/admins";

export function UserForm({ user }: { user?: AdminAccount }) {
  const action = user ? updateUserAction.bind(null, user.id) : createUserAction;
  const [state, formAction, pending] = useActionState(action, {} as UserFormState);
  const [values, setValues] = useState({ name: user?.name ?? "", email: user?.email ?? "", password: "" });

  return (
    <form action={formAction} className="max-w-xl rounded-lg bg-surface p-5 shadow ring-1 ring-line sm:p-6">
      <label className="block text-sm font-semibold" htmlFor="name">
        Нэр
        <input id="name" name="name" required maxLength={80} value={values.name} onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))} className={`${fieldClass} mt-1 font-normal`} />
        {state.fields?.name ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.name}</p> : null}
      </label>
      <label className="mt-4 block text-sm font-semibold" htmlFor="email">
        Имэйл
        <input id="email" name="email" type="email" required maxLength={200} value={values.email} onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))} className={`${fieldClass} mt-1 font-normal`} />
        {state.fields?.email ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.email}</p> : null}
      </label>
      <label className="mt-4 block text-sm font-semibold" htmlFor="password">
        Нууц үг
        <input
          id="password"
          name="password"
          type="password"
          required={!user}
          minLength={user ? undefined : 8}
          maxLength={80}
          autoComplete="new-password"
          value={values.password}
          onChange={(event) => setValues((current) => ({ ...current, password: event.target.value }))}
          className={`${fieldClass} mt-1 font-normal`}
        />
        {user ? <p className="mt-1 text-xs font-normal text-muted">Хоосон үлдээвэл одоогийн нууц үг хэвээр үлдэнэ.</p> : null}
        {state.fields?.password ? <p className="mt-1 text-xs font-normal text-red-600">{state.fields.password}</p> : null}
      </label>
      {state.error ? <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <button type="submit" disabled={pending} className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
        {pending ? "Хадгалж байна…" : "Хадгалах"}
      </button>
    </form>
  );
}
