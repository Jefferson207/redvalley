import type { LucideIcon } from "lucide-react";
import { Bike, Mountain, Route, ShieldCheck, Sparkles, Users } from "lucide-react";

export type PackageCategory =
  | "Cuatrimotos"
  | "Montaña de 7 Colores"
  | "Valle Rojo"
  | "Tours privados"
  | "Grupos";

export type TourPackage = {
  slug: string;
  name: string;
  tagline: string;
  category: PackageCategory;
  heroImage: string;
  gallery: string[];
  shortDescription: string;
  fullDescription: string;
  price: number;
  promoPrice?: number;
  currency: "S/";
  duration: string;
  departureTime: string;
  meetingPoint: string;
  difficulty: "Suave" | "Moderada" | "Alta";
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

export const tourPackages: TourPackage[] = [
  {
    slug: "cuatrimotos-montana-7-colores",
    name: "Cuatrimotos a Montaña de 7 Colores",
    tagline: "Acelera por caminos altoandinos hasta mirar Vinicunca de frente.",
    category: "Cuatrimotos",
    heroImage:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1531968455001-5c5272a41129?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Ruta de aventura con cuatrimotos, miradores y ascenso final hacia la montaña.",
    fullDescription:
      "Una experiencia de día completo pensada para viajeros que quieren sentir el camino, no solo llegar al destino. Combina traslado, práctica segura, manejo en ruta y tiempo libre en el paisaje altoandino.",
    price: 150,
    promoPrice: 135,
    currency: "S/",
    duration: "12 horas",
    departureTime: "4:30 a. m.",
    meetingPoint: "Centro histórico de Cusco o recojo coordinado",
    difficulty: "Moderada",
    recommendedAge: "Desde 12 años",
    minPeople: 1,
    maxPeople: 14,
    feature: "Ruta panorámica en cuatrimoto",
    availability: "Consultar disponibilidad por WhatsApp",
    activities: ["Cuatrimoto", "Miradores", "Caminata corta", "Fotografía"],
    included: ["Guía local", "Cuatrimoto", "Casco y guantes", "Asistencia en ruta"],
    notIncluded: ["Boleto de ingreso", "Almuerzo", "Gastos personales"],
    recommendations: ["Llevar abrigo", "Usar bloqueador", "Agua personal", "Documento de identidad"],
    cancellationPolicy: "La disponibilidad y políticas finales se confirman por WhatsApp antes del pago.",
    schedules: ["4:30 a. m.", "5:00 a. m."],
    itinerary: [
      { time: "04:30", title: "Recojo", text: "Inicio temprano desde Cusco para aprovechar la luz de montaña." },
      { time: "07:30", title: "Preparación", text: "Briefing de seguridad, entrega de equipo y práctica guiada." },
      { time: "08:20", title: "Ruta ATV", text: "Tramo escénico entre quebradas, pampas y montañas de colores." },
      { time: "10:30", title: "Vinicunca", text: "Llegada al mirador principal y tiempo para fotografías." },
      { time: "15:30", title: "Retorno", text: "Regreso progresivo a Cusco con paradas coordinadas." }
    ]
  },
  {
    slug: "valle-rojo-adrenalina",
    name: "Valle Rojo Adrenalina",
    tagline: "Un desvío mineral, silencioso y dramático después de la montaña.",
    category: "Valle Rojo",
    heroImage:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Extensión escénica para quienes buscan una ruta menos común y más fotográfica.",
    fullDescription:
      "Diseñado para viajeros con energía extra. El recorrido suma un tramo hacia el Valle Rojo, con paisajes de tonos intensos y una sensación más remota.",
    price: 180,
    currency: "S/",
    duration: "13 horas",
    departureTime: "4:00 a. m.",
    meetingPoint: "Recojo coordinado en Cusco",
    difficulty: "Alta",
    recommendedAge: "Desde 14 años",
    minPeople: 2,
    maxPeople: 10,
    feature: "Extensión al Valle Rojo",
    availability: "Sujeto a clima y condición de ruta",
    activities: ["Cuatrimoto", "Trekking", "Fotografía", "Miradores"],
    included: ["Guía local", "Equipo de seguridad", "Asistencia", "Oxígeno de apoyo"],
    notIncluded: ["Ingresos locales", "Alimentación", "Seguro personal"],
    recommendations: ["Aclimatarse antes", "Zapatillas de trekking", "Cortaviento", "Snacks ligeros"],
    cancellationPolicy: "Cambios por clima se coordinan directamente con el operador.",
    schedules: ["4:00 a. m."],
    itinerary: [
      { time: "04:00", title: "Salida", text: "Partida desde Cusco antes del amanecer." },
      { time: "07:20", title: "Práctica", text: "Ajuste de equipo y prueba de manejo." },
      { time: "09:10", title: "Montaña", text: "Ingreso al circuito principal de Vinicunca." },
      { time: "11:30", title: "Valle Rojo", text: "Extensión a un paisaje mineral más silencioso." },
      { time: "16:30", title: "Cierre", text: "Retorno con asistencia del guía." }
    ]
  },
  {
    slug: "privado-sunrise-7-colores",
    name: "Privado Sunrise 7 Colores",
    tagline: "Una salida más íntima, flexible y enfocada en fotografía.",
    category: "Tours privados",
    heroImage:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517825738774-7de9363ef735?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=80"
    ],
    shortDescription: "Experiencia privada con ritmo adaptable y acompañamiento personalizado.",
    fullDescription:
      "Una propuesta para parejas, familias o grupos pequeños que quieren una experiencia más cuidada, con tiempos flexibles y mejor control de paradas.",
    price: 260,
    promoPrice: 240,
    currency: "S/",
    duration: "11 horas",
    departureTime: "4:15 a. m.",
    meetingPoint: "Hotel del pasajero en zona coordinada",
    difficulty: "Moderada",
    recommendedAge: "Desde 10 años",
    minPeople: 2,
    maxPeople: 6,
    feature: "Ritmo privado y fotográfico",
    availability: "Consultar cupos privados",
    activities: ["Cuatrimoto", "Fotos al amanecer", "Miradores", "Ruta flexible"],
    included: ["Guía privado", "Recojo coordinado", "Equipo de seguridad", "Asistencia personalizada"],
    notIncluded: ["Ingresos", "Comidas", "Propinas"],
    recommendations: ["Ropa por capas", "Batería externa", "Lentes de sol", "Efectivo para ingresos"],
    cancellationPolicy: "La reserva privada queda sujeta a confirmación de movilidad, guía y clima.",
    schedules: ["4:15 a. m.", "5:00 a. m."],
    itinerary: [
      { time: "04:15", title: "Recojo privado", text: "Salida directa desde el alojamiento coordinado." },
      { time: "07:00", title: "Briefing", text: "Preparación con ritmo personalizado." },
      { time: "08:00", title: "Ruta escénica", text: "Conducción con pausas para fotos y descanso." },
      { time: "10:00", title: "Mirador", text: "Tiempo flexible en la Montaña de 7 Colores." },
      { time: "15:00", title: "Retorno", text: "Regreso a Cusco con cierre coordinado." }
    ]
  }
];

export const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Seguridad primero", text: "Briefing, equipo y asistencia durante el recorrido." },
  { icon: Bike, title: "Cuatrimotos listas", text: "Unidades preparadas para rutas altoandinas." },
  { icon: Users, title: "Grupos reducidos", text: "Mejor acompañamiento y ritmo más humano." },
  { icon: Mountain, title: "Guías locales", text: "Lectura real del clima, la ruta y los miradores." },
  { icon: Sparkles, title: "Reserva rápida", text: "Consulta directa por WhatsApp con todos tus datos." },
  { icon: Route, title: "Ruta memorable", text: "El camino es parte central de la experiencia." }
];

export const categories: Array<"Todos" | PackageCategory> = [
  "Todos",
  "Cuatrimotos",
  "Montaña de 7 Colores",
  "Valle Rojo",
  "Tours privados",
  "Grupos"
];

export function getPackage(slug: string) {
  return tourPackages.find((tour) => tour.slug === slug);
}
