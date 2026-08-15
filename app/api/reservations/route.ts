import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const required = ["tour", "date", "firstName", "lastName", "email", "phone", "country", "pickup"] as const;
type Reservation = Record<(typeof required)[number], string> & { adults?: number; children?: number; description?: string };

const escapeHtml = (value: string) =>
  value.replace(/[&<>\"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character);

export async function POST(request: Request) {
  let reservation: Reservation;
  try {
    reservation = await request.json();
  } catch {
    return NextResponse.json({ error: "Datos de reserva inválidos." }, { status: 400 });
  }
  if (!required.every((field) => typeof reservation[field] === "string" && reservation[field].trim())) return NextResponse.json({ error: "Completa los datos obligatorios de la reserva." }, { status: 422 });
  if (!/^\S+@\S+\.\S+$/.test(reservation.email)) return NextResponse.json({ error: "Correo electrónico inválido." }, { status: 422 });

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM ?? user;
  const recipient = process.env.RESERVATION_RECIPIENT ?? "reservas@exploraredvalley.com";
  if (!host || !user || !password || !from) return NextResponse.json({ error: "El envío de reservas aún no está configurado." }, { status: 503 });

  const transporter = nodemailer.createTransport({ host, port, secure: process.env.SMTP_SECURE === "true", auth: { user, pass: password } });
  const entries = [["Tour", reservation.tour], ["Fecha deseada", reservation.date], ["Pasajeros", `${reservation.adults ?? 0} adulto(s), ${reservation.children ?? 0} niño(s)`], ["Cliente", `${reservation.firstName} ${reservation.lastName}`], ["Correo", reservation.email], ["Celular", reservation.phone], ["País", reservation.country], ["Recojo", reservation.pickup], ["Detalles", reservation.description?.trim() || "Sin detalles adicionales"]];
  try {
    await transporter.sendMail({
      from: `Explora Red Valley <${from}>`, to: recipient, replyTo: reservation.email, subject: `Nueva reserva: ${reservation.tour}`,
      text: entries.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `<h1>Nueva solicitud de reserva</h1><table>${entries.map(([label, value]) => `<tr><td style="padding:7px 14px 7px 0;font-weight:bold">${escapeHtml(label)}</td><td style="padding:7px 0">${escapeHtml(value)}</td></tr>`).join("")}</table>`,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Reservation SMTP error", error);
    return NextResponse.json({ error: "No se pudo enviar la solicitud. Inténtalo nuevamente o contáctanos por WhatsApp." }, { status: 502 });
  }
}
