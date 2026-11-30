import { setRequestLocale } from "next-intl/server";
import { HomeExperience } from "@/components/HomeExperience";
import type { Locale } from "@/i18n/routing";

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeExperience locale={locale} />;
}
