import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Sin middleware: las redirecciones de idioma las resuelve Vercel en su red (no consumen CPU de funciones).
// Antes el middleware de next-intl se ejecutaba en CADA visita (~40% del CPU del proyecto).
const localizedSections = ["/faq", "/nosotros", "/paquetes/:path*", "/legal/:path*"];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "driatechinnovation.com" }
    ]
  },
  async redirects() {
    const withoutLocale = ["/", ...localizedSections];
    return withoutLocale.flatMap((source) => {
      const target = (locale: string) => (source === "/" ? `/${locale}` : `/${locale}${source}`);
      return [
        // Idioma del navegador (Accept-Language empieza por en / pt); si no, español.
        { source, destination: target("en"), permanent: false, has: [{ type: "header" as const, key: "accept-language", value: "en.*" }] },
        { source, destination: target("pt"), permanent: false, has: [{ type: "header" as const, key: "accept-language", value: "pt.*" }] },
        { source, destination: target("es"), permanent: false }
      ];
    });
  }
};

export default withNextIntl(nextConfig);
