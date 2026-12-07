"use client";

import { ArrowDown, ArrowUpRight, RefreshCw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemStatus } from "@/context/StatusContext";
import {
  MONITORED_SERVICES,
  PRIMARY_CTA,
  getWhatsAppHref,
  type MonitoredServiceMeta,
} from "@/data/portfolio";
import { ServiceGauge } from "./ServiceGauge";

function computeCalibratedAngle(nominal: number, latencyMs: number | null | undefined): number {
  if (typeof latencyMs !== "number") return nominal;
  // Slightly higher reading for faster edge responses, keeping honest physical variance
  const bonus = latencyMs < 250 ? 5 : latencyMs < 600 ? 1 : -4;
  return nominal + bonus;
}

export function HeroSection() {
  const { lang, t } = useLanguage();
  const { data, loading, refreshing, refresh } = useSystemStatus();

  const flagship = MONITORED_SERVICES[0];
  const secondaryServices = MONITORED_SERVICES.slice(1);

  const renderGaugeTile = (svc: MonitoredServiceMeta, isWide = false) => {
    const probe = data?.services[svc.id];
    const ok = probe ? probe.ok : true;
    const latency = probe?.latencyMs;
    const statusCode = probe?.status;
    const live = svc.id === "jimbar" ? data?.jimbarLive : undefined;
    const angle = computeCalibratedAngle(svc.nominalAngle, latency);
    const targetHref = svc.id === "jimbar" ? "#jimbar" : `#station-${svc.id}`;
    const numLocale = lang === "es" ? "es-CO" : "en-US";

    const bottomLeftText =
      isWide && live?.connected && live.activeBusinesses !== null && live.bookingsMonth !== null && live.bookingsToday !== null
        ? t(
            `${live.activeBusinesses} activos · ${live.bookingsMonth.toLocaleString(numLocale)} mes · ${live.bookingsToday} hoy`,
            `${live.activeBusinesses} active · ${live.bookingsMonth.toLocaleString(numLocale)} mo · ${live.bookingsToday} today`
          )
        : svc.age[lang];

    return (
      <a
        key={svc.id}
        href={targetHref}
        className={`tactile hover-border-accent group flex flex-col gap-2 rounded-[10px] border bg-[var(--ground)] p-3 no-underline ${
          isWide
            ? "border-[var(--crimson-wine)] bg-[#160D0F]"
            : "border-[var(--rule)]"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className={ok ? "led-live" : "led-offline"} aria-hidden="true" />
            <span className="font-mono-code truncate text-[12.5px] font-semibold text-[var(--ink)]">
              {svc.shortLabel}
            </span>
          </div>
          <span className="font-mono-code shrink-0 text-[11px] text-[var(--ink-3)]">
            {loading || refreshing
              ? "..."
              : latency !== null && latency !== undefined
                ? `${latency} ms`
                : ok
                  ? "OK"
                  : "ERR"}
          </span>
        </div>

        <ServiceGauge
          angle={angle}
          probing={loading || refreshing}
          ok={ok}
          size={isWide ? "flagship" : "card"}
          label={`${svc.name}: ${ok ? t("operativo", "live") : "offline"}`}
        />

        <div className="font-mono-code flex items-center justify-between gap-1.5 text-[11px]">
          <span className="truncate text-[var(--ink-2)]">{bottomLeftText}</span>
          <span className={`shrink-0 ${ok ? "text-[var(--live)]" : "text-[var(--accent-text)]"}`}>
            {statusCode ? (isWide ? `HTTP ${statusCode}` : `${statusCode}`) : ok ? "OK" : "ERR"}
          </span>
        </div>
      </a>
    );
  };

  const lastChecked = data?.checkedAt
    ? new Intl.DateTimeFormat("es-CO", {
        timeZone: "America/Bogota",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date(data.checkedAt))
    : "--:--:--";

  return (
    <section
      id="top"
      className="border-b border-[var(--rule)] py-7 lg:flex lg:min-h-[calc(100svh-56px)] lg:items-center lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* Left column: Plainspoken workshop statement + direct WhatsApp CTA */}
          <div className="flex flex-col justify-between gap-6 lg:py-2">
            <div>
              <h1 className="font-display m-0 max-w-[15ch] text-[2.2rem] leading-[1.03] font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-[3.2rem] lg:text-[3.75rem]">
                {t("Construyo sistemas completos, ", "I build complete systems, ")}
                <span className="text-[var(--accent)]">
                  {t("de la red al backend", "from network to backend")}
                </span>
                .
              </h1>

              <p className="mt-4 max-w-[50ch] text-[15.5px] leading-[1.6] text-[var(--ink-2)] sm:text-[16.5px]">
                {t(
                  "Hoy cableo y monitoreo una red, mañana diseño un backend multi-tenant y pasado publico una app móvil. Software real corriendo con clientes que pagan mes a mes.",
                  "Today I wire and monitor a network, tomorrow I architect a multi-tenant backend, and the day after I ship a mobile app. Real software running with paying customers."
                )}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppHref(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <span>{PRIMARY_CTA[lang]}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#jimbar"
                className="btn-secondary font-mono-code w-full sm:w-auto"
              >
                <span>{t("Inspeccionar JimBar", "Inspect JimBar")}</span>
                <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* 3-lane technical range summary (desktop + tablet) */}
            <div className="hidden grid-cols-3 overflow-hidden rounded-[10px] border border-[var(--rule)] bg-[var(--panel)] sm:grid">
              <div className="border-r border-[var(--rule)] px-4 py-3.5">
                <strong className="block text-[13px] font-semibold text-[var(--ink)]">
                  Full-Stack &amp; SaaS
                </strong>
                <span className="mt-1 block text-[12px] leading-[1.45] text-[var(--ink-3)]">
                  React, Next.js, Django, FastAPI, PostgreSQL
                </span>
              </div>
              <div className="border-r border-[var(--rule)] px-4 py-3.5">
                <strong className="block text-[13px] font-semibold text-[var(--ink)]">
                  {t("Redes & Operación", "Networks & Ops")}
                </strong>
                <span className="mt-1 block text-[12px] leading-[1.45] text-[var(--ink-3)]">
                  {t(
                    "Cableado, servidores, monitoreo de incidencias",
                    "Cabling, servers, incident monitoring"
                  )}
                </span>
              </div>
              <div className="px-4 py-3.5">
                <strong className="block text-[13px] font-semibold text-[var(--ink)]">
                  {t("Móvil & IA", "Mobile & AI")}
                </strong>
                <span className="mt-1 block text-[12px] leading-[1.45] text-[var(--ink-3)]">
                  Kotlin/Compose, XGBoost, SHAP, MLflow
                </span>
              </div>
            </div>
          </div>

          {/* Right column (desktop) / Snap-scroll gauge deck (mobile): Dark Oscilloscope Production Monitor */}
          <aside
            id="monitor"
            aria-label={t("Monitor de producción con medidores balísticos", "Production telemetry monitor with ballistic gauges")}
            className="flex flex-col overflow-hidden rounded-[14px] border border-[var(--rule-strong)] bg-[var(--panel)]"
          >
            <div className="font-mono-code flex items-center justify-between gap-2 border-b border-[var(--rule)] bg-[var(--elevated)] px-4 py-2.5 text-[11.5px] text-[var(--ink-2)]">
              <span className="sm:hidden">
                {t("MONITOR · BARRANQUILLA", "MONITOR · BARRANQUILLA")}
              </span>
              <span className="hidden truncate sm:inline">
                {t("MONITOR DE PRODUCCIÓN · BARRANQUILLA", "PRODUCTION MONITOR · BARRANQUILLA")}
              </span>
              <button
                type="button"
                onClick={() => void refresh()}
                disabled={refreshing}
                className="tactile hover-border-accent hover-accent inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded border border-[var(--rule-strong)] bg-[var(--panel)] px-2 py-1 text-[11px] text-[var(--ink-2)] disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>{refreshing ? t("Sondeando", "Probing") : t("Sondear", "Re-ping")}</span>
              </button>
            </div>

            {/* Desktop layout: JimBar flagship wide gauge + 3-column active client gauges */}
            <div className="hidden flex-1 flex-col gap-3 p-3.5 sm:flex">
              {renderGaugeTile(flagship, true)}
              <div className="grid grid-cols-3 gap-2.5">
                {secondaryServices.map((svc) => renderGaugeTile(svc, false))}
              </div>
            </div>

            {/* Mobile-first composition: Flagship JimBar gauge full width + horizontal snap-scroll strip of other gauges */}
            <div className="flex flex-col gap-2.5 p-3 sm:hidden">
              {renderGaugeTile(flagship, true)}
              <div
                className="gauge-track flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {secondaryServices.map((svc) => (
                  <div key={svc.id} className="w-[215px] shrink-0 snap-start">
                    {renderGaugeTile(svc, false)}
                  </div>
                ))}
              </div>
            </div>

            <div className="font-mono-code mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] bg-[#0A090A] px-4 py-2.5 text-[11px] text-[var(--ink-3)]">
              <span>
                {t("Último sondeo HTTP:", "Last HTTP probe:")}{" "}
                <strong className="font-medium text-[var(--ink-2)]">{lastChecked}</strong>
              </span>
              <a
                href="#jimbar"
                className={`no-underline ${
                  data?.jimbarLive.connected
                    ? "text-[var(--live)]"
                    : "text-[var(--accent-text)]"
                }`}
              >
                {data?.jimbarLive.connected
                  ? t("● api.jimbar.online en vivo", "● api.jimbar.online live")
                  : "api.jimbar.online/api/public/stats"}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
