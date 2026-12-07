export type Lang = "es" | "en";

export interface LocalizedText {
  es: string;
  en: string;
}

export interface MonitoredServiceMeta {
  id: "jimbar" | "eryo" | "ariani" | "shadysnails";
  name: string;
  shortLabel: string;
  host: string;
  url: string;
  age: LocalizedText;
  role: LocalizedText;
  /** Target operating needle angle (deg, from -52 rest pin to +46 peak). */
  nominalAngle: number;
  flagship?: boolean;
}

export interface CapabilityLane {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  solves: LocalizedText;
  tools: string[];
  status: "live" | "amber";
}

export interface ServiceStation {
  id: string;
  probeId?: MonitoredServiceMeta["id"];
  name: LocalizedText;
  statusKind: "live" | "microservices" | "daily";
  statusLabel: LocalizedText;
  age: LocalizedText;
  host?: string;
  url?: string;
  repoUrl?: string;
  screenshot?: string;
  desktopScreenshots?: { id: string; src: string; label: LocalizedText }[];
  mobileScreenshots?: { id: string; src: string; label: LocalizedText }[];
  screenshotPending?: LocalizedText;
  problem: LocalizedText;
  built: LocalizedText;
  result: LocalizedText;
  stack: string[];
  nominalAngle: number;
}

export const CONTACT = {
  whatsappBase: "https://wa.me/573002728535",
  email: "Jorgejimmartinez333@gmail.com",
  github: "https://github.com/ElPanaJorge03",
  linkedin: "https://linkedin.com/in/jorgejim333",
  cv: "/cv_jorge_jimenez.pdf",
};

export function getWhatsAppHref(lang: Lang): string {
  const text =
    lang === "es"
      ? "Hola Jorge, vi tu portafolio y quiero hablar sobre un proyecto."
      : "Hi Jorge, I saw your portfolio and I'd like to talk about a project.";
  return `${CONTACT.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export const PRIMARY_CTA: LocalizedText = {
  es: "Hablemos de tu proyecto",
  en: "Let's talk about your project",
};

export const MONITORED_SERVICES: MonitoredServiceMeta[] = [
  {
    id: "jimbar",
    name: "JIMBAR",
    shortLabel: "jimbar-saas",
    host: "jimbar.online",
    url: "https://jimbar.online/",
    age: { es: "9 clientes · 1K+/mes", en: "9 clients · 1K+/mo" },
    role: { es: "SaaS Multi-Tenant", en: "Multi-Tenant SaaS" },
    nominalAngle: 28,
    flagship: true,
  },
  {
    id: "eryo",
    name: "ERYO",
    shortLabel: "ERYO",
    host: "eryo.vercel.app",
    url: "https://eryo.vercel.app/",
    age: { es: "~1 año", en: "~1 yr" },
    role: { es: "E-Commerce", en: "E-Commerce" },
    nominalAngle: 12,
  },
  {
    id: "ariani",
    name: "ArianiTejidos",
    shortLabel: "Ariani",
    host: "ariani.vercel.app",
    url: "https://ariani.vercel.app/",
    age: { es: "~4 meses", en: "~4 mos" },
    role: { es: "E-Commerce", en: "E-Commerce" },
    nominalAngle: 5,
  },
  {
    id: "shadysnails",
    name: "Shady's Nails",
    shortLabel: "Shady's",
    host: "shadysnails.netlify.app",
    url: "https://shadysnails.netlify.app/",
    age: { es: "Producción", en: "Live" },
    role: { es: "Reservas", en: "Booking" },
    nominalAngle: 9,
  },
];

export const CAPABILITY_LANES: CapabilityLane[] = [
  {
    id: "fullstack",
    title: { es: "Full-Stack & SaaS", en: "Full-Stack & SaaS" },
    summary: {
      es: "De cero a cobro recurrente en producción.",
      en: "From scratch to recurring billing in production.",
    },
    solves: {
      es: "Plataformas multi-tenant con aislamiento por cliente, tiendas online con catálogo y contraentrega, cobros recurrentes con Wompi y paneles operativos propios.",
      en: "Multi-tenant platforms with per-client isolation, live e-commerce storefronts with COD, recurring Wompi billing, and custom operations dashboards.",
    },
    tools: ["Next.js", "React", "Angular", "TypeScript", "Wompi"],
    status: "live",
  },
  {
    id: "backend-cloud",
    title: { es: "Backend, APIs & Despliegue", en: "Backend, APIs & Cloud" },
    summary: {
      es: "Arquitectura de datos, seguridad y operación continua.",
      en: "Data architecture, security, and production ops.",
    },
    solves: {
      es: "Diseño de APIs REST y microservicios, modelado relacional en PostgreSQL, webhooks con firmas HMAC, rate limiting, contenedores Docker y despliegues monitoreados en producción.",
      en: "REST APIs and microservices, PostgreSQL schema design, HMAC-signed webhooks, rate limiting, Docker containers, and monitored production deployments.",
    },
    tools: ["Django", "FastAPI", "PostgreSQL", "Docker", "Railway", "Vercel"],
    status: "live",
  },
  {
    id: "mobile-ai",
    title: { es: "Apps Móviles & IA Aplicada", en: "Mobile Apps & Applied AI" },
    summary: {
      es: "Más allá de la web tradicional.",
      en: "Engineering depth beyond standard web dev.",
    },
    solves: {
      es: "Aplicaciones Android nativas en Kotlin y Jetpack Compose para uso real cotidiano, además de microservicios clínicos con modelos XGBoost explicables (SHAP) y trazabilidad en MLflow.",
      en: "Native Android apps in Kotlin and Jetpack Compose built for daily real use, alongside clinical microservices with explainable XGBoost models (SHAP) and MLflow tracking.",
    },
    tools: ["Kotlin", "Jetpack Compose", "Python", "XGBoost", "SHAP", "MLflow"],
    status: "amber",
  },
];

export const JIMBAR_ARCH_SPECS: { key: LocalizedText; value: LocalizedText }[] = [
  {
    key: { es: "Aislamiento de datos", en: "Data isolation" },
    value: {
      es: "Multi-tenant estricto por barbería en PostgreSQL + Django",
      en: "Strict per-barbershop multi-tenancy on PostgreSQL + Django",
    },
  },
  {
    key: { es: "Cobros y seguridad", en: "Billing & security" },
    value: {
      es: "Wompi (Nequi, PSE, tarjetas), firmas HMAC y rate limiting (30/min · 180/h)",
      en: "Wompi (Nequi, PSE, cards), HMAC webhooks & rate limiting (30/min · 180/h)",
    },
  },
  {
    key: { es: "Automatización & IA", en: "Automation & AI" },
    value: {
      es: "Agente WhatsApp IA para confirmaciones/recordatorios + panel de salud financiera",
      en: "WhatsApp AI agent for confirmations/reminders + financial health analytics",
    },
  },
  {
    key: { es: "Telemetría pública", en: "Public telemetry" },
    value: {
      es: "GET api.jimbar.online/api/public/stats · caché 60s · CORS aislado · cero PII",
      en: "GET api.jimbar.online/api/public/stats · 60s cache · isolated CORS · zero PII",
    },
  },
];

export const SERVICE_STATIONS: ServiceStation[] = [
  {
    id: "eryo",
    probeId: "eryo",
    name: { es: "ERYO — Bisutería Artesanal", en: "ERYO — Artisan Jewelry" },
    statusKind: "live",
    statusLabel: { es: "operativo", en: "live" },
    age: { es: "~1 año en vivo", en: "~1 yr live" },
    host: "eryo.vercel.app",
    url: "https://eryo.vercel.app/",
    screenshot: "/projects/eryo.webp",
    problem: {
      es: "La marca gestionaba pedidos y cotizaciones personalizadas manualmente por chat, perdiendo trazabilidad en catálogo y envíos.",
      en: "The brand handled orders and custom quotes manually over chat, losing catalog clarity and order tracking.",
    },
    built: {
      es: "Tienda online completa con catálogo dinámico, carrito, pago contraentrega y flujo de cotizaciones personalizadas en Next.js + FastAPI + PostgreSQL.",
      en: "Full e-commerce storefront with dynamic catalog, cart, cash-on-delivery, and custom quote flow on Next.js + FastAPI + PostgreSQL.",
    },
    result: {
      es: "Casi 1 año operando estable en producción con clientes reales y soporte continuo.",
      en: "Nearly 1 year running reliably in production serving real orders.",
    },
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Vercel"],
    nominalAngle: 12,
  },
  {
    id: "ariani",
    probeId: "ariani",
    name: { es: "ArianiTejidos", en: "ArianiTejidos" },
    statusKind: "live",
    statusLabel: { es: "operativo", en: "live" },
    age: { es: "~4 meses en vivo", en: "~4 mos live" },
    host: "ariani.vercel.app",
    url: "https://ariani.vercel.app/",
    screenshot: "/projects/ariani.webp",
    problem: {
      es: "Necesitaban un catálogo móvil ágil para prendas tejidas en crochet donde clientes desde Instagram pudieran explorar y pedir sin fricción.",
      en: "Needed a fast mobile catalog for handmade crochet apparel so Instagram visitors could browse and order without friction.",
    },
    built: {
      es: "Tienda en línea enfocada en compra móvil, categorías claras y pedidos a medida.",
      en: "Mobile-first online storefront with clear categories and custom-order requests.",
    },
    result: {
      es: "~4 meses en producción con mejoras iterativas y clientes reales en Barranquilla.",
      en: "~4 months live in production with ongoing support for real customers.",
    },
    stack: ["Next.js", "TypeScript", "Vercel"],
    nominalAngle: 5,
  },
  {
    id: "shadysnails",
    probeId: "shadysnails",
    name: { es: "Shady's Nails", en: "Shady's Nails" },
    statusKind: "live",
    statusLabel: { es: "operativo", en: "live" },
    age: { es: "En producción", en: "Production" },
    host: "shadysnails.netlify.app",
    url: "https://shadysnails.netlify.app/",
    screenshot: "/projects/shadysnails.webp",
    problem: {
      es: "Cruces de agenda entre especialistas y confirmación manual de citas en un salón con alta rotación diaria.",
      en: "Scheduling clashes across nail specialists and manual appointment confirmation in a busy salon.",
    },
    built: {
      es: "Plataforma de reservas online con panel operativo por especialista, notificaciones automáticas y backend desacoplado.",
      en: "Online booking platform with per-specialist staff dashboard, automated notifications, and decoupled backend.",
    },
    result: {
      es: "Desplegado en producción con agenda estructurada y autenticación segura.",
      en: "Live in production with structured specialist scheduling and secure auth.",
    },
    stack: ["Angular", "FastAPI", "PostgreSQL"],
    nominalAngle: 9,
  },
  {
    id: "diabetes-ai",
    name: { es: "Diabetix — Riesgo de Diabetes Tipo 2", en: "Diabetix — Type-2 Diabetes Risk AI" },
    statusKind: "microservices",
    statusLabel: { es: "microservicios", en: "microservices" },
    age: { es: "AUC 0.831 · SHAP", en: "AUC 0.831 · SHAP" },
    repoUrl: CONTACT.github,
    desktopScreenshots: [
      {
        id: "shap",
        src: "/projects/diabetix-shap.webp",
        label: { es: "Evaluación SHAP", en: "SHAP Scoring" },
      },
      {
        id: "resumen",
        src: "/projects/diabetix-resumen.webp",
        label: { es: "Resumen", en: "Overview" },
      },
      {
        id: "mlflow",
        src: "/projects/diabetix-mlflow.webp",
        label: { es: "MLflow", en: "MLflow" },
      },
    ],
    problem: {
      es: "Un modelo predictivo clínico tipo caja negra no sirve en consulta: los médicos necesitan ver qué factores impulsan el riesgo de cada paciente, sin fuga tautológica de variables de laboratorio.",
      en: "A black-box clinical model isn't trustworthy in practice: doctors need per-patient risk drivers without target leakage from lab-only markers.",
    },
    built: {
      es: "Pipeline sobre NHANES 2017–2018 con 8 variables FINDRISC (excluyendo HbA1c/glucosa en ayunas para evitar fuga), XGBoost + explicabilidad SHAP por paciente, versionado en MLflow y 5 microservicios en Docker Compose (Angular, FastAPI Gateway, AI Service, PostgreSQL y MLflow).",
      en: "NHANES 2017–2018 pipeline on 8 FINDRISC features (excluding lab HbA1c/fasting glucose to prevent leakage), XGBoost + per-patient SHAP explainability, MLflow registry, and 5 Docker Compose microservices (Angular, FastAPI Gateway, AI Service, PostgreSQL, MLflow).",
    },
    result: {
      es: "Modelo v1.4.0 con AUC 0.831, F1 0.742 y 182 ms de latencia media (inferencia + SHAP) con trazabilidad completa de corridas en MLflow.",
      en: "Production v1.4.0 model scoring 0.831 AUC, 0.742 F1, and 182 ms avg latency (inference + SHAP) with full MLflow experiment lineage.",
    },
    stack: ["Python", "XGBoost", "SHAP", "MLflow", "FastAPI", "Angular", "Docker"],
    nominalAngle: 14,
  },
  {
    id: "jimmovie",
    name: { es: "JimMovie", en: "JimMovie" },
    statusKind: "daily",
    statusLabel: { es: "uso diario", en: "daily use" },
    age: { es: "Android Nativo", en: "Native Android" },
    repoUrl: CONTACT.github,
    mobileScreenshots: [
      {
        id: "peliculas",
        src: "/projects/jimmovie-peliculas.webp",
        label: { es: "Películas", en: "Movies" },
      },
      {
        id: "series",
        src: "/projects/jimmovie-series.webp",
        label: { es: "Series", en: "Series" },
      },
      {
        id: "tmdb",
        src: "/projects/jimmovie-tmdb.webp",
        label: { es: "TMDB", en: "TMDB" },
      },
      {
        id: "detalle",
        src: "/projects/jimmovie-detalle.webp",
        label: { es: "Detalle", en: "Detail" },
      },
    ],
    problem: {
      es: "Quería un tracker propio de películas y series sin anuncios ni cuentas externas: buscar rápido en TMDB, guardar pendientes o vistas y calificar desde el teléfono.",
      en: "Wanted a personal movie and series tracker with no ads or third-party accounts: fast TMDB lookup, watchlist/watched tracking, and ratings straight on my phone.",
    },
    built: {
      es: "App Android nativa en Kotlin y Jetpack Compose con integración a la API de TMDB, listas de películas y series, filtros por estado, calificaciones (1.0–10.0) y edición de fichas.",
      en: "Native Android app engineered in Kotlin and Jetpack Compose with TMDB API search, movies & series lists, status filters, 1.0–10.0 ratings, and full item editing.",
    },
    result: {
      es: "App personal en uso real todos los días en mi teléfono — modo oscuro fluido y prueba práctica de ingeniería móvil fuera del ecosistema web.",
      en: "Personal app I use daily on my own phone — smooth dark-mode native UX and hands-on mobile engineering beyond the web stack.",
    },
    stack: ["Kotlin", "Jetpack Compose", "TMDB API", "Android"],
    nominalAngle: 18,
  },
];
