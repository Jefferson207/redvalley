import { notFound } from "next/navigation";
import { PackageDetail } from "@/components/PackageDetail";
import type { Locale } from "@/i18n/routing";
import { getSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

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
  const { tourPackages } = await getSiteSettings();
  const pkg = tourPackages.find((tour) => tour.slug === slug);
  if (!pkg) notFound();
  return <PackageDetail pkg={pkg} locale={locale} />;
}
