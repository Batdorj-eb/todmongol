import { mainNav, type NavItem } from "@/lib/data";
import { request } from "@/lib/articles";
import { flattenTree } from "@/lib/tree";

export type MenuItem = {
  id: number;
  label: string;
  href: string;
  parentId: number | null;
  sortOrder: number;
};

export type MenuInput = {
  label: string;
  href: string;
  parentId: number | null;
  sortOrder?: number;
};

export function listMenus() {
  return request<{ data: MenuItem[] }>("/api/menus", { cache: "no-store" });
}

export function getMenu(id: number) {
  return request<{ data: MenuItem }>(`/api/menus/${id}`, { cache: "no-store" });
}

export function createMenu(input: MenuInput, token: string) {
  return request<{ data: MenuItem }>("/api/menus", {
    method: "POST",
    body: JSON.stringify(input),
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function updateMenu(id: number, input: MenuInput, token: string) {
  return request<{ data: MenuItem }>(`/api/menus/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function removeMenu(id: number, token: string) {
  return request<void>(`/api/menus/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function menuToNav(items: MenuItem[]): NavItem[] {
  const order = new Map(flattenTree(items).map((row, index) => [row.item.id, index]));
  const byParent = new Map<number | null, MenuItem[]>();
  for (const item of items) {
    const parentId = item.parentId ?? null;
    const list = byParent.get(parentId) ?? [];
    list.push(item);
    byParent.set(parentId, list);
  }
  for (const list of byParent.values()) {
    list.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  }

  const seen = new Set<number>();

  function walk(parentId: number | null): NavItem[] {
    const nodes: NavItem[] = [];
    for (const item of byParent.get(parentId) ?? []) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      const children = walk(item.id);
      nodes.push(children.length ? { label: item.label, href: item.href, children } : { label: item.label, href: item.href });
    }
    return nodes;
  }

  const roots = walk(null);
  for (const item of items) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    const children = walk(item.id);
    roots.push(children.length ? { label: item.label, href: item.href, children } : { label: item.label, href: item.href });
  }
  return roots;
}

export async function loadSiteNav(): Promise<NavItem[]> {
  try {
    const { data } = await listMenus();
    return menuToNav(data);
  } catch {
    return mainNav;
  }
}
