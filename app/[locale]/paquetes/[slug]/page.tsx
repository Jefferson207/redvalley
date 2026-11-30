import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PackageDetail } from "@/components/PackageDetail";
import type { Locale } from "@/i18n/routing";
import { getSiteSettings } from "@/lib/site-settings";

// Cada paquete se genera la primera vez que se visita y queda en caché; se renueva cuando el panel guarda.
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { slug } = await params;
  const { tourPackages } = await getSiteSettings();
  const pkg = tourPackages.find((tour) => tour.slug === slug);
  if (!pkg) return {};
  return {
    title: `${pkg.name} | Explora Red Valley`,
    description: pkg.shortDescription
  };
}

export default async function PackagePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const { tourPackages } = await getSiteSettings();
  const pkg = tourPackages.find((tour) => tour.slug === slug);
  if (!pkg) notFound();
  return <PackageDetail pkg={pkg} locale={locale} />;
}
