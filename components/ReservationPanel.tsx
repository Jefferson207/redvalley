"use client";

import { ArrowLeft, CalendarDays, CheckCircle2, Mail, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { TourPackage } from "@/data/packages";
import { getMinDate } from "@/lib/reservation";
import { useSiteSettings } from "./SiteSettingsProvider";

type Props = {
  pkg: TourPackage | null;
  open: boolean;
  onClose: () => void;
};

type ReservationForm = {
  date: string;
  adults: number;
  children: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  pickup: string;
  description: string;
};

const inputClass = "w-full rounded-2xl border border-white/15 bg-white/[.07] px-4 py-3 text-white outline-none transition focus:border-solar";

export function ReservationPanel({ pkg, open, onClose }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<ReservationForm>({ date: "", adults: 2, children: 0, firstName: "", lastName: "", email: "", phone: "", country: "", pickup: "", description: "" });
  const { company } = useSiteSettings();

  useEffect(() => {
    if (!open) return;
    setForm({ date: "", adults: 2, children: 0, firstName: "", lastName: "", email: "", phone: "", country: "", pickup: "", description: "" });
    setStep(1);
    setSubmitted(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !pkg) return null;

  const continueToContact = (event: React.MouseEvent<HTMLButtonElement>) => {
    const formElement = event.currentTarget.form;
    if (formElement?.reportValidity()) setStep(2);
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Nueva reserva: ${pkg.name} - ${form.date}`;
    const body = [
      "Nueva solicitud de reserva",
      "",
      `Paquete: ${pkg.name}`,
      `Fecha deseada: ${form.date}`,
      `Adultos: ${form.adults}`,
      `Niños: ${form.children}`,
      "",
      "Datos del cliente",
      `Nombres: ${form.firstName}`,
      `Apellidos: ${form.lastName}`,
      `Correo: ${form.email}`,
      `Celular: ${form.phone}`,
      `País: ${form.country}`,
      `Punto de recojo: ${form.pickup}`,
      `Descripción: ${form.description || "Sin descripción adicional"}`
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="reservation-title" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="ml-auto flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#100d0a] shadow-2xl">
        <div className="relative min-h-48 overflow-hidden">
          <Image src={pkg.heroImage} alt={pkg.name} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#100d0a] via-black/30 to-transparent" />
          <button className="absolute right-4 top-4 z-10 rounded-full bg-black/55 p-3 text-white" type="button" onClick={onClose} aria-label="Cerrar reserva"><X size={20} /></button>
          <div className="absolute bottom-5 left-5 right-5 z-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-solar px-3 py-1 text-xs font-black uppercase text-black"><CalendarDays size={14} /> Reserva</p>
            <h2 id="reservation-title" className="cinema-title mt-3 text-3xl text-white">{pkg.name}</h2>
          </div>
        </div>

        {submitted ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400"><CheckCircle2 size={34} /></span>
            <h3 className="mt-6 text-3xl font-black text-white">Solicitud preparada</h3>
            <p className="mt-4 max-w-md leading-7 text-white/75">Envía el correo que se abrió para completar tu solicitud. Un asesor se comunicará con usted a la brevedad.</p>
            <button className="mt-8 rounded-2xl bg-solar px-6 py-3 font-black text-black" type="button" onClick={onClose}>Cerrar</button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-1 flex-col p-5 md:p-8">
            <div className="flex gap-2"><span className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-ember" : "bg-white/15"}`} /><span className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-ember" : "bg-white/15"}`} /></div>
            {step === 1 ? <div className="mt-7 flex-1"><p className="text-sm font-black uppercase tracking-[.16em] text-solar">Paso 1 de 2</p><h3 className="mt-2 text-2xl font-black text-white">Datos de la reserva</h3><div className="mt-7 space-y-5"><Field label="Fecha deseada"><input className={inputClass} type="date" min={getMinDate()} required value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} /></Field><Field label="Cantidad de adultos"><input className={inputClass} type="number" min={1} required value={form.adults} onChange={(event) => setForm((current) => ({ ...current, adults: Number(event.target.value) }))} /></Field><Field label="Cantidad de niños"><input className={inputClass} type="number" min={0} required value={form.children} onChange={(event) => setForm((current) => ({ ...current, children: Number(event.target.value) }))} /></Field></div></div> : <div className="mt-7 flex-1"><p className="text-sm font-black uppercase tracking-[.16em] text-solar">Paso 2 de 2</p><h3 className="mt-2 text-2xl font-black text-white">Datos de contacto</h3><div className="mt-7 space-y-5"><Field label="Nombres"><input className={inputClass} required value={form.firstName} onChange={(event) => setForm((current) => ({ ...current, firstName: event.target.value }))} /></Field><Field label="Apellidos"><input className={inputClass} required value={form.lastName} onChange={(event) => setForm((current) => ({ ...current, lastName: event.target.value }))} /></Field><Field label="Correo electrónico"><input className={inputClass} type="email" required placeholder="nombre@correo.com" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} /></Field><Field label="Celular"><input className={inputClass} type="tel" minLength={7} required placeholder="+51 906 415 908" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} /></Field><Field label="País"><input className={inputClass} required placeholder="Perú" value={form.country} onChange={(event) => setForm((current) => ({ ...current, country: event.target.value }))} /></Field><Field label="¿Dónde será el recojo?"><input className={inputClass} required placeholder="Hotel, dirección o punto de encuentro" value={form.pickup} onChange={(event) => setForm((current) => ({ ...current, pickup: event.target.value }))} /></Field><Field label="Descripción de la reserva (opcional)"><textarea className={`${inputClass} min-h-28 resize-none`} placeholder="Indica cualquier detalle adicional para tu reserva" value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} /></Field></div></div>}
            <div className="mt-8 flex gap-3">{step === 2 && <button className="rounded-2xl border border-white/20 px-5 text-white" type="button" onClick={() => setStep(1)} aria-label="Volver"><ArrowLeft size={19} /></button>}{step === 1 ? <button className="flex-1 rounded-2xl bg-solar px-5 py-4 font-black text-black" type="button" onClick={continueToContact}>Continuar</button> : <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-ember px-5 py-4 font-black text-white" type="submit"><Mail size={19} /> Enviar solicitud</button>}</div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-2 block text-sm font-bold text-white/80">{label}</span>{children}</label>;
}
