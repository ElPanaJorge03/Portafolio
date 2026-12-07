"use client";

import { useLanguage } from "@/context/LanguageContext";
import { CAPABILITY_LANES } from "@/data/portfolio";

export function CapabilitiesSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="capacidades" className="border-b border-[var(--rule)] py-14 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <h2 className="font-display m-0 text-[1.75rem] leading-[1.08] font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[2.45rem]">
            {t("Lo que resuelvo en el taller", "What I solve end to end")}
          </h2>
          <p className="m-0 max-w-[46ch] text-[14.5px] text-[var(--ink-2)]">
            {t(
              "Agrupado por el problema real que ataco en cada frente, no por una lista suelta de logos.",
              "Grouped by the real problems I solve across every layer, not a grid of scattered logos."
            )}
          </p>
        </div>

        <div className="border-t border-[var(--rule-strong)]">
          {CAPABILITY_LANES.map((lane) => (
            <div
              key={lane.id}
              className="grid grid-cols-1 gap-4 border-b border-[var(--rule)] py-6 lg:grid-cols-[260px_1fr_300px] lg:items-start lg:gap-8 lg:py-7"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    className={lane.status === "live" ? "led-live" : "led-crimson"}
                    aria-hidden="true"
                  />
                  <h3 className="font-display m-0 text-[19px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                    {lane.title[lang]}
                  </h3>
                </div>
                <p className="mt-1.5 mb-0 text-[13px] text-[var(--ink-3)]">
                  {lane.summary[lang]}
                </p>
              </div>

              <p className="m-0 max-w-[54ch] text-[15px] leading-[1.6] text-[var(--ink-2)]">
                {lane.solves[lang]}
              </p>

              <div className="flex flex-wrap gap-1.5 lg:justify-end">
                {lane.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-code rounded-[5px] border border-[var(--rule)] bg-[var(--panel)] px-2.5 py-1 text-[11.5px] text-[var(--ink-2)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
