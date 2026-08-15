import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isValidSession, sessionCookieName } from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isValidSession((await cookies()).get(sessionCookieName())?.value)) return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  const file = (await request.formData()).get("file");
  if (!(file instanceof File) || !file.type.startsWith("image/")) return NextResponse.json({ error: "Selecciona una imagen válida." }, { status: 400 });
  const form = new FormData();
  form.set("file", file);
  form.set("token", process.env.CPANEL_UPLOAD_TOKEN ?? "");
  const response = await fetch(process.env.CPANEL_UPLOAD_URL ?? "", { method: "POST", headers: { Authorization: `Bearer ${process.env.CPANEL_UPLOAD_TOKEN ?? ""}` }, body: form });
  const data = await response.json().catch(() => null) as { url?: string; error?: string } | null;
  if (!response.ok || !data?.url) return NextResponse.json({ error: data?.error ?? "La carga de imagen falló." }, { status: 502 });
  return NextResponse.json({ url: data.url });
}
