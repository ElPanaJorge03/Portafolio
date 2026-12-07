import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { StatusProvider } from "@/context/StatusContext";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const DESCRIPTION =
  "Jorge Jiménez (jorge.sys) — Construyo sistemas completos, de la red al backend. Fundador de JimBar (SaaS multi-tenant con 9 clientes de pago y +1.000 reservas/mes), tiendas en producción, redes e infraestructura, Kotlin y ML.";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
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
    <html
      lang="es"
      className={`${archivo.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <LanguageProvider>
          <StatusProvider>{children}</StatusProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
