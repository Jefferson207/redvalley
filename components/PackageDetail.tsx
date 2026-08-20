"use client";

import { CheckCircle2, Clock, Gauge, MapPin, MessageCircle, XCircle } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import type { TourPackage } from "@/data/packages";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { NavBar } from "./NavBar";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { ReservationPanel } from "./ReservationPanel";
import { Reveal } from "./Reveal";
import { SmoothScroll } from "./SmoothScroll";
import { useSiteSettings } from "./SiteSettingsProvider";
import { localizeTour, localizeTours } from "@/lib/tour-i18n";

const packageCopy: Record<Locale, {
  back: string;
  duration: string;
  difficulty: string;
  departure: string;
  from: string;
  reservePackage: string;
  experience: string;
  detailsTitle: string;
  meetingPoint: string;
  recommendedAge: string;
  people: string;
  availability: string;
  feature: string;
  policy: string;
  itinerary: string;
  itineraryTitle: string;
  includes: string;
  notIncludes: string;
  packageGallery: string;
  galleryTitle: string;
  recommendations: string;
  relatedKicker: string;
  relatedTitle: string;
  reserveNow: string;
}> = {
  es: {
    back: "Volver a experiencias",
    duration: "Duracion",
    difficulty: "Dificultad",
    departure: "Salida",
    from: "Desde",
    reservePackage: "Reservar este paquete",
    experience: "La experiencia",
    detailsTitle: "Detalles para decidir rápido.",
    meetingPoint: "Punto de encuentro",
    recommendedAge: "Edad recomendada",
    people: "Personas",
    availability: "Disponibilidad",
    feature: "Caracteristica principal",
    policy: "Política",
    itinerary: "Itinerario",
    itineraryTitle: "El camino por etapas.",
    includes: "Incluye",
    notIncludes: "No incluye",
    packageGallery: "Galeria del paquete",
    galleryTitle: "Mira la ruta antes de reservar.",
    recommendations: "Recomendaciones",
    relatedKicker: "También puedes mirar",
    relatedTitle: "Paquetes relacionados.",
    reserveNow: "Reservar ahora"
  },
  en: {
    back: "Back to experiences",
    duration: "Duration",
    difficulty: "Difficulty",
    departure: "Departure",
    from: "From",
    reservePackage: "Book this package",
    experience: "The experience",
    detailsTitle: "Details to decide quickly.",
    meetingPoint: "Meeting point",
    recommendedAge: "Recommended age",
    people: "People",
    availability: "Availability",
    feature: "Main feature",
    policy: "Policy",
    itinerary: "Itinerary",
    itineraryTitle: "The route by stages.",
    includes: "Includes",
    notIncludes: "Not included",
    packageGallery: "Package gallery",
    galleryTitle: "See the route before booking.",
    recommendations: "Recommendations",
    relatedKicker: "You may also like",
    relatedTitle: "Related packages.",
    reserveNow: "Book now"
  },
  pt: {
    back: "Voltar para experiencias",
    duration: "Duracao",
    difficulty: "Dificuldade",
    departure: "Saida",
    from: "Desde",
    reservePackage: "Reservar este pacote",
    experience: "A experiencia",
    detailsTitle: "Detalhes para decidir rapido.",
    meetingPoint: "Ponto de encontro",
    recommendedAge: "Idade recomendada",
    people: "Pessoas",
    availability: "Disponibilidade",
    feature: "Caracteristica principal",
    policy: "Politica",
    itinerary: "Itinerario",
    itineraryTitle: "O caminho por etapas.",
    includes: "Inclui",
    notIncludes: "Nao inclui",
    packageGallery: "Galeria do pacote",
    galleryTitle: "Veja a rota antes de reservar.",
    recommendations: "Recomendacoes",
    relatedKicker: "Voce tambem pode ver",
    relatedTitle: "Pacotes relacionados.",
    reserveNow: "Reservar agora"
  }
};

export function PackageDetail({ pkg: sourcePkg, locale }: { pkg: TourPackage; locale: Locale }) {
  const [reserveOpen, setReserveOpen] = useState(false);
  const { tourPackages } = useSiteSettings();
  const pkg = localizeTour(sourcePkg, locale);
  const related = localizeTours(tourPackages, locale).filter((item) => item.slug !== pkg.slug).slice(0, 2);
  const c = packageCopy[locale];

  return (
    <>
      <SmoothScroll />
      <NavBar />
      <main className="package-page">
        <section className="package-hero relative min-h-screen overflow-hidden">
          <Image src={pkg.heroImage} alt={pkg.name} fill priority sizes="100vw" className="object-cover" />
          <div className="package-hero-overlay absolute inset-0" />
          <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center px-5 pb-20 pt-32 text-center md:pb-24 md:pt-40">
            <div className="package-hero-copy max-w-4xl">
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="inline-flex rounded-full bg-solar px-4 py-2 text-xs font-black uppercase tracking-[.18em] text-black md:text-sm">{pkg.category}</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 32, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: .75, delay: .1, ease: [0.22, 1, 0.36, 1] }} className="cinema-title mt-6 break-words text-3xl md:text-4xl xl:text-5xl">{pkg.name}</motion.h1>
              <motion.span initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ duration: .55, delay: .58, ease: "easeOut" }} className="package-title-line" />
              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .42 }} className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/80 md:text-lg">{pkg.tagline}</motion.p>
              <div className="package-metrics mx-auto mt-7 max-w-3xl">
                <Metric icon={<Clock />} label={c.duration} value={pkg.duration} />
                <Metric icon={<Gauge />} label={c.difficulty} value={pkg.difficulty} />
                <Metric icon={<MapPin />} label={c.departure} value={pkg.departureTime} />
                <Metric icon={<MessageCircle />} label={c.from} value={pkg.price ? `${pkg.currency} ${pkg.promoPrice ?? pkg.price}` : "Consultar precio"} />
              </div>
              <button className="package-reserve mt-7" type="button" onClick={() => setReserveOpen(true)}>
                {c.reservePackage}
              </button>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr]">
            <Reveal>
              <p className="text-sm font-black uppercase tracking-[.22em] text-skyglass">{c.experience}</p>
              <h2 className="cinema-title mt-3 text-3xl md:text-4xl">{c.detailsTitle}</h2>
              <p className="mt-6 text-lg leading-8 text-white/68">{pkg.fullDescription}</p>
            </Reveal>
            <Reveal className="grid gap-4 md:grid-cols-2">
              {[
                [c.meetingPoint, pkg.meetingPoint],
                [c.recommendedAge, pkg.recommendedAge],
                [c.people, `${pkg.minPeople} a ${pkg.maxPeople}`],
                [c.availability, pkg.availability],
                [c.feature, pkg.feature],
                [c.policy, pkg.cancellationPolicy]
              ].map(([label, value]) => (
                <article className="rounded-3xl border border-white/10 bg-white/[.045] p-5" key={label}>
                  <p className="text-xs uppercase tracking-[.18em] text-solar">{label}</p>
                  <p className="mt-2 font-semibold text-white/82">{value}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-5">
            <Reveal>
              <p className="text-sm font-black uppercase tracking-[.22em] text-ember">{c.itinerary}</p>
              <h2 className="cinema-title mt-3 text-3xl md:text-4xl">{c.itineraryTitle}</h2>
            </Reveal>
            <div className="mt-10 grid gap-4">
              {pkg.itinerary.map((stage, index) => (
                <Reveal key={stage.title} delay={index * .05}>
                  <article className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[.045] p-5 md:grid-cols-[220px_1fr] md:items-center">
                    <div className="text-xl font-black text-solar md:text-2xl">{stage.time}</div>
                    <div>
                      <h3 className="text-xl font-black md:text-2xl">{stage.title}</h3>
                      <p className="mt-2 text-white/64">{stage.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2">
            <Reveal>
              <h2 className="cinema-title text-3xl md:text-4xl">{c.includes}</h2>
              <div className="mt-6 space-y-3">
                {pkg.included.map((item) => (
                  <p className="flex items-center gap-3 rounded-2xl bg-emerald-500/10 p-4 text-white/82" key={item}>
                    <CheckCircle2 className="text-emerald-400" />
                    {item}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={.1}>
              <h2 className="cinema-title text-3xl md:text-4xl">{c.notIncludes}</h2>
              <div className="mt-6 space-y-3">
                {pkg.notIncluded.map((item) => (
                  <p className="flex items-center gap-3 rounded-2xl bg-ember/10 p-4 text-white/82" key={item}>
                    <XCircle className="text-ember" />
                    {item}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-5">
            <Reveal>
              <p className="text-sm font-black uppercase tracking-[.22em] text-solar">{c.packageGallery}</p>
              <h2 className="cinema-title mt-3 text-3xl md:text-4xl">{c.galleryTitle}</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {pkg.gallery.map((src, index) => (
                <Reveal key={src} delay={index * .05}>
                  <div className={`relative overflow-hidden rounded-[2rem] border border-white/10 ${index === 0 ? "h-[520px] md:col-span-2" : "h-[250px]"}`}>
                    <Image src={src} alt={`${pkg.name} fotografía ${index + 1}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-5">
            <Reveal>
              <h2 className="cinema-title text-3xl md:text-4xl">{c.recommendations}</h2>
            </Reveal>
            <div className="mt-6 flex flex-wrap gap-3">
              {pkg.recommendations.map((item) => (
                <span className="rounded-full border border-white/10 bg-white/[.06] px-5 py-3 font-bold text-white/78" key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-5">
            <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-black uppercase tracking-[.22em] text-skyglass">{c.relatedKicker}</p>
                <h2 className="cinema-title mt-3 text-3xl md:text-4xl">{c.relatedTitle}</h2>
              </div>
              <button className="magnetic hidden rounded-full bg-ember px-7 py-4 font-black text-white md:inline-flex" onClick={() => setReserveOpen(true)} type="button">
                {c.reservePackage}
              </button>
            </Reveal>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {related.map((item) => (
                <Link href={`/paquetes/${item.slug}`} key={item.slug} className="group relative h-80 overflow-hidden rounded-[2rem] border border-white/10">
                  <Image src={item.heroImage} alt={item.name} fill sizes="50vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                  <div className="absolute bottom-0 p-6">
                    <h3 className="cinema-title text-3xl">{item.name}</h3>
                    <p className="mt-2 text-white/64">{item.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FloatingWhatsApp />

      <button className="fixed bottom-4 left-4 right-4 z-40 rounded-2xl bg-ember px-5 py-4 font-black text-white shadow-glow md:hidden" type="button" onClick={() => setReserveOpen(true)}>
        {c.reserveNow}
      </button>

      <ReservationPanel pkg={pkg} open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="package-metric text-center">
      <div className="package-metric-heading">
        <span className="package-metric-icon">{icon}</span>
        <p>{label}</p>
      </div>
      <p className="package-metric-value">{value}</p>
    </div>
  );
}
