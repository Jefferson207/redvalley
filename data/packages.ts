import type { LucideIcon } from "lucide-react";
import { Bike, Mountain, Route, ShieldCheck, Sparkles, Users } from "lucide-react";

// Las categorías se administran desde el panel, por lo que deben aceptar valores nuevos.
export type PackageCategory = string;

export type TourPackage = {
  slug: string;
  name: string;
  tagline: string;
  category: PackageCategory;
  heroImage: string;
  gallery: string[];
  shortDescription: string;
  fullDescription: string;
  price?: number;
  promoPrice?: number;
  currency: "S/";
  duration: string;
  departureTime: string;
  meetingPoint: string;
  difficulty: string;
  recommendedAge: string;
  minPeople: number;
  maxPeople: number;
  feature: string;
  availability: string;
  activities: string[];
  included: string[];
  notIncluded: string[];
  recommendations: string[];
  cancellationPolicy: string;
  itinerary: { title: string; text: string; time: string }[];
  schedules: string[];
};

type TourListing = Pick<TourPackage, "name" | "category" | "duration">;

const tourListings: TourListing[] = [
  { name: "Tour Montaña de Colores", category: "Tours de 1 día", duration: "1 día" },
  { name: "Tour Montaña de Colores en Cuatrimoto", category: "Tours de 1 día", duration: "1 día" },
  { name: "Tour Valle Rojo y Montaña de Colores en Cuatrimoto", category: "Tours de 1 día", duration: "1 día" },
  { name: "Tour Maras (Cuatrimotos) – Moray", category: "Tours de 1 día", duration: "1 día" },
  { name: "Montaña de Colores Palcoyo", category: "Tours de 1 día", duration: "1 día" },
  { name: "Waqrapukara Tour", category: "Tours de 1 día", duration: "1 día" },
  { name: "Huchuy Qosqo Trek", category: "Tours de 1 día", duration: "1 día" },
  { name: "Mirador de Chonta Cusco: el vuelo de los cóndores", category: "Tours de 1 día", duration: "1 día" },
  { name: "Tour Laguna Humantay", category: "Tours de 1 día", duration: "1 día" },
  { name: "Tour 7 Lagunas Ausangate", category: "Tours de 1 día", duration: "1 día" },
  { name: "Machu Picchu Tour", category: "Cusco – Machu Picchu", duration: "1 día" },
  { name: "Machu Picchu y Valle Sagrado", category: "Cusco – Machu Picchu", duration: "2D/1N" },
  { name: "Tour Cusco a Machu Picchu", category: "Cusco – Machu Picchu", duration: "2D/1N" },
  { name: "Machu Picchu en carro", category: "Cusco – Machu Picchu", duration: "2D/1N" },
  { name: "Tour Perú Machu Picchu y Montaña 7 Colores", category: "Cusco – Machu Picchu", duration: "2D/1N" },
  { name: "Machu Picchu y Huayna Picchu", category: "Cusco – Machu Picchu", duration: "2D/1N" },
  { name: "Camino Inca", category: "Camino Inca", duration: "4 días" },
  { name: "Camino Inca Corto", category: "Camino Inca", duration: "2 días" },
  { name: "Camino del Inca Perú VIP", category: "Camino Inca", duration: "5D/4N" },
  { name: "Camino Inca Tour Valle Sagrado", category: "Camino Inca", duration: "3D/2N" },
  { name: "Camino Inca – Todo incluido", category: "Camino Inca", duration: "4 días" }
];

const images = [
  "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1531968455001-5c5272a41129?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=80"
];

const makeSlug = (name: string) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const tourPackages: TourPackage[] = tourListings.map((tour, index) => {
  const image = images[index % images.length];
  return {
    ...tour,
    slug: makeSlug(tour.name),
    tagline: `Descubre ${tour.name} con una experiencia coordinada desde Cusco.`,
    heroImage: image,
    gallery: [image, images[(index + 1) % images.length], images[(index + 2) % images.length]],
    shortDescription: `Experiencia de ${tour.duration}. Consulta itinerario, disponibilidad y tarifa.`,
    fullDescription: `Este tour forma parte de nuestra oferta en Cusco. Escríbenos para confirmar el itinerario, los servicios incluidos y la disponibilidad para la fecha que prefieras.`,
    currency: "S/",
    departureTime: "Por confirmar",
    meetingPoint: "Cusco — punto de encuentro por confirmar",
    difficulty: "Moderada",
    recommendedAge: "Por confirmar",
    minPeople: 1,
    maxPeople: 15,
    feature: tour.category,
    availability: "Consultar disponibilidad",
    activities: [tour.name],
    included: ["Servicios por confirmar al reservar"],
    notIncluded: ["Servicios por confirmar al reservar"],
    recommendations: ["Consultar recomendaciones antes de reservar"],
    cancellationPolicy: "Las condiciones de reserva y cancelación se confirman antes del pago.",
    schedules: ["Por confirmar"],
    itinerary: [{ time: "Por confirmar", title: "Itinerario", text: "Solicita el detalle del recorrido al momento de consultar tu reserva." }]
  };
});

export const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Seguridad primero", text: "Coordinación y asistencia durante el recorrido." },
  { icon: Bike, title: "Aventura en Cusco", text: "Opciones de cuatrimoto, trekking y rutas culturales." },
  { icon: Users, title: "Atención personalizada", text: "Consulta el tour ideal para tu grupo." },
  { icon: Mountain, title: "Guías locales", text: "Experiencias pensadas para disfrutar Cusco." },
  { icon: Sparkles, title: "Reserva rápida", text: "Consulta directa con todos tus datos." },
  { icon: Route, title: "Más rutas", text: "Tours de un día, Machu Picchu y Camino Inca." }
];

export const categories: Array<"Todos" | PackageCategory> = ["Todos", "Tours de 1 día", "Cusco – Machu Picchu", "Camino Inca"];

export function getPackage(slug: string) {
  return tourPackages.find((tour) => tour.slug === slug);
}
