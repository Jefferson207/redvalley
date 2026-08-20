"use client";

import { useState } from "react";

const fieldClass = "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-slate-950 outline-none focus:border-amber-500";

export function ComplaintsForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/complaints", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
    const data = await response.json().catch(() => ({}));
    setLoading(false);
    if (!response.ok) return setError(data.error ?? "No se pudo enviar el reclamo.");
    setSent(true);
  }

  if (sent) return <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900"><p className="font-black">Solicitud enviada</p><p className="mt-1 text-sm">Recibimos tu reclamo o queja y te responderemos al correo registrado.</p></div>;

  return <form onSubmit={submit} className="mt-8 grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 text-slate-900 md:grid-cols-2 md:p-7">
    <div className="md:col-span-2"><h2 className="text-2xl font-black">Registra tu reclamo o queja</h2><p className="mt-2 text-sm text-slate-600">Completa tus datos. El envío llegará al mismo correo que recibe las reservas.</p></div>
    <label className="text-sm font-bold">Nombres y apellidos<input name="name" required className={fieldClass} /></label>
    <label className="text-sm font-bold">Documento de identidad<input name="document" required className={fieldClass} /></label>
    <label className="text-sm font-bold">Correo electrónico<input name="email" type="email" required className={fieldClass} /></label>
    <label className="text-sm font-bold">Teléfono<input name="phone" required className={fieldClass} /></label>
    <label className="text-sm font-bold">Tipo<select name="type" className={fieldClass}><option>Reclamo</option><option>Queja</option></select></label>
    <label className="text-sm font-bold">Fecha del incidente<input name="date" type="date" required className={fieldClass} /></label>
    <label className="text-sm font-bold md:col-span-2">Detalle<textarea name="description" required minLength={15} className={`${fieldClass} min-h-32 resize-y`} placeholder="Describe con claridad lo ocurrido." /></label>
    {error ? <p className="md:col-span-2 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
    <button disabled={loading} className="rounded-xl bg-ember px-5 py-3 font-black text-white disabled:opacity-60 md:col-span-2" type="submit">{loading ? "Enviando..." : "Enviar reclamo o queja"}</button>
  </form>;
}
