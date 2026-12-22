import { unstable_cache } from "next/cache";
import "server-only";
import { company, type Company } from "@/data/company";
import { tourPackages, type TourPackage } from "@/data/packages";

export type SiteSettings = {
  company: Company;
  branding: { logoUrl: string; displayName: string; tagline: string };
  home: { reserveAdventure: string; reserveWhatsApp: string };
  about: { heroImage: string; kicker: string; heroTitle: string; heroText: string; missionTitle: string; missionText: string; visionTitle: string; visionText: string; valuesTitle: string; values: Array<{ title: string; text: string }> };
  faq: { kicker: string; title: string; subtitle: string; contactTitle: string; contactText: string; items: Array<{ question: string; answer: string }> };
  legalPages: Record<string, { title: string; intro: string; points: string[]; image?: string }>;
  tourPackages: TourPackage[];
  categories: string[];
  carouselImages: string[];
  galleryImages: string[];
};

const key = "explora-red-valley:site-settings";
const defaultSettings: SiteSettings = {
  company,
  branding: { logoUrl: "/logo.png", displayName: company.name, tagline: "Cuatrimotos hacia la MontaÃ±a de 7 Colores" },
  home: { reserveAdventure: "Reservar mi aventura", reserveWhatsApp: "Reservar por WhatsApp" },
  about: {
    heroImage: "/pexels-gala-briela-842980063-35925134.jpg", kicker: "Sobre nosotros", heroTitle: "Creamos rutas de aventura con seguridad, emociÃ³n y criterio local.", heroText: "AcompaÃ±amos a viajeros que buscan vivir la MontaÃ±a de 7 Colores y el Valle Rojo de una forma mÃ¡s intensa, ordenada y memorable.", missionTitle: "MisiÃ³n", missionText: "Brindar experiencias de aventura claras, seguras y bien organizadas.", visionTitle: "VisiÃ³n", visionText: "Ser una marca referente en rutas de cuatrimotos y aventura en Cusco.", valuesTitle: "Lo que cuidamos en cada salida", values: [{ title: "Seguridad", text: "Briefing, equipo y acompaÃ±amiento durante el recorrido." }, { title: "Claridad", text: "InformaciÃ³n simple antes de reservar y antes de salir a ruta." }, { title: "Experiencia local", text: "Ritmo, clima y paradas definidos con conocimiento del territorio." }]
  },
  faq: {
    kicker: "Antes de acelerar", title: "Preguntas frecuentes", subtitle: "Respuestas claras antes de reservar tu aventura en cuatrimoto.", contactTitle: "Â¿AÃºn tienes dudas?", contactText: "EscrÃ­benos por WhatsApp y confirmamos disponibilidad, recojo, horarios y precio final antes de cerrar la reserva.", items: [{ question: "Â¿Necesito experiencia manejando?", answer: "No necesariamente. Antes de iniciar se realiza una prÃ¡ctica guiada." }, { question: "Â¿El precio es definitivo?", answer: "El total mostrado es referencial y se confirma por WhatsApp." }, { question: "Â¿Pueden recogerme en mi hotel?", answer: "El equipo confirma si el servicio de recojo aplica." }, { question: "Â¿QuÃ© pasa si hay mal clima?", answer: "La ruta puede ajustarse por seguridad antes de cerrar la reserva." }]
  },
  legalPages: {
    politicas: { title: "PolÃ­ticas y condiciones", intro: "InformaciÃ³n reunida en un solo lugar sobre privacidad, reservas, pagos, cancelaciones, cookies y atenciÃ³n al viajero.", points: ["Privacidad y datos personales.", "Reservas, pagos y cancelaciones.", "Cookies y atenciÃ³n al viajero."] },
    "terminos-condiciones": { title: "TÃ©rminos y Condiciones", intro: "Condiciones comerciales de las experiencias.", points: ["Las reservas quedan sujetas a disponibilidad."] },
    "medios-pago": { title: "Medios de Pago", intro: "InformaciÃ³n sobre formas de pago disponibles.", points: ["Los medios habilitados se confirman antes de la reserva."] },
    "politica-cancelacion": { title: "PolÃ­tica de cancelaciÃ³n", intro: "Condiciones de cambios, cancelaciones y reprogramaciones.", points: ["Cambios por clima o seguridad pueden modificar la ruta."] },
    "libro-reclamaciones": { title: "Libro de Reclamaciones", intro: "Canal de atenciÃ³n para reclamos.", points: ["El formulario oficial se agregarÃ¡ cuando se confirme el enlace."] },
    "esnna-mincetur": { title: "InformaciÃ³n ESNNA/MINCETUR", intro: "InformaciÃ³n de prevenciÃ³n y seguridad del viajero.", points: ["Consulta la informaciÃ³n oficial adjunta."], image: "/protegeme.png" }
  },
  tourPackages,
  categories: [...new Set(tourPackages.map((tour) => tour.category))],
  carouselImages: tourPackages.slice(0, 3).map((tour) => tour.heroImage),
  galleryImages: [...new Set(tourPackages.flatMap((tour) => tour.gallery))]
};

function normalizeText(value: string) {
  if (!/[ÃÂ]/.test(value)) return value;
  try { return Buffer.from(value, "latin1").toString("utf8"); } catch { return value; }
}

function normalizeSettings(settings: SiteSettings): SiteSettings {
  const normalize = (value: unknown): unknown => {
    if (typeof value === "string") return normalizeText(value);
    if (Array.isArray(value)) return value.map(normalize);
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalize(item)]));
    return value;
  };
  return normalize(settings) as SiteSettings;
}

async function redis(command: string[]) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store"
  });
  if (!response.ok) throw new Error("No se pudo conectar con la configuración.");
  return response.json() as Promise<{ result?: string | null }>;
}

// La web pública lee la configuración desde la caché de Next (no consulta la base en cada visita).
// Se renueva al instante cuando el panel guarda (revalidateTag) y, por seguridad, una vez al día.
export const SITE_SETTINGS_TAG = "site-settings";
export const getSiteSettings = unstable_cache(() => readSiteSettings(), ["site-settings"], { tags: [SITE_SETTINGS_TAG], revalidate: 86400 });

/** Lectura directa de la base, sin caché (panel administrador). */
export async function readSiteSettings(): Promise<SiteSettings> {
  try {
    const data = await redis(["GET", key]);
    if (!data?.result) return normalizeSettings(defaultSettings);
    const parsed = JSON.parse(data.result) as Partial<SiteSettings>;
    if (!parsed.company || !Array.isArray(parsed.tourPackages)) return normalizeSettings(defaultSettings);
    return normalizeSettings({
      company: { ...defaultSettings.company, ...parsed.company, socialLinks: { ...defaultSettings.company.socialLinks, ...parsed.company.socialLinks } },
      branding: { ...defaultSettings.branding, ...parsed.branding },
      home: { ...defaultSettings.home, ...parsed.home },
      about: { ...defaultSettings.about, ...parsed.about, values: Array.isArray(parsed.about?.values) ? parsed.about.values : defaultSettings.about.values },
      faq: { ...defaultSettings.faq, ...parsed.faq, items: Array.isArray(parsed.faq?.items) ? parsed.faq.items : defaultSettings.faq.items },
      legalPages: { ...defaultSettings.legalPages, ...parsed.legalPages },
      tourPackages: parsed.tourPackages,
      categories: [...new Set([
        ...(Array.isArray(parsed.categories) ? parsed.categories : []),
        ...parsed.tourPackages.map((tour) => tour.category)
      ])].filter(Boolean),
      carouselImages: Array.isArray(parsed.carouselImages) ? parsed.carouselImages : defaultSettings.carouselImages,
      galleryImages: Array.isArray(parsed.galleryImages) ? parsed.galleryImages : defaultSettings.galleryImages
    });
  } catch {
    return normalizeSettings(defaultSettings);
  }
}

export async function saveSiteSettings(settings: SiteSettings) {
  await redis(["SET", key, JSON.stringify(settings)]);
}
