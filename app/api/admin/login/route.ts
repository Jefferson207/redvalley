import { NextResponse } from "next/server";
import { createSession, sessionCookieName, validCredentials } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const { username, password } = await request.json();
  if (!validCredentials(username, password)) return NextResponse.json({ error: "Credenciales incorrectas." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookieName(), createSession(), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 12 });
  return response;
}
