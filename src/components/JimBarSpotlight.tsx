"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemStatus } from "@/context/StatusContext";
import { JIMBAR_ARCH_SPECS } from "@/data/portfolio";
import { ServiceGauge } from "./ServiceGauge";

type ShowcaseView = "landing" | "reservas" | "finanzas" | "wompi" | "vitrina" | "arch";

const SHOWCASE_TABS: { id: ShowcaseView; label: { es: string; en: string } }[] = [
  { id: "landing", label: { es: "Landing", en: "Landing" } },
  { id: "reservas", label: { es: "Reservas IA", en: "AI Booking" } },
  { id: "finanzas", label: { es: "Finanzas", en: "Finances" } },
  { id: "wompi", label: { es: "Wompi", en: "Wompi" } },
  { id: "vitrina", label: { es: "Vitrina", en: "Storefront" } },
  { id: "arch", label: { es: "Arquitectura", en: "Architecture" } },
];

export function JimBarSpotlight() {
  const { lang, t } = useLanguage();
  const { data, loading, refreshing } = useSystemStatus();
  const [activeView, setActiveView] = useState<ShowcaseView>("reservas");
  const [wompiSubView, setWompiSubView] = useState<"checkout" | "history">("checkout");

  const probe = data?.services.jimbar;
  const ok = probe ? probe.ok : true;
  const latency = probe?.latencyMs;
  const statusCode = probe?.status;
  const live = data?.jimbarLive;
  const numLocale = lang === "es" ? "es-CO" : "en-US";

  const angle =
    typeof latency === "number" ? (latency < 250 ? 33 : latency < 600 ? 29 : 24) : 28;

  const updatedLabel = live?.updatedAt
    ? new Intl.DateTimeFormat("es-CO", {
        timeZone: "America/Bogota",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date(live.updatedAt))
    : null;

  return (
    <section id="jimbar" className="border-b border-[var(--rule)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <div className="overflow-hidden rounded-[14px] border border-[var(--rule-strong)] bg-[var(--panel)]">
          {/* Rack top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] bg-[var(--elevated)] px-4 py-3.5 sm:px-6">
            <div className="font-mono-code flex flex-wrap items-center gap-3 text-[12.5px]">
              <ServiceGauge
                angle={angle}
                probing={loading || refreshing}
                ok={ok}
                size="mini"
                label="JimBar status gauge"
              />
              <strong className="text-[var(--ink)]">JIMBAR</strong>
              <span className="text-[var(--ink-3)]">jimbar.online</span>
              <span className={ok ? "text-[var(--live)]" : "text-[var(--accent-text)]"}>
                {statusCode
                  ? `HTTP ${statusCode}${latency ? ` · ${latency} ms` : ""}`
                  : ok
                    ? t("● operativo", "● operational")
                    : "● offline"}
              </span>
            </div>

            {/* Horizontally scrollable tactile view selector on mobile, crisp strip on desktop */}
            <div
              className="gauge-track flex max-w-full gap-1 overflow-x-auto rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] p-1"
              role="tablist"
              aria-label={t("Pantallas y arquitectura de JimBar", "JimBar screens and architecture")}
            >
              {SHOWCASE_TABS.map((tab) => {
                const selected = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveView(tab.id)}
                    className={`font-mono-code tactile shrink-0 cursor-pointer rounded-[6px] px-2.5 py-1.5 text-[11.5px] ${
                      selected
                        ? "bg-[var(--accent-btn)] font-semibold text-[var(--accent-ink)]"
                        : "text-[var(--ink-2)]"
                    }`}
                  >
                    {tab.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.94fr_1.06fr]">
            {/* Left: Business story + REAL live API telemetry */}
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--rule)] p-5 sm:p-8 lg:border-r lg:border-b-0">
              <div className="space-y-4">
                <h2 className="font-display m-0 text-[1.75rem] leading-[1.07] font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[2.35rem]">
                  {t(
                    "Un SaaS multi-tenant con clientes pagando, construido y operado solo.",
                    "A multi-tenant SaaS with paying clients, built and operated solo."
                  )}
                </h2>
                <p className="m-0 text-[15px] leading-[1.6] text-[var(--ink-2)]">
                  {t(
                    "No es un proyecto de clase ni un CRUD disfrazado. Lo diseñé, programé, salí a venderlo y lo opero en producción: agenda por barbero, agente WhatsApp IA, salud financiera en pesos, cobros con Wompi y aislamiento estricto entre tenants.",
                    "Not a class assignment or disguised CRUD. I designed, built, sold, and operate it solo in production: per-barber scheduling, WhatsApp AI agent, real-time financial analytics, Wompi billing, and strict tenant isolation."
                  )}
                </p>
              </div>

              {/* REAL Live API Telemetry Widget connected to api.jimbar.online/api/public/stats */}
              <div className="rounded-[10px] border border-[var(--crimson-wine)] bg-[#130B0D] p-4">
                <div className="font-mono-code mb-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                  <span className="font-semibold text-[var(--ink)]">
                    {t("TELEMETRÍA EN VIVO · API JIMBAR", "LIVE TELEMETRY · JIMBAR API")}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[10.5px] font-semibold ${
                      live?.connected
                        ? "bg-[var(--live-soft)] text-[var(--live)]"
                        : live?.degraded
                          ? "bg-[var(--crimson-deep)] text-[var(--accent-text)]"
                          : "bg-[var(--elevated)] text-[var(--ink-2)]"
                    }`}
                  >
                    <span
                      className={
                        live?.connected
                          ? "led-live"
                          : live?.degraded
                            ? "led-crimson"
                            : "led-offline"
                      }
                      aria-hidden="true"
                    />
                    {loading
                      ? t("CONSULTANDO...", "QUERYING...")
                      : live?.connected
                        ? t("EN VIVO · 200 OK", "LIVE · 200 OK")
                        : t("DEGRADADO", "DEGRADED")}
                  </span>
                </div>

                <div className="font-mono-code grid grid-cols-3 gap-2 text-[12px]">
                  <div className="rounded-[6px] border border-[var(--rule)] bg-[var(--ground)] p-3">
                    <span className="block text-[10.5px] text-[var(--ink-3)]">
                      {t("Negocios activos", "Active shops")}
                    </span>
                    <strong className="mt-1 block text-[22px] leading-none font-semibold text-[var(--accent-text)]">
                      {loading
                        ? "..."
                        : live?.connected && live.activeBusinesses !== null
                          ? live.activeBusinesses.toLocaleString(numLocale)
                          : "—"}
                    </strong>
                  </div>

                  <div className="rounded-[6px] border border-[var(--rule)] bg-[var(--ground)] p-3">
                    <span className="block text-[10.5px] text-[var(--ink-3)]">
                      {t("Reservas mes", "Month bookings")}
                    </span>
                    <strong className="mt-1 block text-[22px] leading-none font-semibold text-[var(--ink)]">
                      {loading
                        ? "..."
                        : live?.connected && live.bookingsMonth !== null
                          ? live.bookingsMonth.toLocaleString(numLocale)
                          : "—"}
                    </strong>
                  </div>

                  <div className="rounded-[6px] border border-[var(--rule)] bg-[var(--ground)] p-3">
                    <span className="block text-[10.5px] text-[var(--ink-3)]">
                      {t("Reservas hoy", "Today")}
                    </span>
                    <strong className="mt-1 block text-[22px] leading-none font-semibold text-[var(--ink)]">
                      {loading
                        ? "..."
                        : live?.connected && live.bookingsToday !== null
                          ? live.bookingsToday.toLocaleString(numLocale)
                          : "—"}
                    </strong>
                  </div>
                </div>

                <div className="font-mono-code mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-2.5 text-[11px] text-[var(--ink-3)]">
                  <span>
                    {updatedLabel
                      ? t(`Actualizado ${updatedLabel} COT · caché 60s`, `Updated ${updatedLabel} COT · 60s cache`)
                      : t("Telemetría de solo lectura · cero PII", "Read-only telemetry · zero PII")}
                  </span>
                  <span className="text-[var(--ink-2)]">api.jimbar.online</span>
                </div>
              </div>

              {/* Verified scale & capabilities strip */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] p-3">
                  <strong className="font-mono-code block text-[19px] leading-none font-semibold text-[var(--ink)]">
                    9
                  </strong>
                  <span className="mt-1.5 block text-[11.5px] leading-snug text-[var(--ink-3)]">
                    {t("Barberías validadas", "Validated clients")}
                  </span>
                </div>
                <div className="rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] p-3">
                  <strong className="font-mono-code block text-[19px] leading-none font-semibold text-[var(--ink)]">
                    1.000+
                  </strong>
                  <span className="mt-1.5 block text-[11.5px] leading-snug text-[var(--ink-3)]">
                    {t("Reservas / mes pico", "Peak bookings / mo")}
                  </span>
                </div>
                <div className="rounded-[8px] border border-[var(--rule)] bg-[var(--ground)] p-3">
                  <strong className="font-mono-code block text-[19px] leading-none font-semibold text-[var(--ink)]">
                    Wompi
                  </strong>
                  <span className="mt-1.5 block text-[11.5px] leading-snug text-[var(--ink-3)]">
                    {t("Nequi · PSE · HMAC", "Nequi · PSE · HMAC")}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://jimbar.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary font-mono-code"
                >
                  <span>{t("Abrir jimbar.online", "Open jimbar.online")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Real Product Screens (7 Retina shots) & Multi-Tenant Architecture */}
            <div className="flex flex-col justify-between gap-4 bg-[var(--ground)] p-5 sm:p-7">
              {activeView === "landing" && (
                <div className="my-auto overflow-hidden rounded-[10px] border border-[var(--rule-strong)] bg-[#080A0C]">
                  <img
                    src="/projects/jimbar.webp"
                    alt="JimBar landing en jimbar.online"
                    className="block h-auto w-full"
                  />
                </div>
              )}

              {activeView === "reservas" && (
                <div className="my-auto overflow-hidden rounded-[10px] border border-[var(--rule-strong)] bg-[#FAF8F4]">
                  <img
                    src="/projects/jimbar-reservas.webp"
                    alt={t(
                      "Dashboard de reservas de JimBar con agente WhatsApp IA",
                      "JimBar booking dashboard with WhatsApp AI agent notifications"
                    )}
                    className="block h-auto w-full"
                  />
                </div>
              )}

              {activeView === "finanzas" && (
                <div className="my-auto overflow-hidden rounded-[10px] border border-[var(--rule-strong)] bg-[#FAF8F4]">
                  <img
                    src="/projects/jimbar-finanzas.webp"
                    alt={t(
                      "Panel de salud financiera de JimBar en pesos colombianos",
                      "JimBar financial health analytics dashboard"
                    )}
                    className="block h-auto w-full"
                  />
                </div>
              )}

              {activeView === "wompi" && (
                <div className="my-auto flex flex-col gap-3">
                  <div className="flex justify-end">
                    <div className="inline-flex gap-1 rounded-[7px] border border-[var(--rule)] bg-[var(--panel)] p-1">
                      <button
                        type="button"
                        onClick={() => setWompiSubView("checkout")}
                        className={`font-mono-code tactile cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] ${
                          wompiSubView === "checkout"
                            ? "bg-[var(--elevated)] font-semibold text-[var(--ink)]"
                            : "text-[var(--ink-3)]"
                        }`}
                      >
                        {t("Planes + Checkout móvil", "Plans + Mobile checkout")}
                      </button>
                      <button
                        type="button"
                        onClick={() => setWompiSubView("history")}
                        className={`font-mono-code tactile cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] ${
                          wompiSubView === "history"
                            ? "bg-[var(--elevated)] font-semibold text-[var(--ink)]"
                            : "text-[var(--ink-3)]"
                        }`}
                      >
                        {t("Historial pagos", "Billing history")}
                      </button>
                    </div>
                  </div>

                  {wompiSubView === "checkout" ? (
                    <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-[1.62fr_0.68fr]">
                      <div className="overflow-hidden rounded-[10px] border border-[var(--rule-strong)] bg-[#FAF8F4]">
                        <img
                          src="/projects/jimbar-wompi-plan.webp"
                          alt={t("Suscripción SaaS de JimBar con Wompi", "JimBar SaaS Wompi subscription plans")}
                          className="block h-auto w-full"
                        />
                      </div>
                      <div className="mx-auto w-[190px] overflow-hidden rounded-[10px] border border-[var(--rule-strong)] bg-[#FAF8F4] sm:w-full">
                        <img
                          src="/projects/jimbar-wompi-mobile.webp"
                          alt={t("Checkout móvil con Wompi", "Mobile Wompi booking checkout")}
                          className="block h-auto w-full"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-[10px] border border-[var(--rule-strong)] bg-[#FAF8F4]">
                      <img
                        src="/projects/jimbar-wompi-historial.webp"
                        alt={t("Historial de facturación y pagos aprobados con Wompi", "Wompi approved billing history")}
                        className="block h-auto w-full"
                      />
                    </div>
                  )}
                </div>
              )}

              {activeView === "vitrina" && (
                <div className="my-auto grid grid-cols-1 items-start gap-3 sm:grid-cols-[1.62fr_0.68fr]">
                  <div className="overflow-hidden rounded-[10px] border border-[var(--rule-strong)] bg-[#FAF8F4]">
                    <img
                      src="/projects/jimbar-vitrina-desktop.webp"
                      alt={t("Vitrina pública de barbería tenant en escritorio", "Public tenant barbershop storefront on desktop")}
                      className="block h-auto w-full"
                    />
                  </div>
                  <div className="mx-auto w-[190px] overflow-hidden rounded-[10px] border border-[var(--rule-strong)] bg-[#FAF8F4] sm:w-full">
                    <img
                      src="/projects/jimbar-vitrina-mobile.webp"
                      alt={t("Vitrina pública de barbería tenant en celular", "Public tenant barbershop storefront on mobile")}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
              )}

              {activeView === "arch" && (
                <div className="my-auto flex flex-col gap-4">
                  <div className="rounded-[10px] border border-[var(--rule-strong)] bg-[var(--panel)] p-4">
                    <svg
                      viewBox="0 0 520 205"
                      className="block h-auto w-full"
                      role="img"
                      aria-label={t(
                        "Diagrama de aislamiento multi-tenant de JimBar",
                        "JimBar multi-tenant isolation architecture diagram"
                      )}
                    >
                      <rect
                        x="8"
                        y="18"
                        width="138"
                        height="54"
                        rx="6"
                        fill="#0E0E0E"
                        stroke="#E11D38"
                        strokeWidth="1.4"
                      />
                      <text
                        x="77"
                        y="41"
                        textAnchor="middle"
                        fill="#F24E64"
                        fontFamily="var(--font-mono), monospace"
                        fontSize="11"
                        fontWeight="600"
                      >
                        WOMPI BILLING
                      </text>
                      <text
                        x="77"
                        y="58"
                        textAnchor="middle"
                        fill="#A9B4BA"
                        fontFamily="var(--font-body), sans-serif"
                        fontSize="10.5"
                      >
                        Webhooks HMAC
                      </text>

                      <rect
                        x="8"
                        y="130"
                        width="138"
                        height="54"
                        rx="6"
                        fill="#0E0E0E"
                        stroke="#3A3034"
                        strokeWidth="1.2"
                      />
                      <text
                        x="77"
                        y="153"
                        textAnchor="middle"
                        fill="#F0F4F5"
                        fontFamily="var(--font-mono), monospace"
                        fontSize="11"
                        fontWeight="600"
                      >
                        REACT + WA IA
                      </text>
                      <text
                        x="77"
                        y="170"
                        textAnchor="middle"
                        fill="#A9B4BA"
                        fontFamily="var(--font-body), sans-serif"
                        fontSize="10.5"
                      >
                        Agenda + Finanzas
                      </text>

                      <line x1="146" y1="45" x2="194" y2="90" stroke="#E11D38" strokeWidth="1.4" />
                      <line x1="146" y1="157" x2="194" y2="114" stroke="#6E7884" strokeWidth="1.4" />

                      <rect
                        x="194"
                        y="64"
                        width="136"
                        height="76"
                        rx="6"
                        fill="#21090D"
                        stroke="#E11D38"
                        strokeWidth="1.2"
                      />
                      <text
                        x="262"
                        y="92"
                        textAnchor="middle"
                        fill="#F0F4F5"
                        fontFamily="var(--font-mono), monospace"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        DJANGO API
                      </text>
                      <text
                        x="262"
                        y="110"
                        textAnchor="middle"
                        fill="#A9B4BA"
                        fontFamily="var(--font-mono), monospace"
                        fontSize="9.5"
                      >
                        30/min · Cache 60s
                      </text>
                      <text
                        x="262"
                        y="126"
                        textAnchor="middle"
                        fill="#22C55E"
                        fontFamily="var(--font-mono), monospace"
                        fontSize="9.5"
                      >
                        Tenant Resolver
                      </text>

                      <line x1="330" y1="84" x2="374" y2="38" stroke="#544348" strokeWidth="1.3" />
                      <line x1="330" y1="102" x2="374" y2="102" stroke="#544348" strokeWidth="1.3" />
                      <line x1="330" y1="120" x2="374" y2="166" stroke="#22C55E" strokeWidth="1.3" />

                      <rect
                        x="374"
                        y="14"
                        width="138"
                        height="46"
                        rx="6"
                        fill="#0E0E0E"
                        stroke="#3A3034"
                      />
                      <text
                        x="443"
                        y="34"
                        textAnchor="middle"
                        fill="#F0F4F5"
                        fontFamily="var(--font-mono), monospace"
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        TENANT #01
                      </text>
                      <text
                        x="443"
                        y="49"
                        textAnchor="middle"
                        fill="#8A959D"
                        fontFamily="var(--font-body), sans-serif"
                        fontSize="10"
                      >
                        PostgreSQL aislado
                      </text>

                      <rect
                        x="374"
                        y="79"
                        width="138"
                        height="46"
                        rx="6"
                        fill="#0E0E0E"
                        stroke="#3A3034"
                      />
                      <text
                        x="443"
                        y="99"
                        textAnchor="middle"
                        fill="#F0F4F5"
                        fontFamily="var(--font-mono), monospace"
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        TENANTS ACTIVOS
                      </text>
                      <text
                        x="443"
                        y="114"
                        textAnchor="middle"
                        fill="#8A959D"
                        fontFamily="var(--font-body), sans-serif"
                        fontSize="10"
                      >
                        Vitrina + Suscripción
                      </text>

                      <rect
                        x="374"
                        y="144"
                        width="138"
                        height="46"
                        rx="6"
                        fill="#0E0E0E"
                        stroke="#22C55E"
                        strokeWidth="1.3"
                      />
                      <text
                        x="443"
                        y="164"
                        textAnchor="middle"
                        fill="#22C55E"
                        fontFamily="var(--font-mono), monospace"
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        /api/public/stats
                      </text>
                      <text
                        x="443"
                        y="179"
                        textAnchor="middle"
                        fill="#A9B4BA"
                        fontFamily="var(--font-body), sans-serif"
                        fontSize="10"
                      >
                        CORS aislado · 0 PII
                      </text>
                    </svg>
                  </div>

                  <div className="font-mono-code rounded-[10px] border border-[var(--rule)] bg-[var(--panel)] p-4 text-[12px]">
                    {JIMBAR_ARCH_SPECS.map((spec, idx) => (
                      <div
                        key={spec.key.en}
                        className={`flex flex-col gap-1 py-2.5 sm:flex-row sm:justify-between sm:gap-4 ${
                          idx < JIMBAR_ARCH_SPECS.length - 1 ? "border-b border-[var(--rule)]" : ""
                        }`}
                      >
                        <span className="shrink-0 text-[var(--ink-3)]">{spec.key[lang]}</span>
                        <span className="text-[var(--ink)] sm:text-right">{spec.value[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="font-mono-code flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-3 text-[11.5px] text-[var(--ink-3)]">
                <span>React · Django · PostgreSQL · Railway · Wompi</span>
                <span className={live?.connected ? "text-[var(--live)]" : "text-[var(--accent-text)]"}>
                  {live?.connected
                    ? t(`● API ${live.latencyMs ?? ""} ms`, `● API ${live.latencyMs ?? ""} ms`)
                    : ok
                      ? t("● Producción activa", "● Active production")
                      : "● Revisando"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
