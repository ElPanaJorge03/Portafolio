"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemStatus } from "@/context/StatusContext";
import { SERVICE_STATIONS } from "@/data/portfolio";
import { ServiceGauge } from "./ServiceGauge";

export function ServiceStations() {
  const { lang, t } = useLanguage();
  const { data, loading, refreshing } = useSystemStatus();
  const [openId, setOpenId] = useState<string>("eryo");
  const [mobileScreenByStation, setMobileScreenByStation] = useState<Record<string, number>>({});

  return (
    <section id="servicios" className="border-b border-[var(--rule)] py-14 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <h2 className="font-display m-0 text-[1.75rem] leading-[1.08] font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[2.45rem]">
            {t("Panel de servicios y proyectos", "Service & project panel")}
          </h2>
          <p className="m-0 max-w-[46ch] text-[14.5px] text-[var(--ink-2)]">
            {t(
              "Cada estación muestra su medidor, el problema que resolvió, la arquitectura aplicada y acceso directo al producto vivo.",
              "Each station displays its gauge, the real problem solved, the architecture shipped, and direct access to the live product."
            )}
          </p>
        </div>

        <div className="overflow-hidden rounded-[12px] border border-[var(--rule-strong)] bg-[var(--panel)]">
          {SERVICE_STATIONS.map((station, index) => {
            const isOpen = openId === station.id;
            const probe = station.probeId ? data?.services[station.probeId] : undefined;
            const isMonitored = Boolean(station.probeId);
            const ok = probe ? probe.ok : true;
            const latency = probe?.latencyMs;
            const angle =
              typeof latency === "number"
                ? station.nominalAngle + (latency < 250 ? 5 : latency < 600 ? 1 : -4)
                : station.nominalAngle;

            return (
              <article
                key={station.id}
                id={`station-${station.id}`}
                className={
                  index < SERVICE_STATIONS.length - 1 ? "border-b border-[var(--rule)]" : ""
                }
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${station.id}`}
                  onClick={() => setOpenId(isOpen ? "" : station.id)}
                  className="hover-surface grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3.5 px-4 py-4 text-left transition-colors sm:grid-cols-[190px_1.2fr_1fr_140px_28px] sm:gap-4 sm:px-6 sm:py-4.5"
                >
                  {/* Ballistic dark mini-gauge + status label */}
                  <div className="flex items-center gap-3">
                    <ServiceGauge
                      angle={angle}
                      probing={isMonitored && (loading || refreshing)}
                      ok={ok}
                      size="mini"
                      label={`${station.name[lang]} gauge`}
                    />
                    <span
                      className={`font-mono-code hidden text-[11.5px] sm:inline ${
                        !ok
                          ? "text-[var(--accent-text)]"
                          : station.statusKind === "microservices"
                            ? "text-[var(--accent-text)]"
                            : "text-[var(--live)]"
                      }`}
                    >
                      {!ok ? "offline" : station.statusLabel[lang]}
                    </span>
                  </div>

                  {/* Project name (+ compact mobile metadata) */}
                  <div className="min-w-0">
                    <span className="font-display block text-[16px] leading-snug font-bold tracking-[-0.015em] text-[var(--ink)] sm:truncate sm:text-[17.5px]">
                      {station.name[lang]}
                    </span>
                    <span className="font-mono-code mt-0.5 block truncate text-[11px] text-[var(--ink-3)] sm:hidden">
                      {!ok ? "offline" : station.age[lang]}
                      {latency ? ` · ${latency} ms` : ""}
                    </span>
                  </div>

                  {/* Stack summary (desktop) */}
                  <span className="font-mono-code hidden truncate text-[12px] text-[var(--ink-3)] sm:block">
                    {station.stack.slice(0, 3).join(" · ")}
                  </span>

                  {/* Age / latency (desktop) */}
                  <span className="font-mono-code hidden text-right text-[12px] text-[var(--ink-2)] sm:block">
                    {latency ? `${latency} ms` : station.age[lang]}
                  </span>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--ink-3)] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--accent-text)]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`panel-${station.id}`}
                    className={`grid grid-cols-1 gap-5 border-t border-[var(--rule)] bg-[var(--ground)] px-4 py-5 sm:px-6 sm:py-6 lg:gap-7 ${
                      station.mobileScreenshots
                        ? "lg:grid-cols-[332px_1fr] lg:items-center"
                        : "lg:grid-cols-[290px_1fr] lg:items-start"
                    }`}
                  >
                    {/* Visual frame */}
                    <div className="overflow-hidden rounded-[8px] border border-[var(--rule-strong)] bg-[var(--panel)]">
                      {station.mobileScreenshots && station.mobileScreenshots.length > 0 ? (
                        (() => {
                          const screens = station.mobileScreenshots;
                          const activeIdx = mobileScreenByStation[station.id] ?? 0;
                          const activeScreen = screens[activeIdx] ?? screens[0];

                          return (
                            <div className="flex items-center justify-center gap-2.5 bg-[#090A0D] p-3 sm:gap-3.5 sm:p-3.5">
                              {/* Uncropped native Android frame */}
                              <div className="w-[148px] shrink-0 overflow-hidden rounded-[18px] border border-[var(--rule-strong)] bg-[#040608] p-1 shadow-[0_12px_30px_rgba(0,0,0,0.6)] sm:w-[168px]">
                                <img
                                  src={activeScreen.src}
                                  alt={`${station.name[lang]} — ${activeScreen.label[lang]}`}
                                  width={472}
                                  height={1024}
                                  className="block h-auto w-full rounded-[14px]"
                                />
                              </div>

                              {/* Screen switcher rail */}
                              <div className="flex min-w-0 flex-1 flex-col gap-2">
                                <span className="font-mono-code text-[10px] tracking-[0.04em] whitespace-nowrap text-[var(--ink-3)] uppercase sm:text-[10.5px]">
                                  {t("Pantallas", "Screens")} · 0{activeIdx + 1}/0{screens.length}
                                </span>

                                <div
                                  className="flex flex-col gap-1.5"
                                  role="tablist"
                                  aria-label={t(
                                    `Pantallas de ${station.name[lang]}`,
                                    `${station.name[lang]} screens`
                                  )}
                                >
                                  {screens.map((screen, idx) => {
                                    const selected = idx === activeIdx;
                                    return (
                                      <button
                                        key={screen.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={selected}
                                        onClick={() =>
                                          setMobileScreenByStation((prev) => ({
                                            ...prev,
                                            [station.id]: idx,
                                          }))
                                        }
                                        className={`font-mono-code tactile flex cursor-pointer items-center justify-between gap-1.5 rounded-[6px] border px-2 py-2 text-left text-[11px] sm:gap-2 sm:px-2.5 sm:text-[11.5px] ${
                                          selected
                                            ? "border-[var(--accent)] bg-[var(--crimson-deep)] font-semibold text-[var(--ink)]"
                                            : "hover-border-accent border-[var(--rule)] bg-[var(--panel)] text-[var(--ink-2)]"
                                        }`}
                                      >
                                        <span className="whitespace-nowrap">
                                          {screen.label[lang]}
                                        </span>
                                        <span
                                          className={`text-[10px] ${
                                            selected
                                              ? "text-[var(--accent-text)]"
                                              : "text-[var(--ink-3)]"
                                          }`}
                                        >
                                          0{idx + 1}
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          );
                        })()
                      ) : station.screenshot ? (
                        <img
                          src={station.screenshot}
                          alt={station.name[lang]}
                          className="block aspect-[16/10] w-full object-cover object-top"
                        />
                      ) : (
                        <div className="font-mono-code flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 p-5 text-center text-[12px] text-[var(--ink-3)]">
                          <span className="led-crimson" aria-hidden="true" />
                          <span>{station.screenshotPending?.[lang]}</span>
                        </div>
                      )}
                    </div>

                    {/* Problem / Built / Result */}
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                        <div className="rounded-[8px] border border-[var(--rule)] bg-[var(--panel)] p-3.5">
                          <span className="font-mono-code block text-[11px] font-semibold text-[var(--ink-3)]">
                            {t("PROBLEMA", "PROBLEM")}
                          </span>
                          <p className="mt-1.5 mb-0 text-[13.5px] leading-[1.55] text-[var(--ink-2)]">
                            {station.problem[lang]}
                          </p>
                        </div>
                        <div className="rounded-[8px] border border-[var(--rule)] bg-[var(--panel)] p-3.5">
                          <span className="font-mono-code block text-[11px] font-semibold text-[var(--ink-3)]">
                            {t("QUÉ HICE", "WHAT I BUILT")}
                          </span>
                          <p className="mt-1.5 mb-0 text-[13.5px] leading-[1.55] text-[var(--ink-2)]">
                            {station.built[lang]}
                          </p>
                        </div>
                        <div className="rounded-[8px] border border-[var(--crimson-wine)] bg-[#150D0F] p-3.5">
                          <span className="font-mono-code block text-[11px] font-semibold text-[var(--accent-text)]">
                            {t("RESULTADO", "OUTCOME")}
                          </span>
                          <p className="mt-1.5 mb-0 text-[13.5px] leading-[1.55] text-[var(--ink)]">
                            {station.result[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {station.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-code rounded-[5px] border border-[var(--rule)] bg-[var(--panel)] px-2.5 py-1 text-[11.5px] text-[var(--ink-2)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {station.url && (
                            <a
                              href={station.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary font-mono-code py-2 text-[12px]"
                            >
                              <span>{station.host ?? t("Abrir producto", "Open live")}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {station.repoUrl && (
                            <a
                              href={station.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary font-mono-code py-2 text-[12px]"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
