"use client";

import { ArrowLeft, CalendarDays, CheckCircle2, Mail, X } from "lucide-react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { TourPackage } from "@/data/packages";
import { getMinDate } from "@/lib/reservation";

type Props = { pkg: TourPackage | null; open: boolean; onClose: () => void };
type ReservationForm = { date: string; adults: number; children: number; firstName: string; lastName: string; email: string; phone: string; country: string; pickup: string; description: string };
type Locale = "es" | "en" | "pt";

const inputClass = "w-full rounded-2xl border border-white/15 bg-white/[.07] px-4 py-3 text-white outline-none transition focus:border-solar";
const copy: Record<Locale, Record<string, string>> = {
  es: { reservation: "RESERVA", stepOne: "PASO 1 DE 2", stepTwo: "PASO 2 DE 2", bookingDetails: "Datos de la reserva", contactDetails: "Datos de contacto", date: "Fecha deseada", adults: "Cantidad de adultos", children: "Cantidad de niños", firstName: "Nombres", lastName: "Apellidos", email: "Correo electrónico", phone: "Celular", country: "País", pickup: "¿Dónde será el recojo?", pickupHint: "Hotel, dirección o punto de encuentro", description: "Descripción de la reserva (opcional)", descriptionHint: "Indica cualquier detalle adicional para tu reserva", continue: "Continuar", send: "Enviar solicitud", close: "Cerrar", back: "Volver", successTitle: "¡Solicitud enviada!", successText: "Tu reserva fue enviada exitosamente. Muy pronto un asesor se comunicará contigo para confirmar los detalles.", invalid: "No se pudo enviar la solicitud. Inténtalo nuevamente.", connection: "No se pudo conectar. Revisa tu conexión e inténtalo nuevamente.", emailHint: "nombre@correo.com", countryHint: "Perú" },
  en: { reservation: "BOOKING", stepOne: "STEP 1 OF 2", stepTwo: "STEP 2 OF 2", bookingDetails: "Booking details", contactDetails: "Contact details", date: "Preferred date", adults: "Number of adults", children: "Number of children", firstName: "First name", lastName: "Last name", email: "Email address", phone: "Phone number", country: "Country", pickup: "Where should we pick you up?", pickupHint: "Hotel, address or meeting point", description: "Booking notes (optional)", descriptionHint: "Share any extra details for your booking", continue: "Continue", send: "Send request", close: "Close", back: "Back", successTitle: "Request sent!", successText: "Your booking request was sent successfully. An advisor will contact you soon to confirm the details.", invalid: "We could not send your request. Please try again.", connection: "We could not connect. Check your connection and try again.", emailHint: "name@email.com", countryHint: "Country" },
  pt: { reservation: "RESERVA", stepOne: "PASSO 1 DE 2", stepTwo: "PASSO 2 DE 2", bookingDetails: "Dados da reserva", contactDetails: "Dados de contato", date: "Data desejada", adults: "Quantidade de adultos", children: "Quantidade de crianças", firstName: "Nome", lastName: "Sobrenome", email: "E-mail", phone: "Celular", country: "País", pickup: "Onde será a busca?", pickupHint: "Hotel, endereço ou ponto de encontro", description: "Descrição da reserva (opcional)", descriptionHint: "Informe qualquer detalhe adicional da sua reserva", continue: "Continuar", send: "Enviar solicitação", close: "Fechar", back: "Voltar", successTitle: "Solicitação enviada!", successText: "Sua reserva foi enviada com sucesso. Em breve um consultor entrará em contato para confirmar os detalhes.", invalid: "Não foi possível enviar sua solicitação. Tente novamente.", connection: "Não foi possível conectar. Verifique sua conexão e tente novamente.", emailHint: "nome@email.com", countryHint: "País" },
};

export function ReservationPanel({ pkg, open, onClose }: Props) {
  const activeLocale = useLocale() as Locale;
  const t = copy[activeLocale] ?? copy.es;
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<ReservationForm>({ date: "", adults: 2, children: 0, firstName: "", lastName: "", email: "", phone: "", country: "", pickup: "", description: "" });
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) { wasOpen.current = false; return; }
    if (wasOpen.current) return;
    wasOpen.current = true;
    setForm({ date: "", adults: 2, children: 0, firstName: "", lastName: "", email: "", phone: "", country: "", pickup: "", description: "" });
    setStep(1); setSubmitted(false); setSubmitError("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden"; window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKeyDown); };
  }, [open, onClose]);

  if (!open || !pkg) return null;
  const update = (field: keyof ReservationForm, value: string | number) => setForm((current) => ({ ...current, [field]: value }));
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 1) {
      if (event.currentTarget.reportValidity()) setStep(2);
      return;
    }
    setSubmitError("");
    try {
      const response = await fetch("/api/reservations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tour: pkg.name, ...form }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) return setSubmitError(data.error ?? t.invalid);
      setSubmitted(true);
    } catch { setSubmitError(t.connection); }
  };

  return <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="reservation-title" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="ml-auto flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#100d0a] shadow-2xl">
      <div className="relative min-h-48 overflow-hidden"><Image src={pkg.heroImage} alt={pkg.name} fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#100d0a] via-black/30 to-transparent" /><button className="absolute right-4 top-4 z-10 rounded-full bg-black/55 p-3 text-white" type="button" onClick={onClose} aria-label={t.close}><X size={20} /></button><div className="absolute bottom-5 left-5 right-5 z-10"><p className="inline-flex items-center gap-2 rounded-full bg-solar px-3 py-1 text-xs font-black uppercase text-black"><CalendarDays size={14} /> {t.reservation}</p><h2 id="reservation-title" className="cinema-title mt-3 text-3xl text-white">{pkg.name}</h2></div></div>
      {submitted ? <div className="flex flex-1 flex-col items-center justify-center p-8 text-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400"><CheckCircle2 size={34} /></span><h3 className="mt-6 text-3xl font-black text-white">{t.successTitle}</h3><p className="mt-4 max-w-md leading-7 text-white/75">{t.successText}</p><button className="mt-8 rounded-2xl bg-solar px-6 py-3 font-black text-black" type="button" onClick={onClose}>{t.close}</button></div> :
        <form noValidate onSubmit={submit} className="flex flex-1 flex-col p-5 md:p-8"><div className="flex gap-2"><span className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-ember" : "bg-white/15"}`} /><span className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-ember" : "bg-white/15"}`} /></div>
          {step === 1 ? <div className="mt-7 flex-1"><p className="text-sm font-black uppercase tracking-[.16em] text-solar">{t.stepOne}</p><h3 className="mt-2 text-2xl font-black text-white">{t.bookingDetails}</h3><div className="mt-7 space-y-5"><Field label={t.date}><input className={inputClass} type="date" min={getMinDate()} required value={form.date} onChange={(event) => update("date", event.target.value)} /></Field><Field label={t.adults}><input className={inputClass} type="number" min={1} required value={form.adults} onChange={(event) => update("adults", Number(event.target.value))} /></Field><Field label={t.children}><input className={inputClass} type="number" min={0} required value={form.children} onChange={(event) => update("children", Number(event.target.value))} /></Field></div></div> :
              <div className="mt-7 flex-1"><p className="text-sm font-black uppercase tracking-[.16em] text-solar">{t.stepTwo}</p><h3 className="mt-2 text-2xl font-black text-white">{t.contactDetails}</h3><div className="mt-7 space-y-5"><Field label={t.firstName}><input className={inputClass} required value={form.firstName} onChange={(event) => update("firstName", event.target.value)} /></Field><Field label={t.lastName}><input className={inputClass} required value={form.lastName} onChange={(event) => update("lastName", event.target.value)} /></Field><Field label={t.email}><input className={inputClass} type="email" required placeholder={t.emailHint} value={form.email} onChange={(event) => update("email", event.target.value)} /></Field><Field label={t.phone}><input className={inputClass} type="tel" minLength={7} required placeholder="+51 906 415 908" value={form.phone} onChange={(event) => update("phone", event.target.value)} /></Field><Field label={t.country}><input className={inputClass} required placeholder={t.countryHint} value={form.country} onChange={(event) => update("country", event.target.value)} /></Field><Field label={t.pickup}><input className={inputClass} required placeholder={t.pickupHint} value={form.pickup} onChange={(event) => update("pickup", event.target.value)} /></Field><Field label={t.description}><textarea className={`${inputClass} min-h-28 resize-none`} placeholder={t.descriptionHint} value={form.description} onChange={(event) => update("description", event.target.value)} /></Field></div></div>}
          {submitError && <p className="mt-5 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200">{submitError}</p>}<div className="mt-8 flex gap-3">{step === 2 && <button className="rounded-2xl border border-white/20 px-5 text-white" type="button" onClick={() => setStep(1)} aria-label={t.back}><ArrowLeft size={19} /></button>}{step === 1 ? <button className="flex-1 rounded-2xl bg-solar px-5 py-4 font-black text-black" type="submit">{t.continue}</button> : <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-ember px-5 py-4 font-black text-white" type="submit"><Mail size={19} /> {t.send}</button>}</div>
        </form>}
    </div>
  </div>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="block"><span className="mb-2 block text-sm font-bold text-white/80">{label}</span>{children}</label>; }
