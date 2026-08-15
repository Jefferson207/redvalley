import "server-only";
import crypto from "crypto";

const cookieName = "explora_admin_session";
const secret = () => process.env.ADMIN_PASSWORD ?? "";

export function sessionCookieName() {
  return cookieName;
}

export function createSession() {
  const expires = Date.now() + 1000 * 60 * 60 * 12;
  const payload = `${process.env.ADMIN_USERNAME}:${expires}`;
  const signature = crypto.createHmac("sha256", secret()).update(payload).digest("hex");
  return `${Buffer.from(payload).toString("base64url")}.${signature}`;
}

export function isValidSession(value?: string) {
  if (!value || !secret()) return false;
  const [encoded, signature] = value.split(".");
  if (!encoded || !signature) return false;
  const payload = Buffer.from(encoded, "base64url").toString();
  const expected = crypto.createHmac("sha256", secret()).update(payload).digest("hex");
  if (signature.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
  const [username, expires] = payload.split(":");
  return username === process.env.ADMIN_USERNAME && Number(expires) > Date.now();
}

export function validCredentials(username: string, password: string) {
  return username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD;
}
