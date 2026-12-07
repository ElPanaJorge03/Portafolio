"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useSystemStatus } from "@/context/StatusContext";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const { data, loading } = useSystemStatus();
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat("es-CO", {
          timeZone: "America/Bogota",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });
        setClock(fmt.format(new Date()));
      } catch {
        setClock("COT");
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const okCount = data?.operationalCount ?? 4;
  const totalCount = data?.totalMonitored ?? 4;
  const allOk = !data || okCount === totalCount;

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[#0E0E0E]/92 backdrop-blur-md"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="mx-auto flex h-14 max-w-[1220px] items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="#top"
          className="font-mono-code inline-flex items-center gap-2.5 text-[13.5px] font-semibold text-[var(--ink)] no-underline"
        >
          <span className={allOk ? "led-live" : "led-crimson"} aria-hidden="true" />
          <span>jorge.sys</span>
        </a>

        <nav
          className="hidden items-center gap-7 text-[13.5px] text-[var(--ink-2)] md:flex"
          aria-label={t("Navegación principal", "Primary navigation")}
        >
          <a href="#capacidades" className="hover-accent transition-colors">
            {t("Capacidades", "Capabilities")}
          </a>
          <a href="#jimbar" className="hover-accent transition-colors">
            JimBar
          </a>
          <a href="#servicios" className="hover-accent transition-colors">
            {t("Servicios", "Services")}
          </a>
          <a href="#contacto" className="hover-accent transition-colors">
            {t("Contacto", "Contact")}
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#monitor"
            className="font-mono-code tactile hover-border-accent inline-flex items-center gap-2 rounded-md border border-[var(--rule)] bg-[var(--panel)] px-2.5 py-1.5 text-[11.5px] text-[var(--ink-2)] no-underline"
            title={t("Ver monitor de servicios en vivo", "View live service monitor")}
          >
            <span className={allOk ? "led-live" : "led-crimson"} aria-hidden="true" />
            <span>
              {loading
                ? t("sondeando...", "probing...")
                : t(`${okCount}/${totalCount} operativos`, `${okCount}/${totalCount} live`)}
            </span>
          </a>

          <span className="font-mono-code hidden rounded-md border border-[var(--rule)] bg-[var(--panel)] px-2.5 py-1.5 text-[11.5px] text-[var(--ink-3)] lg:inline-block">
            COT {clock}
          </span>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={t("Cambiar idioma a inglés", "Switch language to Spanish")}
            className="font-mono-code tactile hover-border-accent cursor-pointer rounded-md border border-[var(--rule-strong)] bg-[var(--elevated)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--ink)]"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
        </div>
      </div>
    </header>
  );
}
