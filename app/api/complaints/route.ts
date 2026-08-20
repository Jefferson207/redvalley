import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
const fields = ["name", "document", "email", "phone", "type", "date", "description"] as const;
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character);

export async function POST(request: Request) {
  const complaint = await request.json().catch(() => null) as Record<string, string> | null;
  if (!complaint || !fields.every((field) => typeof complaint[field] === "string" && complaint[field].trim())) return NextResponse.json({ error: "Completa todos los campos obligatorios." }, { status: 422 });
  if (!/^\S+@\S+\.\S+$/.test(complaint.email)) return NextResponse.json({ error: "Correo electrónico inválido." }, { status: 422 });
  const host = process.env.SMTP_HOST, user = process.env.SMTP_USER, password = process.env.SMTP_PASSWORD, from = process.env.SMTP_FROM ?? user;
  const recipient = process.env.RESERVATION_RECIPIENT ?? "reservas@exploraredvalley.com";
  if (!host || !user || !password || !from) return NextResponse.json({ error: "El correo aún no está configurado." }, { status: 503 });
  const rows = fields.map((field) => `<tr><td style="padding:9px 0;color:#746f68">${escapeHtml(field)}</td><td style="padding:9px 0;font-weight:700">${escapeHtml(complaint[field])}</td></tr>`).join("");
  try {
    const transporter = nodemailer.createTransport({ host, port: Number(process.env.SMTP_PORT ?? 587), secure: process.env.SMTP_SECURE === "true", auth: { user, pass: password } });
    await transporter.sendMail({ from: `Explora Red Valley <${from}>`, to: recipient, replyTo: complaint.email, subject: `${complaint.type}: ${complaint.name}`, text: `LIBRO DE RECLAMACIONES\n\n${fields.map((field) => `${field}: ${complaint[field]}`).join("\n")}`, html: `<h1>Libro de Reclamaciones</h1><table>${rows}</table>` });
    return NextResponse.json({ ok: true });
  } catch (error) { console.error("Complaints SMTP error", error); return NextResponse.json({ error: "No se pudo enviar el reclamo. Inténtalo nuevamente." }, { status: 502 }); }
}
