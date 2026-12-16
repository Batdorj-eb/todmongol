export type TreeNode = {
  id: number;
  parentId: number | null;
  sortOrder: number;
};

export function flattenTree<T extends TreeNode>(items: T[]) {
  const byParent = new Map<number | null, T[]>();
  for (const item of items) {
    const parentId = item.parentId ?? null;
    const list = byParent.get(parentId) ?? [];
    list.push(item);
    byParent.set(parentId, list);
  }
  for (const list of byParent.values()) {
    list.sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
  }

  const rows: { item: T; depth: number }[] = [];
  const seen = new Set<number>();

  function walk(parentId: number | null, depth: number) {
    for (const item of byParent.get(parentId) ?? []) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      rows.push({ item, depth });
      walk(item.id, depth + 1);
    }
  }

  walk(null, 0);
  for (const item of items) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    rows.push({ item, depth: 0 });
    walk(item.id, 1);
  }
  return rows;
}

export function descendantIds<T extends { id: number; parentId: number | null }>(items: T[], rootId: number) {
  const children = new Map<number, number[]>();
  for (const item of items) {
    if (item.parentId == null) continue;
    const list = children.get(item.parentId) ?? [];
    list.push(item.id);
    children.set(item.parentId, list);
  }
  const excluded = new Set<number>([rootId]);
  const stack = [rootId];
  while (stack.length) {
    const id = stack.pop();
    if (id == null) continue;
    for (const child of children.get(id) ?? []) {
      if (excluded.has(child)) continue;
      excluded.add(child);
      stack.push(child);
    }
  }
  return excluded;
}
