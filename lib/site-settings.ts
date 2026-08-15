import "server-only";
import { company, type Company } from "@/data/company";
import { tourPackages, type TourPackage } from "@/data/packages";

export type SiteSettings = {
  company: Company;
  tourPackages: TourPackage[];
  carouselImages: string[];
  galleryImages: string[];
};

const key = "explora-red-valley:site-settings";
const defaultSettings: SiteSettings = {
  company,
  tourPackages,
  carouselImages: tourPackages.slice(0, 3).map((tour) => tour.heroImage),
  galleryImages: [...new Set(tourPackages.flatMap((tour) => tour.gallery))]
};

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

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const data = await redis(["GET", key]);
    if (!data?.result) return defaultSettings;
    const parsed = JSON.parse(data.result) as Partial<SiteSettings>;
    if (!parsed.company || !Array.isArray(parsed.tourPackages)) return defaultSettings;
    return {
      company: { ...defaultSettings.company, ...parsed.company, socialLinks: { ...defaultSettings.company.socialLinks, ...parsed.company.socialLinks } },
      tourPackages: parsed.tourPackages,
      carouselImages: Array.isArray(parsed.carouselImages) ? parsed.carouselImages : defaultSettings.carouselImages,
      galleryImages: Array.isArray(parsed.galleryImages) ? parsed.galleryImages : defaultSettings.galleryImages
    };
  } catch {
    return defaultSettings;
  }
}

export async function saveSiteSettings(settings: SiteSettings) {
  await redis(["SET", key, JSON.stringify(settings)]);
}
