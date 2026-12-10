"use client";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="max-w-xl rounded-lg bg-surface p-6 shadow ring-1 ring-line">
      <h1 className="font-display text-2xl">Алдаа гарлаа</h1>
      <p className="mt-3 text-sm text-muted">{error.message || "Хуудсыг ачаалж чадсангүй"}</p>
      <button type="button" onClick={reset} className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white">
        Дахин оролдох
      </button>
    </div>
  );
}
