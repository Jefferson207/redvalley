"use client";

import { MessageCircle } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useSiteSettings } from "./SiteSettingsProvider";

export function FloatingWhatsApp() {
  const t = useTranslations("floatingWhatsapp");
  const { company, branding } = useSiteSettings();

  return (
    <a
      href={company.socialLinks.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label={t("aria")}
    >
      <span className="floating-whatsapp-card">
        <span className="floating-whatsapp-avatar">
          <Image src={branding.logoUrl} alt="" fill sizes="52px" className="object-contain" />
        </span>
        <span>
          <span className="block text-sm font-black text-ember">{branding.displayName}</span>
          <span className="block text-lg font-black leading-tight text-white">{t("message")}</span>
        </span>
      </span>
      <span className="floating-whatsapp-button">
        <MessageCircle size={34} strokeWidth={2.5} />
      </span>
    </a>
  );
}
