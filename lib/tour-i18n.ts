import type { TourPackage } from "@/data/packages";
import type { Locale } from "@/i18n/routing";

const names: Record<string, { en: string; pt: string }> = {
  "tour-montana-de-colores": { en: "Rainbow Mountain Tour", pt: "Tour Montanha Colorida" },
  "tour-montana-de-colores-en-cuatrimoto": { en: "Rainbow Mountain ATV Tour", pt: "Tour de Quadriciclo na Montanha Colorida" },
  "tour-valle-rojo-y-montana-de-colores-en-cuatrimoto": { en: "Red Valley & Rainbow Mountain ATV Tour", pt: "Tour de Quadriciclo Vale Vermelho e Montanha Colorida" },
  "tour-maras-cuatrimotos-moray": { en: "Maras ATV & Moray Tour", pt: "Tour de Quadriciclo Maras e Moray" },
  "montana-de-colores-palcoyo": { en: "Palcoyo Rainbow Mountain", pt: "Montanha Colorida de Palcoyo" },
  "waqrapukara-tour": { en: "Waqrapukara Tour", pt: "Tour Waqrapukara" },
  "huchuy-qosqo-trek": { en: "Huchuy Qosqo Trek", pt: "Trekking Huchuy Qosqo" },
  "mirador-de-chonta-cusco-el-vuelo-de-los-condores": { en: "Chonta Viewpoint: Flight of the Condors", pt: "Mirante de Chonta: Voo dos Condores" },
  "tour-laguna-humantay": { en: "Humantay Lake Tour", pt: "Tour Lagoa Humantay" },
  "tour-7-lagunas-ausangate": { en: "Ausangate 7 Lakes Tour", pt: "Tour 7 Lagoas Ausangate" },
  "machu-picchu-tour": { en: "Machu Picchu Tour", pt: "Tour Machu Picchu" },
  "machu-picchu-y-valle-sagrado": { en: "Machu Picchu & Sacred Valley", pt: "Machu Picchu e Vale Sagrado" },
  "tour-cusco-a-machu-picchu": { en: "Cusco to Machu Picchu Tour", pt: "Tour de Cusco a Machu Picchu" },
  "machu-picchu-en-carro": { en: "Machu Picchu by Car", pt: "Machu Picchu de Carro" },
  "tour-peru-machu-picchu-y-montana-7-colores": { en: "Peru: Machu Picchu & Rainbow Mountain", pt: "Peru: Machu Picchu e Montanha de 7 Cores" },
  "machu-picchu-y-huayna-picchu": { en: "Machu Picchu & Huayna Picchu", pt: "Machu Picchu e Huayna Picchu" },
  "camino-inca": { en: "Inca Trail", pt: "Trilha Inca" },
  "camino-inca-corto": { en: "Short Inca Trail", pt: "Trilha Inca Curta" },
  "camino-del-inca-peru-vip": { en: "Peru VIP Inca Trail", pt: "Trilha Inca Peru VIP" },
  "camino-inca-tour-valle-sagrado": { en: "Sacred Valley Inca Trail Tour", pt: "Tour Trilha Inca Vale Sagrado" },
  "camino-inca-todo-incluido": { en: "All-Inclusive Inca Trail", pt: "Trilha Inca Tudo Incluído" },
};

const categories: Record<string, Record<Locale, string>> = {
  "Tours de 1 día": { es: "Tours de 1 día", en: "1-day tours", pt: "Passeios de 1 dia" },
  "Cusco – Machu Picchu": { es: "Cusco – Machu Picchu", en: "Cusco – Machu Picchu", pt: "Cusco – Machu Picchu" },
  "Camino Inca": { es: "Camino Inca", en: "Inca Trail", pt: "Trilha Inca" },
};

export const localizeCategory = (category: string, locale: Locale) => categories[category]?.[locale] ?? category;

const duration = (value: string, locale: Locale) => locale === "en" ? value.replace(" día", " day").replace(" días", " days") : locale === "pt" ? value.replace(" día", " dia").replace(" días", " dias") : value;

export function localizeTour(tour: TourPackage, locale: Locale): TourPackage {
  if (locale === "es") return tour;
  const isEnglish = locale === "en";
  const name = names[tour.slug]?.[locale] ?? tour.name;
  const category = localizeCategory(tour.category, locale);
  const confirmed = isEnglish ? "To be confirmed" : "A confirmar";
  const serviceNote = isEnglish ? "Services to be confirmed when booking" : "Serviços a confirmar na reserva";
  return {
    ...tour, name, category: category as TourPackage["category"],
    tagline: isEnglish ? "Discover " + name + " with a coordinated experience from Cusco." : "Conheça " + name + " com uma experiência organizada a partir de Cusco.",
    shortDescription: isEnglish ? duration(tour.duration, locale) + " experience. Check itinerary, availability and price." : "Experiência de " + duration(tour.duration, locale) + ". Consulte itinerário, disponibilidade e tarifa.",
    fullDescription: isEnglish ? "This tour is part of our Cusco offer. Contact us to confirm the itinerary, included services and availability for your preferred date." : "Este passeio faz parte da nossa oferta em Cusco. Fale conosco para confirmar o itinerário, os serviços incluídos e a disponibilidade na data desejada.",
    duration: duration(tour.duration, locale), departureTime: confirmed, meetingPoint: isEnglish ? "Cusco — meeting point to be confirmed" : "Cusco — ponto de encontro a confirmar", difficulty: isEnglish ? "Moderate" : "Moderada", recommendedAge: confirmed,
    feature: category, availability: isEnglish ? "Check availability" : "Consultar disponibilidade", activities: [name], included: [serviceNote], notIncluded: [serviceNote],
    recommendations: [isEnglish ? "Ask for recommendations before booking" : "Consulte recomendações antes de reservar"], cancellationPolicy: isEnglish ? "Booking and cancellation conditions are confirmed before payment." : "As condições de reserva e cancelamento são confirmadas antes do pagamento.",
    schedules: [confirmed], itinerary: [{ time: confirmed, title: isEnglish ? "Itinerary" : "Itinerário", text: isEnglish ? "Request the route details when making your booking inquiry." : "Solicite os detalhes do percurso ao consultar sua reserva." }],
  };
}

export const localizeTours = (tours: TourPackage[], locale: Locale) => tours.map((tour) => localizeTour(tour, locale));
