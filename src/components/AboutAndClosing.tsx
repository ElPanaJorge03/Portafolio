"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT, PRIMARY_CTA, getWhatsAppHref } from "@/data/portfolio";

export function AboutAndClosing() {
  const { lang, t } = useLanguage();

  return (
    <footer id="contacto" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          {/* Tramo 3 — Quién soy (breve, humano, sin romper el ritmo técnico) */}
          <div className="flex flex-col justify-between gap-6 rounded-[12px] border border-[var(--rule)] bg-[var(--panel)] p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src="/jorge-photo.webp"
                  alt="Jorge Jiménez"
                  width={60}
                  height={60}
                  className="h-15 w-15 shrink-0 rounded-[10px] border border-[var(--rule-strong)] object-cover object-top"
                />
                <div>
                  <h2 className="font-display m-0 text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                    Jorge Jiménez
                  </h2>
                  <p className="font-mono-code mt-1 mb-0 text-[12px] text-[var(--ink-3)]">
                    {t(
                      "Barranquilla · Ing. de Sistemas (USB, 9.º sem.)",
                      "Barranquilla · Systems Engineering (USB, 9th sem.)"
                    )}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-[15px] leading-[1.6] text-[var(--ink-2)]">
                <p className="m-0">
                  {t(
                    "Desarrollador Full-Stack, freelancer y fundador de JimBar. Armo productos completos solo porque me gusta resolver problemas reales — y da la casualidad de que también sé venderlos y operarlos en producción.",
                    "Full-Stack developer, freelancer, and founder of JimBar. I build complete products solo because I enjoy solving real problems — and shipping them to paying users in production."
                  )}
                </p>
                <p className="m-0 text-[14px] text-[var(--ink-3)]">
                  {t(
                    "Abierto a proyectos freelance, plataformas SaaS, integraciones con IA y roles Full-Stack / Backend.",
                    "Open to freelance builds, SaaS engineering, applied AI integrations, and Full-Stack / Backend roles."
                  )}
                </p>
              </div>
            </div>

            <div className="font-mono-code flex flex-wrap gap-2 border-t border-[var(--rule)] pt-4 text-[11.5px] text-[var(--ink-3)]">
              <span className="rounded border border-[var(--rule)] bg-[var(--ground)] px-2.5 py-1">
                {t("Capacidad", "Capability")}
              </span>
              <span className="rounded border border-[var(--rule)] bg-[var(--ground)] px-2.5 py-1">
                {t("Movimiento", "Motion")}
              </span>
              <span className="rounded border border-[var(--rule)] bg-[var(--ground)] px-2.5 py-1">
                {t("Oficio", "Craft")}
              </span>
            </div>
          </div>

          {/* Cierre — Puerta de salida del mismo taller */}
          <div className="flex flex-col justify-between gap-6 rounded-[12px] border border-[var(--crimson-wine)] bg-gradient-to-br from-[#191517] via-[#151214] to-[#26060B] p-6 sm:p-9">
            <div>
              <h2 className="font-display m-0 text-[1.7rem] leading-[1.08] font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[2.3rem]">
                {t(
                  "¿Necesitas alguien que lo arme y lo deje corriendo?",
                  "Need someone who builds it and keeps it running?"
                )}
              </h2>
              <p className="mt-3 mb-0 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--ink-2)]">
                {t(
                  "Sin formularios largos ni agendas eternas. Un clic a WhatsApp, me cuentas qué quieres resolver y te respondo directo.",
                  "No long forms or scheduling hoops. One tap to WhatsApp, tell me what you need built, and I'll reply directly."
                )}
              </p>
            </div>

            <div>
              <a
                href={getWhatsAppHref(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <span>{PRIMARY_CTA[lang]}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="font-mono-code mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[var(--rule)] pt-4 text-[12px] text-[var(--ink-2)]">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover-accent no-underline transition-colors"
                >
                  {CONTACT.email}
                </a>
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-accent no-underline transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-accent no-underline transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={CONTACT.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-accent no-underline transition-colors"
                >
                  {t("CV (PDF) ↗", "Resume (PDF) ↗")}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          className="font-mono-code mt-8 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--ink-3)]"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <span>jorge.sys · Barranquilla, CO</span>
          <span>{t("Operado por Jorge Jiménez", "Operated by Jorge Jiménez")}</span>
        </div>
      </div>
    </footer>
  );
}
