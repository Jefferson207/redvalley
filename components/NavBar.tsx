"use client";

import { ChevronDown, Facebook, Instagram, Menu, Music2, X } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { useSiteSettings } from "./SiteSettingsProvider";
import { localizeTours } from "@/lib/tour-i18n";

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations("nav");
  const brand = useTranslations("brand");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const { company, branding, categories, tourPackages } = useSiteSettings();
  const menuCategories = useMemo(() => {
    const localizedTours = localizeTours(tourPackages, locale);
    return categories.map((category) => {
      const experiences = localizedTours.filter((tour) => tourPackages.find((original) => original.slug === tour.slug)?.category === category);
      return { category, label: experiences[0]?.category ?? category, experiences };
    });
  }, [categories, locale, tourPackages]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <nav
        className={`flex w-full items-center justify-between px-5 py-3 transition-[background-color,box-shadow,backdrop-filter] duration-300 md:px-8 ${
          scrolled ? "border-b border-white/10 bg-black/80 shadow-xl backdrop-blur-xl" : "bg-transparent"
        }`}
        aria-label="Navegacion principal"
      >
        <Link href="/#inicio" className="flex min-w-0 items-center gap-3">
          <span className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16 lg:h-24 lg:w-24">
            <Image src={branding.logoUrl} alt={branding.displayName} fill sizes="96px" className="object-contain" priority />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block text-sm font-black uppercase tracking-[.14em] text-white">
              {branding.displayName}
            </span>
            <span className="mt-0.5 hidden max-w-48 truncate text-xs text-white/54 xl:block">
              {branding.tagline || brand("tagline")}
            </span>
          </span>
        </Link>
        <div className="hidden min-w-0 items-center gap-1 lg:flex">
          {menuCategories.map(({ category, label, experiences }) => (
            <div
              key={category}
              className="relative"
              onMouseEnter={() => setOpenCategory(category)}
              onMouseLeave={() => setOpenCategory(null)}
            >
              <button
                type="button"
                onClick={() => setOpenCategory((current) => current === category ? null : category)}
                className="nav-menu-text nav-category-text flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-lg font-bold text-white transition hover:bg-white/10"
                aria-expanded={openCategory === category}
              >
                {label} <ChevronDown size={14} className={`transition ${openCategory === category ? "rotate-180" : ""}`} />
              </button>
              {openCategory === category ? (
                <div className="absolute left-0 top-full z-50 w-72 pt-2">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#100d0a]/95 p-2 shadow-2xl backdrop-blur-xl">
                    {experiences.length ? experiences.map((experience) => (
                      <Link key={experience.slug} href={`/paquetes/${experience.slug}`} onClick={() => setOpenCategory(null)} className="block rounded-xl px-3 py-2 text-sm leading-5 text-white/78 transition hover:bg-white/10 hover:text-white">
                        {experience.name}
                      </Link>
                    )) : <p className="px-3 py-2 text-sm text-white/50">Próximamente.</p>}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
        <div className="hidden rounded-full border border-white/10 bg-white/5 p-1 lg:flex">
          {["es", "en", "pt"].map((item) => (
            <Link
              key={item}
              href={pathname}
              locale={item}
              className={`nav-menu-text rounded-full px-3 py-2 text-xs font-black uppercase ${locale === item ? "bg-solar text-black" : "text-white hover:text-white"}`}
            >
              {item}
            </Link>
          ))}
        </div>
        <button
          className="rounded-full border border-white/15 p-2 text-white lg:hidden"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Abrir menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open ? (
        <div className="glass mx-4 mt-3 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl p-3 lg:hidden">
          <div className="mt-1 border-y border-white/10 py-2">
            <p className="px-4 py-2 text-xs font-black uppercase tracking-[.16em] text-solar">{t("experiences")}</p>
            {menuCategories.map(({ category, label, experiences }) => (
              <details key={category} className="group rounded-2xl">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-white/86">
                  {label} <ChevronDown size={16} className="transition group-open:rotate-180" />
                </summary>
                <div className="pb-2 pl-7 pr-3">
                  {experiences.length ? experiences.map((experience) => (
                    <Link key={experience.slug} href={`/paquetes/${experience.slug}`} onClick={() => setOpen(false)} className="block py-2 text-sm leading-5 text-white/68">
                      {experience.name}
                    </Link>
                  )) : <p className="py-2 text-sm text-white/45">Próximamente.</p>}
                </div>
              </details>
            ))}
          </div>
          <div className="mb-2 flex gap-2 px-2">
            {["es", "en", "pt"].map((item) => (
              <Link
                key={item}
                href={pathname}
                locale={item}
                onClick={() => setOpen(false)}
                className={`rounded-full px-4 py-2 text-sm font-black uppercase ${locale === item ? "bg-solar text-black" : "bg-white/10 text-white/70"}`}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      <aside className="fixed left-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2 rounded-full border border-white/15 bg-black/70 p-2 shadow-xl backdrop-blur-md md:flex" aria-label="Redes sociales">
        <a href={company.socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-[#1877F2] hover:text-white">
          <Facebook size={20} />
        </a>
        <a href={company.socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-[#E4405F] hover:text-white">
          <Instagram size={20} />
        </a>
        <a href={company.socialLinks.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white hover:text-black">
          <Music2 size={20} />
        </a>
      </aside>
    </header>
  );
}
