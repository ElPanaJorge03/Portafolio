import type { Metadata, Viewport } from "next";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { StatusProvider } from "@/context/StatusContext";
import "./globals.css";

const DESCRIPTION =
  "Jorge Jiménez (jorge.sys) — Construyo sistemas completos, de la red al backend. Fundador de JimBar (SaaS multi-tenant con 9 clientes de pago y +1.000 reservas/mes), tiendas en producción, redes e infraestructura, Kotlin y ML.";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.RAILWAY_PUBLIC_DOMAIN
    ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "jorge.sys — Jorge Jiménez | Full-Stack, SaaS & Infraestructura",
  description: DESCRIPTION,
  authors: [{ name: "Jorge Jiménez" }],
  keywords: [
    "Jorge Jiménez",
    "jorge.sys",
    "Full Stack Developer",
    "SaaS Multi-tenant",
    "JimBar",
    "Infraestructura",
    "Redes",
    "Next.js",
    "Django",
    "FastAPI",
    "Kotlin",
    "Barranquilla",
    "Colombia",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: "en_US",
    title: "jorge.sys — Jorge Jiménez | Sistemas completos, de la red al backend",
    description: DESCRIPTION,
    images: [{ url: "/jorge-photo.jpg", width: 800, height: 1066, alt: "Jorge Jiménez" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "jorge.sys — Jorge Jiménez",
    description: DESCRIPTION,
    images: ["/jorge-photo.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#0E0E0E",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <LanguageProvider>
          <StatusProvider>{children}</StatusProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
