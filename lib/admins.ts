import { ApiError, adminRequest } from "@/lib/articles";
import { clearAdminToken, readAdminToken } from "@/lib/session";

export type AdminAccount = {
  id: number;
  name: string;
  email: string;
};

const apiUrl = process.env.API_URL ?? "http://localhost:4000";

export async function currentAdmin() {
  const token = await readAdminToken();
  if (!token) return null;
  try {
    const result = await adminRequest<{ data: AdminAccount }>("/api/auth/me", token);
    return result.data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      await clearAdminToken();
      return null;
    }
    throw error;
  }
}

export async function loginAdmin(email: string, password: string) {
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/auth/login`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new ApiError("API сервертэй холбогдож чадсангүй", 0);
  }

  const payload = (await response.json().catch(() => null)) as { error?: string; details?: { path: string; message: string }[]; data?: { token: string; user: AdminAccount } } | null;
  if (!response.ok || !payload?.data) throw new ApiError(payload?.error ?? "Нэвтэрч чадсангүй", response.status, payload?.details ?? []);
  return payload.data;
}

export function logoutAdmin(token: string) {
  return adminRequest<void>("/api/auth/logout", token, { method: "POST" });
}

export function listAdmins(token: string) {
  return adminRequest<{ data: AdminAccount[] }>("/api/users", token);
}

export function getAdmin(id: number, token: string) {
  return adminRequest<{ data: AdminAccount }>(`/api/users/${id}`, token);
}

export function createAdmin(input: { name: string; email: string; password: string }, token: string) {
  return adminRequest<{ data: AdminAccount }>("/api/users", token, { method: "POST", body: JSON.stringify(input) });
}

export function updateAdmin(id: number, input: { name: string; email: string; password?: string }, token: string) {
  return adminRequest<{ data: AdminAccount }>(`/api/users/${id}`, token, { method: "PUT", body: JSON.stringify(input) });
}

export function removeAdmin(id: number, token: string) {
  return adminRequest<void>(`/api/users/${id}`, token, { method: "DELETE" });
}
