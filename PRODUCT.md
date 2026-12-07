# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. **Local business clients (~65–70%, mobile-first):** Barbershops, restaurants, salons, jewelry shops, and local retail owners in Barranquilla who open the link directly on their phone via WhatsApp, Instagram, or word-of-mouth referrals. They evaluate whether Jorge can build and deliver real business software reliably, and contact him directly on WhatsApp.
2. **Recruiters & engineering teams (~30–35%, desktop):** Technical recruiters and hiring managers arriving from LinkedIn or Jorge's CV who spend more time inspecting architecture, real production systems, full-stack breadth, and shipped traction.

## Product Purpose

Prove through live production evidence—not static portfolio claims—that Jorge Jiménez designs, builds, deploys, and operates real end-to-end systems across full-stack web, SaaS, infrastructure/networking, mobile apps, and applied AI. Success means a visitor immediately trusts that Jorge ships software people actually use and pay for, and opens a direct conversation via WhatsApp ("Hablemos de tu proyecto").

## Positioning

Unlike student or agency-template developer portfolios that show static project screenshots and tutorials, Jorge operates a live multi-tenant SaaS (JimBar) with 9 paying clients, 1,000+ monthly bookings, and recurring Wompi billing, alongside real infrastructure/networking experience (incident monitoring like Trionix). The portfolio behaves like a live system Jorge operates himself—with real service status checks and a live read-only telemetry widget connected to JimBar's API—rather than a gallery of static cards.

## Operating Context

- Bilingual audience (Spanish primary for local clients + English switch for international/tech recruiters).
- Predominantly visited on phones (~65–70% mobile via WhatsApp/Instagram links), with deeper technical reading on desktop (~30–35%).
- Business conversations close directly over WhatsApp (`https://wa.me/573002728535`) with zero form friction; Email, LinkedIn, GitHub, and PDF CV serve as secondary channels.

## Capabilities and Constraints

- Existing Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4 codebase in this repository.
- Bilingual ES/EN toggle required across all copy.
- Single consistent primary CTA across hero and closing: "Hablemos de tu proyecto" (EN: "Let's talk about your project") -> WhatsApp with prefilled message.
- Live JimBar read-only public metrics API endpoint (`https://api.jimbar.online/api/public/stats`) is live and connected via `/api/status` (60s server cache matching backend cache, zero PII, safe 503 degradation).
- Undecided / excluded for now: *La Venecosteña* (still in development); *Perla Joyería* (excluded for now); *Portal El Médico de tus Finanzas* (pending confirmation whether included in v1).

## Brand Commitments

- **Name:** Jorge Jiménez (Barranquilla, Colombia; Systems Engineering student at Universidad Simón Bolívar, freelancer, SaaS founder, infrastructure/networking technician).
- **Voice & personality:** Three words — *Capacidad, movimiento, oficio*. Plainspoken builder who builds because he loves solving real problems across multiple layers (from network cabling to backend architecture to mobile apps), never corporate LinkedIn fluff or invented metrics.
- **Continuous single world:** One coherent environment from top to bottom (zoom and rhythm shift across sections, never swapping identity/skin mid-scroll).

## Evidence on Hand

- **Live production URLs:**
  - JimBar (multi-tenant SaaS, 9 paying clients, 1,000+ monthly bookings, Wompi recurring subscriptions with HMAC webhooks & rate limiting, React + Django + PostgreSQL + Railway): `https://jimbar.online/`
  - ERYO (artisan jewelry e-commerce, ~1 year live, Next.js + FastAPI + PostgreSQL): `https://eryo.vercel.app/`
  - ArianiTejidos (crochet apparel e-commerce, ~4 months live, Next.js + TypeScript): `https://ariani.vercel.app/`
  - Shady's Nails (salon booking platform & staff dashboard, Angular + FastAPI + PostgreSQL): `https://shadysnails.netlify.app/`
- **Additional real projects with visual proof:**
  - Type-2 Diabetes Risk Prediction System (Python, XGBoost, SHAP explainability, MLflow, FastAPI + Angular microservices — real screenshots held by Jorge, pending upload to `public/projects/`).
  - JimMovie (Kotlin / Jetpack Compose mobile app actively used daily by Jorge — fresh screenshots pending upload to `public/projects/`).
- **Assets currently in `public/`:** `/projects/jimbar.webp`, `/projects/eryo.webp`, `/projects/ariani.webp`, `/projects/perlajoyeria.webp`, `/projects/shadysnails.webp`, `/jimbar-logo-square.png`, `/eryo-logo.jpeg`, `/shadys-nails-logo.svg`, `/vanefi-logo.svg`, `/jorge-photo.webp`, `/cv_jorge_jimenez.pdf`.
- **Contact & profiles:** WhatsApp `https://wa.me/573002728535`, Email `Jorgejimmartinez333@gmail.com`, GitHub `https://github.com/ElPanaJorge03`, LinkedIn `https://linkedin.com/in/jorgejim333`.
- **Absences not to fabricate:** No invented client counts, testimonials, uptime percentages, or live JimBar booking counts until the real read-only endpoint returns them.

## Product Principles

1. **Proof over prose:** Real production URLs, verifiable traction, and live system telemetry carry the pitch instead of marketing adjectives.
2. **Mobile-first reality, desktop depth:** Mobile (`375px`) is the primary product experience for local clients, not a shrunk desktop layout; desktop (`1440px`) expands technical density for recruiters.
3. **One continuous operated system:** Every section belongs to the same living workshop/system—only zoom and pace change as the visitor scrolls.
4. **Zero-friction direct action:** One unmistakable WhatsApp action everywhere, with formal channels accessible without competing.
5. **Respect accessibility and motion preferences:** Full legibility and complete experience under `prefers-reduced-motion`, snappy UI feedback, and high contrast.
