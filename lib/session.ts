import { cookies } from "next/headers";

export const adminCookie = "admin_session";

export async function readAdminToken() {
  return (await cookies()).get(adminCookie)?.value ?? "";
}

export async function writeAdminToken(token: string) {
  (await cookies()).set(adminCookie, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminToken() {
  (await cookies()).delete(adminCookie);
}
