import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Explora Red Valley | Cuatrimotos en Cusco",
  description:
    "Experiencia inmersiva de tours en cuatrimoto hacia la Montaña de 7 Colores, con paquetes y reserva por WhatsApp.",
  keywords: ["cuatrimotos Cusco", "Montaña de 7 Colores", "Vinicunca", "tours de aventura"],
  openGraph: {
    title: "Explora Red Valley",
    description: "Conquista el camino hacia uno de los paisajes más intensos del Cusco.",
    type: "website",
    images: ["/logo.png"]
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="noise">{children}</body>
    </html>
  );
}
