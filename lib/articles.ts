export type Article = {
  id: number;
  title: string;
  date: string;
  tag: string;
  source: string;
  sourceUrl: string;
  desc: string;
  body: string[];
  image: string;
  video: string;
};

export type ArticleInput = Omit<Article, "id">;

export type Category = {
  id: number;
  name: string;
  parentId: number | null;
  sortOrder: number;
};

export type CategoryInput = {
  name: string;
  parentId: number | null;
  sortOrder?: number;
};

export type Comment = {
  id: number;
  name: string;
  body: string;
  createdAt: string;
  parentId: number | null;
};

export type CommentInput = {
  name: string;
  body: string;
  parentId?: number;
};

export type FieldError = { path: string; message: string };

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details: FieldError[] = [],
  ) {
    super(message);
  }
}

const apiUrl = process.env.API_URL ?? "http://localhost:4000";

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiUrl}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
    });
  } catch {
    throw new ApiError("API сервертэй холбогдож чадсангүй", 0);
  }

  if (response.status === 204) return undefined as T;

  const payload = (await response.json().catch(() => null)) as { error?: string; details?: FieldError[]; data?: T } | null;
  if (!response.ok) {
    throw new ApiError(payload?.error ?? "Алдаа гарлаа", response.status, payload?.details ?? []);
  }
  return payload as T;
}

export function listCategories() {
  return request<{ data: Category[] }>("/api/categories", { cache: "no-store" });
}

export function getCategory(id: number) {
  return request<{ data: Category }>(`/api/categories/${id}`, { cache: "no-store" });
}

export function createCategory(input: CategoryInput, token: string) {
  return request<{ data: Category }>("/api/categories", bearer(token, { method: "POST", body: JSON.stringify(input) }));
}

export function updateCategory(id: number, input: CategoryInput, token: string) {
  return request<{ data: Category }>(`/api/categories/${id}`, bearer(token, { method: "PUT", body: JSON.stringify(input) }));
}

export function removeCategory(id: number, token: string) {
  return request<void>(`/api/categories/${id}`, bearer(token, { method: "DELETE" }));
}

export function listArticles(query: { limit?: number; offset?: number } = {}) {
  const params = new URLSearchParams({
    limit: String(query.limit ?? 100),
    offset: String(query.offset ?? 0),
  });
  return request<{ data: Article[]; total: number }>(`/api/articles?${params}`);
}

export function getArticle(id: number) {
  return request<{ data: Article }>(`/api/articles/${id}`);
}

export function listComments(articleId: number) {
  return request<{ data: Comment[] }>(`/api/articles/${articleId}/comments`);
}

export function createComment(articleId: number, input: CommentInput) {
  return request<{ data: Comment }>(`/api/articles/${articleId}/comments`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

function bearer(token: string, init?: RequestInit): RequestInit {
  return { ...init, headers: { Authorization: `Bearer ${token}`, ...(init?.headers as Record<string, string> | undefined) } };
}

export function adminRequest<T>(path: string, token: string, init?: RequestInit) {
  return request<T>(path, bearer(token, init));
}

export function createArticle(input: ArticleInput, token: string) {
  return request<{ data: Article }>("/api/articles", bearer(token, { method: "POST", body: JSON.stringify(input) }));
}

export function updateArticle(id: number, input: ArticleInput, token: string) {
  return request<{ data: Article }>(`/api/articles/${id}`, bearer(token, { method: "PUT", body: JSON.stringify(input) }));
}

export function removeArticle(id: number, token: string) {
  return request<void>(`/api/articles/${id}`, bearer(token, { method: "DELETE" }));
}

export async function uploadArticleImage(file: File, token: string) {
  const body = new FormData();
  body.set("file", file, file.name);
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/uploads`, { method: "POST", body, headers: { Authorization: `Bearer ${token}` } });
  } catch {
    throw new ApiError("API сервертэй холбогдож чадсангүй", 0);
  }

  const payload = (await response.json().catch(() => null)) as { error?: string; data?: { path?: string } } | null;
  if (!response.ok) throw new ApiError(payload?.error ?? "Зураг хуулж чадсангүй", response.status);
  const imagePath = payload?.data?.path;
  if (!imagePath || !imagePath.startsWith("/uploads/")) throw new ApiError("Зургийн хариу буруу байна", 500);
  return imagePath;
}

export async function uploadArticleVideo(file: File, token: string) {
  const body = new FormData();
  body.set("video", file, file.name);
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/uploads/video`, { method: "POST", body, headers: { Authorization: `Bearer ${token}` } });
  } catch {
    throw new ApiError("API сервертэй холбогдож чадсангүй", 0);
  }
  const payload = (await response.json().catch(() => null)) as { error?: string; data?: { path?: string } } | null;
  if (!response.ok) throw new ApiError(payload?.error ?? "Видео хуулж чадсангүй", response.status, [{ path: "video", message: payload?.error ?? "Видео хуулж чадсангүй" }]);
  const videoPath = payload?.data?.path;
  if (!videoPath || !videoPath.startsWith("/uploads/")) throw new ApiError("Видеоны хариу буруу байна", 500);
  return videoPath;
}
