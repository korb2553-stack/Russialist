import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "russia_admin_session";
function signature(value: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must be at least 32 characters");
  return createHmac("sha256", secret).update(value).digest("hex");
}
export function createSession() {
  const payload = Buffer.from(JSON.stringify({ role: "admin", exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })).toString("base64url");
  return `${payload}.${signature(payload)}`;
}
export function isValidSession(token?: string) {
  if (!token) return false;
  const [payload, supplied] = token.split(".");
  if (!payload || !supplied) return false;
  const expected = signature(payload);
  const a = Buffer.from(supplied); const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try { const data = JSON.parse(Buffer.from(payload, "base64url").toString()); return data.role === "admin" && data.exp > Date.now(); }
  catch { return false; }
}
export async function requireAdmin() {
  const token = cookies().get(COOKIE)?.value;
  return isValidSession(token);
}
export const sessionCookieName = COOKIE;
