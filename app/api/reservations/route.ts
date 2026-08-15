import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const required = ["tour", "date", "firstName", "lastName", "email", "phone", "country", "pickup"] as const;
type Reservation = Record<(typeof required)[number], string> & { adults?: number; children?: number; description?: string };
const escapeHtml = (value: string) => value.replace(/[&<>\"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character);

export async function POST(request: Request) {
  let reservation: Reservation;
  try { reservation = await request.json(); } catch { return NextResponse.json({ error: "Datos de reserva inválidos." }, { status: 400 }); }
  if (!required.every((field) => typeof reservation[field] === "string" && reservation[field].trim())) return NextResponse.json({ error: "Completa los datos obligatorios de la reserva." }, { status: 422 });
  if (!/^\S+@\S+\.\S+$/.test(reservation.email)) return NextResponse.json({ error: "Correo electrónico inválido." }, { status: 422 });

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM ?? user;
  const recipient = process.env.RESERVATION_RECIPIENT ?? "reservas@exploraredvalley.com";
  if (!host || !user || !password || !from) return NextResponse.json({ error: "El envío de reservas aún no está configurado." }, { status: 503 });

  const entries = [
    ["Tour", reservation.tour], ["Fecha deseada", reservation.date], ["Pasajeros", `${reservation.adults ?? 0} adulto(s), ${reservation.children ?? 0} niño(s)`],
    ["Cliente", `${reservation.firstName} ${reservation.lastName}`], ["Correo", reservation.email], ["Celular", reservation.phone],
    ["País", reservation.country], ["Recojo", reservation.pickup], ["Detalles", reservation.description?.trim() || "Sin detalles adicionales"],
  ];
  const detailRows = entries.map(([label, value]) => `<tr><td style="padding:13px 0;color:#746f68;font-size:13px;width:38%;vertical-align:top">${escapeHtml(label)}</td><td style="padding:13px 0;color:#181512;font-size:15px;font-weight:700;line-height:1.45">${escapeHtml(value)}</td></tr>`).join("");
  const emailHtml = `<!doctype html><html><body style="margin:0;padding:0;background:#f4f1ed;font-family:Arial,Helvetica,sans-serif;color:#181512"><div style="display:none;max-height:0;overflow:hidden">Nueva solicitud para ${escapeHtml(reservation.tour)}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ed;padding:32px 12px"><tr><td align="center"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 8px 24px rgba(28,19,10,.10)"><tr><td style="background:#15110e;padding:30px 36px"><p style="margin:0 0 9px;color:#ffbd2e;font-size:11px;font-weight:800;letter-spacing:2.5px">EXPLORA RED VALLEY</p><h1 style="margin:0;color:#ffffff;font-size:28px;line-height:1.2">Nueva solicitud<br>de reserva</h1></td></tr><tr><td style="padding:30px 36px 12px"><p style="margin:0 0 8px;color:#e8472d;font-size:11px;font-weight:800;letter-spacing:1.8px">TOUR SOLICITADO</p><p style="margin:0;color:#181512;font-size:23px;font-weight:800;line-height:1.28">${escapeHtml(reservation.tour)}</p></td></tr><tr><td style="padding:14px 36px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e8e3dc">${detailRows}</table></td></tr><tr><td style="padding:0 36px 30px"><a href="mailto:${escapeHtml(reservation.email)}" style="display:inline-block;background:#ef482d;border-radius:10px;padding:14px 20px;color:#ffffff;text-decoration:none;font-weight:800;font-size:14px">Responder al cliente</a></td></tr><tr><td style="padding:21px 36px;background:#faf8f5;border-top:1px solid #eee9e2"><p style="margin:0;color:#746f68;font-size:12px;line-height:1.5">Solicitud enviada desde el sitio web de Explora Red Valley.<br>Cuatrimotos hacia la Montaña de Colores.</p></td></tr></table></td></tr></table></body></html>`;

  try {
    const transporter = nodemailer.createTransport({ host, port, secure: process.env.SMTP_SECURE === "true", auth: { user, pass: password } });
    await transporter.sendMail({
      from: `Explora Red Valley <${from}>`, to: recipient, replyTo: reservation.email,
      subject: `Nueva reserva: ${reservation.tour}`,
      text: `EXPLORA RED VALLEY — NUEVA SOLICITUD DE RESERVA\n\n${entries.map(([label, value]) => `${label}: ${value}`).join("\n")}`,
      html: emailHtml,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Reservation SMTP error", error);
    return NextResponse.json({ error: "No se pudo enviar la solicitud. Inténtalo nuevamente o contáctanos por WhatsApp." }, { status: 502 });
  }
}
