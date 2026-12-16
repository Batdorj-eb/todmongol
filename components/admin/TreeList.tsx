import Link from "next/link";

export function TreeList({
  empty,
  rows,
}: {
  empty: string;
  rows: {
    id: number;
    depth: number;
    title: string;
    detail?: string;
    editHref: string;
    childHref: string;
    remove: React.ReactNode;
  }[];
}) {
  if (rows.length === 0) return <p className="text-sm text-muted">{empty}</p>;

  return (
    <ul className="space-y-2">
      {rows.map((row) => (
        <li key={row.id} className="rounded-lg bg-surface shadow ring-1 ring-line" style={{ marginLeft: row.depth * 16 }}>
          <div className="flex flex-wrap items-start justify-between gap-3 p-4">
            <div className="min-w-0">
              <h2 className="font-display text-lg">{row.title}</h2>
              {row.detail ? <p className="mt-1 break-all text-sm text-muted">{row.detail}</p> : null}
            </div>
            <div className="flex items-center gap-4">
              <Link href={row.childHref} className="text-sm font-medium text-ink hover:text-primary">
                Дэд нэмэх
              </Link>
              <Link href={row.editHref} className="text-sm font-medium text-primary hover:underline">
                Засах
              </Link>
              {row.remove}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
