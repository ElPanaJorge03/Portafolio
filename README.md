# jorge.sys — Jorge Jiménez Portfolio

Interactive bilingual (**ES / EN**) developer & infrastructure portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Highlights

- **Live Production Monitor & Ballistic Gauges:** Real-time HTTP reachability and latency checks (`/api/status`) across active production systems (`jimbar.online`, `eryo.vercel.app`, `ariani.vercel.app`, `shadysnails.netlify.app`), displayed on spring-damped dark obsidian VU meters.
- **JimBar Flagship Rack:** Connected live to `https://api.jimbar.online/api/public/stats` (read-only telemetry with 60s cache and safe `503` degradation), paired with an interactive 6-view showcase (Landing, AI WhatsApp Bookings, Financial Analytics, Wompi Subscriptions & Checkout, Multi-Tenant Storefront, and Architecture).
- **Trionix-Style Service Stations:** Expandable project stations showing individual status gauges, problem solved, engineering architecture, outcome, and live links.
- **Articulated Spider Cameo (`SpiderThread`):** Procedurally articulated 3-segment arachnid on a scroll-progress silk thread along the right margin; cycles in alternating tetrapod gait on scroll and triggers a leg flurry + live gauge re-ping on click/tap.
- **Mobile-First & Accessible:** Dedicated `375px` mobile composition, `viewport-fit=cover`, touch-safe hover gating, `prefers-reduced-motion` compliance, and ATS-friendly CV (`public/cv_jorge_jimenez.pdf`).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables (Optional)

- `JIMBAR_STATS_URL` — Overrides the default public telemetry endpoint (`https://api.jimbar.online/api/public/stats`).
- `NEXT_PUBLIC_SITE_URL` — Canonical URL for Open Graph / Twitter metadata.
